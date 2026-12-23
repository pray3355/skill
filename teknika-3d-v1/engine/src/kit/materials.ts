// TEKNIKA 3D - BAHAN. Tekstur dibuat oleh kode (canvas berbiji, menyambung tanpa jahitan), ukurannya dalam METER:
// geometri memakai UV = koordinat dunia (m), jadi tekstur menyambung antar-potongan, termasuk di bidang belahan.
import * as THREE from "three";
import { LOOK } from "./look";
import { rng } from "./math";

type Draw = (g: CanvasRenderingContext2D, S: number, r: () => number) => void;
const TEX = new Map<string, THREE.CanvasTexture>();

const canvasTex = (key: string, draw: Draw, size = 512, seed = 7) => {
  const hit = TEX.get(key); if (hit) return hit;
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d") as CanvasRenderingContext2D;
  draw(g, size, rng(seed));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  TEX.set(key, t); return t;
};

// ---- kuas: semua bentuk digambar juga di sisi seberang supaya tekstur menyambung ----
const wrap = (S: number, x: number, y: number, rr: number, fn: (x: number, y: number) => void) => {
  for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
    const X = x + dx, Y = y + dy;
    if (X + rr < 0 || X - rr > S || Y + rr < 0 || Y - rr > S) continue;
    fn(X, Y);
  }
};
const shade = (hex: string, k: number) => {
  const c = new THREE.Color(hex); const h = { h: 0, s: 0, l: 0 }; c.getHSL(h);
  c.setHSL(h.h, h.s, Math.min(1, Math.max(0, h.l * k))); return `#${c.getHexString()}`;
};
const blotch = (g: CanvasRenderingContext2D, S: number, r: () => number, base: string, n: number, rad: [number, number], amp = 0.12) => {
  for (let i = 0; i < n; i++) {
    const x = r() * S, y = r() * S, rr = rad[0] + r() * (rad[1] - rad[0]);
    const col = shade(base, 1 + (r() * 2 - 1) * amp * 2);
    wrap(S, x, y, rr, (X, Y) => {
      const gr = g.createRadialGradient(X, Y, 0, X, Y, rr);
      gr.addColorStop(0, col + "88"); gr.addColorStop(1, col + "00");
      g.fillStyle = gr; g.beginPath(); g.arc(X, Y, rr, 0, Math.PI * 2); g.fill();
    });
  }
};
const speck = (g: CanvasRenderingContext2D, S: number, r: () => number, cols: string[], n: number, size: [number, number]) => {
  for (let i = 0; i < n; i++) {
    const x = r() * S, y = r() * S, rr = size[0] + r() * (size[1] - size[0]);
    g.fillStyle = cols[Math.floor(r() * cols.length)];
    wrap(S, x, y, rr, (X, Y) => { g.beginPath(); g.arc(X, Y, rr, 0, Math.PI * 2); g.fill(); });
  }
};
const stones = (g: CanvasRenderingContext2D, S: number, r: () => number, cols: string[], n: number, size: [number, number], gap: string) => {
  g.fillStyle = gap; g.fillRect(0, 0, S, S);
  for (let i = 0; i < n; i++) {
    const x = r() * S, y = r() * S, rr = size[0] + r() * (size[1] - size[0]);
    const k = 5 + Math.floor(r() * 4), rot = r() * Math.PI, col = cols[Math.floor(r() * cols.length)];
    const pts = Array.from({ length: k }, (_, j) => { const a = rot + (j / k) * Math.PI * 2, q = rr * (0.7 + r() * 0.35); return [Math.cos(a) * q, Math.sin(a) * q * (0.75 + r() * 0.2)]; });
    wrap(S, x, y, rr, (X, Y) => {
      g.beginPath(); pts.forEach(([px, py], j) => (j ? g.lineTo(X + px, Y + py) : g.moveTo(X + px, Y + py))); g.closePath();
      g.fillStyle = col; g.fill();
      g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = Math.max(1, rr * 0.08); g.stroke();
      g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.arc(X - rr * 0.25, Y - rr * 0.25, rr * 0.35, 0, Math.PI * 2); g.fill();
    });
  }
};

