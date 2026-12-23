#!/usr/bin/env node
// cek-alat.mjs - memeriksa alat yang dibutuhkan TEKNIKA 3D di komputer ini. Tidak memasang apa pun.
import { spawnSync } from "node:child_process";
// shell hanya untuk npm (di Windows npm adalah .cmd); program lain dipanggil langsung supaya argumen tidak terpecah
const sh = (c, a) => { const r = spawnSync(c, a, { encoding: "utf8", shell: process.platform === "win32" && c === "npm" }); return r.status === 0 ? ((r.stdout || r.stderr).trim().split("\n")[0] || "ok") : null; };
const rows = [];
const major = Number(process.versions.node.split(".")[0]);
rows.push(["Node.js >= 20", major >= 20, process.versions.node]);
rows.push(["npm", Boolean(sh("npm", ["-v"])), sh("npm", ["-v"]) ?? "tidak ada"]);
const ff = sh("ffmpeg", ["-version"]); rows.push(["FFmpeg", Boolean(ff), ff ?? "tidak ada"]);
rows.push(["ffprobe", Boolean(sh("ffprobe", ["-version"])), sh("ffprobe", ["-version"]) ? "ada" : "tidak ada"]);
const py = sh("python", ["--version"]); rows.push(["Python 3", Boolean(py), py ?? "tidak ada"]);
for (const [m, label] of [["numpy", "numpy"], ["scipy", "scipy (musik)"], ["PIL", "pillow (lembar kontak)"], ["faster_whisper", "faster-whisper (waktu kata VO)"]]) {
  const ok = Boolean(sh("python", ["-c", `import ${m}`])); rows.push([label, ok, ok ? "ada" : "tidak ada"]);
}
let gpu = sh("nvidia-smi", ["--query-gpu=name", "--format=csv,noheader"]);
if (!gpu && process.platform === "darwin") gpu = sh("sysctl", ["-n", "machdep.cpu.brand_string"])?.includes("Apple") ? "Apple Silicon" : null;
rows.push(["GPU", Boolean(gpu), gpu ?? "tidak terdeteksi (render 3D akan lambat: TEKNIKA_GL=swangle)"]);
let bad = 0;
for (const [k, ok, v] of rows) { console.log(`${ok ? "OK  " : "KURANG"}  ${k.padEnd(32)} ${v}`); if (!ok && !k.startsWith("GPU") && !k.startsWith("faster")) bad++; }
if (!rows.find((r) => r[0].startsWith("faster"))[1]) console.log("catatan: tanpa faster-whisper, waktu kata VO hanya perkiraan (pip install faster-whisper).");
console.log(bad ? `ALAT KURANG: ${bad}` : "ALAT SIAP");
process.exit(bad ? 1 : 0);
