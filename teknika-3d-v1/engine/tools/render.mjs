#!/usr/bin/env node
// render.mjs (TEKNIKA 3D) - render aman, bertahap & bisa dilanjutkan. Diadaptasi dari engine documentary.
//   node tools/render.mjs            -> MP4 final berversi di out/<slug>-vN.mp4 (audio dinormalisasi -14 LUFS, TP -1.5)
//   node tools/render.mjs --draft    -> pratinjau cepat skala 0.5 (out/draft-<slug>-vN.mp4), tanpa gerbang
//   --redo A-B   render ulang hanya potongan yang menyentuh detik A..B (setelah perbaikan kecil)
//   --fresh      buang semua potongan lama      --chunk 20   panjang potongan (detik)
// Tiap potongan berisi video + audio PCM; video disambung tanpa re-encode, audio disambung sampel-tepat lalu dinormalisasi.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
// 3D: WebGL lewat GPU (ANGLE). Tanpa GPU: TEKNIKA_GL=swangle (jauh lebih lambat).
const GL = process.env.TEKNIKA_GL || "angle";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const args = process.argv.slice(2);
const has = (k) => args.includes(`--${k}`);
const val = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const ROOT = process.cwd();
const P = JSON.parse(fs.readFileSync(path.join(ROOT, "src/project.json"), "utf8"));
const draft = has("draft");
const scale = Number(val("scale", draft ? 0.5 : 1));
const chunkSec = Number(val("chunk", 20));

if (!draft && (P.needsStoryboard || P.needsSound)) {
  console.error("DITOLAK: src/project.json masih needsStoryboard/needsSound = true. Selesaikan adegan + musik/SFX dulu, lalu set keduanya false. (Pratinjau: --draft)");
  process.exit(3);
}
const ff = (a) => { const r = spawnSync("ffmpeg", ["-hide_banner", "-y", ...a], { encoding: "utf8", maxBuffer: 1 << 26 }); if (r.status !== 0) { console.error(r.stderr.split("\n").slice(-12).join("\n")); throw new Error("ffmpeg gagal"); } return r.stderr; };
const probeDur = (f) => Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).stdout.trim());

// sidik jari isi proyek: potongan lama hanya dipakai bila src/ dan public/ tidak berubah
const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];
const finger = crypto.createHash("sha1");
for (const f of [...walk(path.join(ROOT, "src")), ...walk(path.join(ROOT, "public"))].sort()) { const st = fs.statSync(f); finger.update(`${path.relative(ROOT, f)}:${st.size}:${st.mtimeMs}`); }
finger.update(`scale=${scale}`);
const FP = finger.digest("hex");

const work = path.join(ROOT, "out", "work", draft ? "draft" : "final");
const chunksDir = path.join(work, "chunks");
if (has("fresh")) fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(chunksDir, { recursive: true });
const metaF = path.join(work, "meta.json");
const meta = fs.existsSync(metaF) ? JSON.parse(fs.readFileSync(metaF, "utf8")) : {};
const redo = val("redo", null);

console.log("Membundel proyek...");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), onProgress: () => {} });
const comp = await selectComposition({ serveUrl, id: "Film", inputProps: {}, chromiumOptions: { gl: GL } });
const total = comp.durationInFrames, fps = comp.fps;
const per = Math.max(fps, Math.round(chunkSec * fps));
const parts = []; for (let a = 0, i = 0; a < total; a += per, i++) parts.push({ i, a, b: Math.min(total - 1, a + per - 1), f: path.join(chunksDir, `part_${String(i).padStart(3, "0")}.mkv`) });

// potongan mana yang harus dibuat ulang
if (redo) { // --redo selalu membuat ulang potongan A-B, walau proyek tidak berubah sejak render terakhir
  const [A, B] = redo.split("-").map(Number);
  for (const p of parts) if (p.b / fps >= A - 0.5 && p.a / fps <= B + 0.5) fs.rmSync(p.f, { force: true });
  console.log(`--redo ${redo}: hanya potongan yang menyentuh ${A}-${B} s dirender ulang.`);
} else if (meta.fp && meta.fp !== FP) { for (const p of parts) fs.rmSync(p.f, { force: true }); console.log("Proyek berubah sejak render terakhir: semua potongan dirender ulang (pakai --redo A-B untuk perbaikan kecil)."); }
fs.writeFileSync(metaF, JSON.stringify({ fp: FP, total, fps }, null, 1));