export type MatName = "tanah" | "lempung" | "pasir" | "kerikil" | "batu" | "beton" | "aspal" | "timbunan" | "rumput" | "bata" | "kayu" | "baja" | "cat" | "kaca";

type Def = { tile: number; rough: number; metal?: number; bump?: number; color?: string; draw?: Draw };
const DEFS: Record<MatName, Def> = {
  tanah: { tile: 3, rough: 0.97, bump: 0.02, draw: (g, S, r) => {
    g.fillStyle = LOOK.tanah; g.fillRect(0, 0, S, S); blotch(g, S, r, LOOK.tanah, 70, [30, 110], 0.18);
    speck(g, S, r, [shade(LOOK.tanah, 0.6), shade(LOOK.tanah, 1.35), "#00000030"], 900, [0.8, 2.4]);
  } },
  lempung: { tile: 2.5, rough: 0.9, bump: 0.01, draw: (g, S, r) => {
    const b = "#9b5a3b"; g.fillStyle = b; g.fillRect(0, 0, S, S); blotch(g, S, r, b, 50, [40, 140], 0.1);
    for (let y = 0; y < S; y += S / 10) { g.fillStyle = "rgba(60,25,10,0.10)"; g.fillRect(0, y + r() * 6, S, 2 + r() * 3); }
    speck(g, S, r, ["#7a412a", "#b8714d"], 300, [0.6, 1.6]);
  } },
  pasir: { tile: 1.2, rough: 0.95, bump: 0.01, draw: (g, S, r) => {
    const b = "#d6bd8b"; g.fillStyle = b; g.fillRect(0, 0, S, S); blotch(g, S, r, b, 40, [20, 80], 0.08);
    speck(g, S, r, ["#b99c68", "#efdcaf", "#a88b5a"], 4000, [0.5, 1.3]);
  } },
  kerikil: { tile: 0.8, rough: 0.92, bump: 0.05, draw: (g, S, r) => stones(g, S, r, ["#9a9a94", "#b5b2a8", "#7d7c76", "#a8a296"], 260, [9, 20], "#3c3a36") },
  batu: { tile: 2.4, rough: 0.88, bump: 0.08, draw: (g, S, r) => stones(g, S, r, ["#8d8c86", "#a3a097", "#76756f", "#9b958a"], 60, [28, 58], "#4a463f") },
  beton: { tile: 1.5, rough: 0.85, bump: 0.015, draw: (g, S, r) => {
    const b = "#c7c4bb"; g.fillStyle = b; g.fillRect(0, 0, S, S); blotch(g, S, r, b, 40, [30, 100], 0.06);
    speck(g, S, r, ["#a29e94", "#8f8a80", "#d9d6cd"], 1800, [0.8, 3.2]);
  } },
  aspal: { tile: 1.2, rough: 0.9, bump: 0.02, draw: (g, S, r) => {
    const b = "#3b3c3f"; g.fillStyle = b; g.fillRect(0, 0, S, S); blotch(g, S, r, b, 30, [30, 90], 0.08);
    speck(g, S, r, ["#55565a", "#2a2b2d", "#6a6b6e"], 5000, [0.5, 1.6]);
  } },
  timbunan: { tile: 1, rough: 0.96, bump: 0.015, draw: (g, S, r) => {
    const b = "#b08a55"; g.fillStyle = b; g.fillRect(0, 0, S, S); blotch(g, S, r, b, 40, [20, 70], 0.1);
    for (let k = 0; k < 4; k++) { g.fillStyle = "rgba(70,45,20,0.22)"; g.fillRect(0, (k * S) / 4, S, 3); } // lapis padat tiap 25 cm
    speck(g, S, r, ["#8e6c3e", "#c9a46c"], 1200, [0.6, 1.8]);
  } },
  rumput: { tile: 4, rough: 0.98, draw: (g, S, r) => {
    g.fillStyle = LOOK.rumput; g.fillRect(0, 0, S, S); blotch(g, S, r, LOOK.rumput, 90, [20, 90], 0.16);
    speck(g, S, r, [shade(LOOK.rumput, 0.75), shade(LOOK.rumput, 1.25)], 3000, [0.6, 1.5]);
  } },
  bata: { tile: 1, rough: 0.9, bump: 0.02, draw: (g, S) => {
    g.fillStyle = "#d8cfc0"; g.fillRect(0, 0, S, S); const rows = 8, h = S / rows, w = S / 4;
    for (let i = 0; i < rows; i++) for (let j = -1; j < 5; j++) {
      g.fillStyle = (i + j) % 3 ? "#a9563b" : "#9a4a33";
      g.fillRect(j * w + (i % 2) * w * 0.5 + 3, i * h + 3, w - 6, h - 6);
    }
  } },
  kayu: { tile: 1, rough: 0.8, draw: (g, S, r) => {
    for (let i = 0; i < 6; i++) { g.fillStyle = shade("#9b7148", 0.85 + r() * 0.3); g.fillRect(0, (i * S) / 6, S, S / 6 - 3); }
    for (let i = 0; i < 70; i++) { g.strokeStyle = "rgba(60,35,15,0.18)"; g.beginPath(); const y = r() * S; g.moveTo(0, y); g.bezierCurveTo(S / 3, y + r() * 8 - 4, (2 * S) / 3, y + r() * 8 - 4, S, y); g.stroke(); }
  } },
  baja: { tile: 1, rough: 0.38, metal: 0.85, color: "#8f979e" },
  cat: { tile: 1, rough: 0.7, color: "#e9e4da" },
  kaca: { tile: 1, rough: 0.05, metal: 0.1, color: "#9fc6d0" },
};

