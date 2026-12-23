#!/usr/bin/env node
// stills.mjs (TEKNIKA 3D) - foto frame untuk QC tanpa render penuh. Diadaptasi dari engine documentary.
//   node tools/stills.mjs 0.2 1 2 5.5 ...      -> out/qc/t_<detik>.jpg + out/qc/sheet.jpg (lembar kontak berlabel)
//   node tools/stills.mjs --every 2            -> satu frame tiap 2 detik
//   --scale 0.5 (default)   --out out/qc
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
// 3D: WebGL lewat GPU (ANGLE). Tanpa GPU: TEKNIKA_GL=swangle (jauh lebih lambat).
const GL = process.env.TEKNIKA_GL || "angle";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const args = process.argv.slice(2);
const val = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const scale = Number(val("scale", 0.5)); const outDir = path.resolve(val("out", "out/qc")); const every = val("every", null);
const flagVals = new Set(["--scale", "--out", "--every"].flatMap((k) => { const i = args.indexOf(k); return i >= 0 ? [i, i + 1] : []; }));
let times = args.filter((_, i) => !flagVals.has(i) && !args[i].startsWith("--")).map(Number).filter((x) => Number.isFinite(x));
fs.rmSync(outDir, { recursive: true, force: true }); fs.mkdirSync(outDir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), onProgress: () => {} });
const comp = await selectComposition({ serveUrl, id: "Film", inputProps: {}, chromiumOptions: { gl: GL } });
const dur = comp.durationInFrames / comp.fps;
if (every) { times = []; for (let x = 0.2; x < dur; x += Number(every)) times.push(Number(x.toFixed(2))); }
if (!times.length) times = [0.2, 1, 2, dur / 4, dur / 2, (dur * 3) / 4, dur - 0.5].map((x) => Number(x.toFixed(2)));
const files = [];
for (const t of times) {
  const frame = Math.min(comp.durationInFrames - 1, Math.max(0, Math.round(t * comp.fps)));
  const f = path.join(outDir, `t_${t.toFixed(2).padStart(7, "0")}.jpg`);
  await renderStill({ composition: comp, serveUrl, frame, output: f, imageFormat: "jpeg", jpegQuality: 85, scale, inputProps: {}, logLevel: "error", chromiumOptions: { gl: GL }, timeoutInMilliseconds: 180000 });
  files.push(f); process.stdout.write(`still ${t}s\n`);
}
const py = spawnSync("python", [path.resolve("tools/qc.py"), "sheet", path.join(outDir, "sheet.jpg"), ...files], { encoding: "utf8" });
console.log(py.stdout.trim() || py.stderr.trim());
