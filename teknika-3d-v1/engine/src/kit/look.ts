// TEKNIKA 3D - SUASANA (palet + cahaya). Satu suasana per film; dipilih di project.json "look".
// Prinsip warna: dunia 3D bernuansa sinematik, anotasi hanya DUA warna: `aksen` (nama, ukuran, garis)
// dan `gaya` (beban, tekanan, aliran, bahaya). Teks selalu putih. Tidak ada kotak/kartu gelap.
import P from "../project.json";

export type Look = {
  name: string;
  sky: { top: string; horizon: string; bottom: string; sunGlow: string };
  sun: { color: string; intensity: number; az: number; el: number };
  hemi: { sky: string; ground: string; intensity: number };
  fog: { color: string; near: number; far: number };
  exposure: number;
  bloom: number;
  aksen: string;   // anotasi: label, garis ukur, sorotan lapisan
  gaya: string;    // gaya/beban/aliran/bahaya
  rumput: string; tanah: string; air: string; airDalam: string;
  atap: string[]; dinding: string[]; daun: string[];
  grade: string;   // lapisan warna tipis di atas gambar (CSS, mix-blend soft-light)
};

export const LOOKS: Record<string, Look> = {
  // default: senja tropis - langit toska ke persik, anotasi mint, gaya koral
  toska: {
    name: "toska",
    sky: { top: "#0f3d48", horizon: "#f3c6a2", bottom: "#c9a58a", sunGlow: "#ffd9a8" },
    sun: { color: "#ffd6ad", intensity: 3.1, az: 38, el: 24 },
    hemi: { sky: "#9fd3d6", ground: "#6b5440", intensity: 1.05 },
    fog: { color: "#e3bfa3", near: 140, far: 1500 },
    exposure: 1.0, bloom: 0.55,
    aksen: "#6ff7e4", gaya: "#ff5e7e",
    rumput: "#7d9a55", tanah: "#7a5a3c", air: "#2f8f9a", airDalam: "#123f4a",
    atap: ["#b5523b", "#9c4632", "#c4703f", "#5f6f7a"], dinding: ["#f1e6d6", "#e7d7bf", "#d9e2dc", "#f4efe6"], daun: ["#4f7a3a", "#5e8a40", "#3f6b33", "#6f9446"],
    grade: "rgba(20,70,80,0.10)",
  },
  // siang bersih - langit biru muda, anotasi lime, gaya merah muda tegas
  siang: {
    name: "siang",
    sky: { top: "#3f8fd8", horizon: "#e6f1f4", bottom: "#c7d3cf", sunGlow: "#fff6dc" },
    sun: { color: "#fff3df", intensity: 3.4, az: 30, el: 52 },
    hemi: { sky: "#cfe6ff", ground: "#7d7058", intensity: 1.2 },
    fog: { color: "#dfeaee", near: 180, far: 1900 },
    exposure: 0.95, bloom: 0.35,
    aksen: "#c8ff4d", gaya: "#ff4f6d",
    rumput: "#78a24c", tanah: "#86643f", air: "#3a9db3", airDalam: "#17506a",
    atap: ["#c0573d", "#aa4a35", "#3e6c8c", "#d38a3c"], dinding: ["#ffffff", "#f3ede2", "#e4eef0", "#f6e9d4"], daun: ["#4d8a37", "#5f9a3d", "#3e7a35", "#77a646"],
    grade: "rgba(255,240,210,0.06)",
  },
  // jam biru - setelah matahari terbenam, lampu menyala, anotasi cyan menyala, gaya magenta
  malam: {
    name: "malam",
    sky: { top: "#081128", horizon: "#3c4f86", bottom: "#1c2338", sunGlow: "#8aa2e0" },
    sun: { color: "#a9b8ff", intensity: 1.4, az: -40, el: 18 },
    hemi: { sky: "#5a6fb0", ground: "#1b1f2b", intensity: 0.75 },
    fog: { color: "#26335c", near: 90, far: 1100 },
    exposure: 1.15, bloom: 0.95,
    aksen: "#7cf9ff", gaya: "#ff5fd2",
    rumput: "#34513b", tanah: "#4a3a2c", air: "#1d4e6e", airDalam: "#0b2236",
    atap: ["#5a3a3a", "#3d4a5a", "#6a4a36", "#2f3c4c"], dinding: ["#b9c2d6", "#a8b0c2", "#c9c3b4", "#9fa9bc"], daun: ["#2b4a34", "#335a3a", "#244030", "#3c5f40"],
    grade: "rgba(40,60,140,0.12)",
  },
  // mendung setelah hujan - abu kebiruan, anotasi toska, gaya oranye-koral
  kabut: {
    name: "kabut",
    sky: { top: "#7d8c96", horizon: "#d7dcdc", bottom: "#a9aea8", sunGlow: "#eef0ea" },
    sun: { color: "#eef2f2", intensity: 1.8, az: 20, el: 40 },
    hemi: { sky: "#d6e0e4", ground: "#6c6a5c", intensity: 1.45 },
    fog: { color: "#cdd3d2", near: 70, far: 900 },
    exposure: 1.0, bloom: 0.3,
    aksen: "#00e0c6", gaya: "#ff7a59",
    rumput: "#6a8a52", tanah: "#6e5640", air: "#577f86", airDalam: "#22414a",
    atap: ["#8a4b3b", "#5d6870", "#7a5a44", "#4c5a63"], dinding: ["#e8e6df", "#dcd8cd", "#d1d8d6", "#ece7dc"], daun: ["#466b3d", "#527744", "#3b5e36", "#5e8048"],
    grade: "rgba(60,80,90,0.08)",
  },
};

export const LOOK: Look = LOOKS[(P as { look?: string }).look ?? "toska"] ?? LOOKS.toska;