// audio ikut dirender di tiap potongan (PCM, sampel-tepat) lalu disambung -> tanpa celah, tanpa render dua kali
const hasAudio = Boolean(P.voice || P.music);
const audioRaw = path.join(work, "audio.wav"), audioMaster = path.join(work, "audio-master.wav");

// 2) video per potongan
// 3D berat di GPU: tab paralel sedikit saja (default 2; --concurrency N)
const cpus = Number(val("concurrency", Math.min(3, Math.max(1, Math.floor(os.cpus().length / 4)))));
const t0 = Date.now(); let doneFrames = parts.filter((p) => fs.existsSync(p.f) && fs.statSync(p.f).size > 0).reduce((a, p) => a + p.b - p.a + 1, 0);
for (const p of parts) {
  if (fs.existsSync(p.f) && fs.statSync(p.f).size > 0) continue;
  let last = -1;
  await renderMedia({
    composition: comp, serveUrl, codec: "h264", audioCodec: "pcm-16", outputLocation: p.f + ".tmp.mkv", inputProps: {}, frameRange: [p.a, p.b], scale,
    crf: draft ? 26 : 18, imageFormat: "jpeg", jpegQuality: draft ? 80 : 92, concurrency: cpus, logLevel: "error", chromiumOptions: { gl: GL }, timeoutInMilliseconds: 180000,
    onProgress: ({ renderedFrames }) => {
      const pct = Math.floor(((doneFrames + renderedFrames) / total) * 100);
      if (pct >= last + 5) { last = pct; const el = (Date.now() - t0) / 1000; console.log(`  render ${pct}%  (${el.toFixed(0)} s)`); }
    },
  });
  fs.renameSync(p.f + ".tmp.mkv", p.f);
  doneFrames += p.b - p.a + 1;
}

// 3) sambung audio potongan -> normalisasi loudness
if (hasAudio) {
  const alist = path.join(work, "alist.txt");
  for (const p of parts) { const w = p.f.replace(/\.mkv$/, ".wav"); if (!fs.existsSync(w) || fs.statSync(w).mtimeMs < fs.statSync(p.f).mtimeMs) ff(["-i", p.f, "-map", "0:a", "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2", w]); }
  fs.writeFileSync(alist, parts.map((p) => `file '${p.f.replace(/\.mkv$/, ".wav").replace(/\\/g, "/")}'`).join("\n"));
  ff(["-f", "concat", "-safe", "0", "-i", alist, "-c:a", "pcm_s16le", audioRaw]);
  if (draft) fs.copyFileSync(audioRaw, audioMaster);
  else {
    const m = ff(["-i", audioRaw, "-af", "loudnorm=I=-14:TP=-2:LRA=11:print_format=json", "-f", "null", "-"]);
    const j = JSON.parse(m.slice(m.lastIndexOf("{"), m.lastIndexOf("}") + 1));
    ff(["-i", audioRaw, "-af", `loudnorm=I=-14:TP=-2:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=48000`, "-ar", "48000", audioMaster]);
  }
}

// 3) gabung + mux
fs.mkdirSync(path.join(ROOT, "out"), { recursive: true });
const list = path.join(work, "list.txt");
fs.writeFileSync(list, parts.map((p) => `file '${p.f.replace(/\\/g, "/").replace(/'/g, "'\\''")}'`).join("\n"));
const slug = (P.slug || "video").replace(/[^a-z0-9-]+/gi, "-");
let n = 1; const name = (k) => path.join(ROOT, "out", `${draft ? "draft-" : ""}${slug}-v${k}.mp4`);
while (fs.existsSync(name(n))) n++;
const outF = name(n);
if (hasAudio) ff(["-f", "concat", "-safe", "0", "-i", list, "-i", audioMaster, "-map", "0:v:0", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-shortest", "-movflags", "+faststart", outF]);
else ff(["-f", "concat", "-safe", "0", "-i", list, "-map", "0:v:0", "-c:v", "copy", "-movflags", "+faststart", outF]);
const d = probeDur(outF);
console.log(`SELESAI -> ${outF}`);
console.log(`durasi ${d.toFixed(2)} s (komposisi ${(total / fps).toFixed(2)} s), ${comp.width * scale}x${comp.height * scale} @ ${fps} fps, waktu render ${((Date.now() - t0) / 1000).toFixed(0)} s`);