/** bahan baru (tiap pemakai dapat salinannya sendiri, supaya bisa disorot/dibuat tembus pandang terpisah) */
export const material = (name: MatName, color?: string): THREE.MeshStandardMaterial => {
  const d = DEFS[name];
  const m = new THREE.MeshStandardMaterial({ roughness: d.rough, metalness: d.metal ?? 0, color: color ?? d.color ?? "#ffffff" });
  if (d.draw) {
    const base = canvasTex(`${name}:${LOOK.name}`, d.draw, 512, name.length * 101 + 7);
    const t = base.clone(); t.needsUpdate = true; t.repeat.set(1 / d.tile, 1 / d.tile);
    m.map = t;
    if (d.bump) { m.bumpMap = t; m.bumpScale = d.bump * 40; }
  }
  if (name === "kaca") { m.transparent = true; m.opacity = 0.45; }
  return m;
};

/** peta normal riak air (dianimasikan dengan offset dari waktu) */
export const waterNormal = () => { const t = canvasTex("airN", (g, S, r) => {
  // tinggi: jumlah gelombang sinus berbiji -> turunan -> normal (RGB)
  const H = new Float32Array(S * S);
  const waves = Array.from({ length: 7 }, () => ({ kx: Math.round(1 + r() * 5), ky: Math.round(1 + r() * 5) * (r() < 0.5 ? -1 : 1), p: r() * 6.28, a: 0.4 + r() }));
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let h = 0; for (const w of waves) h += w.a * Math.sin(((w.kx * x + w.ky * y) / S) * Math.PI * 2 + w.p);
    H[y * S + x] = h;
  }
  const img = g.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = H[y * S + ((x + 1) % S)] - H[y * S + ((x - 1 + S) % S)], dy = H[((y + 1) % S) * S + x] - H[((y - 1 + S) % S) * S + x];
    const nx = -dx * 0.25, ny = -dy * 0.25, nz = 1, l = Math.hypot(nx, ny, nz), i = (y * S + x) * 4;
    img.data[i] = ((nx / l) * 0.5 + 0.5) * 255; img.data[i + 1] = ((ny / l) * 0.5 + 0.5) * 255; img.data[i + 2] = ((nz / l) * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}, 256, 99); t.colorSpace = THREE.NoColorSpace; return t; };
