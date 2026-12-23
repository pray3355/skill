#!/usr/bin/env node
// new-project.mjs <folder-proyek> [--landscape] [--fps 30|60] [--look toska|siang|malam|kabut] [--title "Judul"] [--no-install]
// Menyalin engine TEKNIKA 3D ke folder BARU/KOSONG, menyetel ukuran & suasana, lalu npm install + sintesis SFX.
// Menolak folder yang sudah berisi (tidak pernah menimpa proyek user).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const ENGINE = path.join(here, "..", "engine");
const args = process.argv.slice(2);
const VALUED = ["--fps", "--title", "--look"];
const val = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const destArg = args.find((a, i) => !a.startsWith("--") && !(i > 0 && VALUED.includes(args[i - 1])));
const dest = destArg ? path.resolve(destArg) : "";
if (!dest || dest === path.resolve(".")) { console.error("pakai: node new-project.mjs <folder-baru> [--landscape] [--fps 60] [--look siang]"); process.exit(1); }
if (fs.existsSync(dest) && fs.readdirSync(dest).length) { console.error(`DITOLAK: ${dest} sudah berisi. Pilih folder baru.`); process.exit(2); }

const SKIP = new Set(["node_modules", "out", ".cache"]);
const copy = (s, d) => {
  const st = fs.statSync(s);
  if (st.isDirectory()) { if (SKIP.has(path.basename(s))) return; fs.mkdirSync(d, { recursive: true }); for (const e of fs.readdirSync(s)) copy(path.join(s, e), path.join(d, e)); }
  else fs.copyFileSync(s, d);
};
copy(ENGINE, dest);
for (const d of ["public/audio", "public/sfx", "input", "out"]) fs.mkdirSync(path.join(dest, d), { recursive: true });

const LOOKS = ["toska", "siang", "malam", "kabut"];
const look = val("look", "toska");
if (!LOOKS.includes(look)) { console.error(`suasana "${look}" tidak dikenal. Pilih: ${LOOKS.join(", ")}`); process.exit(1); }
const pj = path.join(dest, "src/project.json"); const P = JSON.parse(fs.readFileSync(pj, "utf8"));
const land = args.includes("--landscape");
P.width = land ? 1920 : 1080; P.height = land ? 1080 : 1920; P.fps = Number(val("fps", 30));
P.title = val("title", path.basename(dest)); P.slug = path.basename(dest).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
P.look = look; P.voice = null; P.music = null; P.duration = 0; P.needsStoryboard = true; P.needsSound = true;
fs.writeFileSync(pj, JSON.stringify(P, null, 2));
fs.writeFileSync(path.join(dest, "src/words.json"), JSON.stringify({ method: "none", duration: 0, words: [] }));
console.log(`proyek -> ${dest} (${P.width}x${P.height} @ ${P.fps}, suasana ${look})`);

const run = (cmd, a) => { const r = spawnSync(cmd, a, { cwd: dest, stdio: "inherit", shell: process.platform === "win32" }); if (r.status !== 0) { console.error(`GAGAL: ${cmd} ${a.join(" ")}`); process.exit(r.status || 1); } };
if (!args.includes("--no-install")) {
  run("npm", ["install", "--no-audit", "--no-fund", "--loglevel=error"]);
  run("python", ["tools/sfx.py", "public/sfx"]);
  console.log("SIAP. Langkah berikut: tulis src/film/Film.tsx untuk topik ini (contoh tanggul hanya templat).");
} else console.log("dilewati: npm install & SFX (jalankan `npm install` lalu `npm run sfx`).");
