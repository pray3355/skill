// TEKNIKA 3D - matematika dasar: easing, rentang waktu, angka acak berbiji, noise halus.
// Semua animasi film dihitung dari detik t (bukan jam dinding), jadi setiap frame selalu sama.

export type V3 = [number, number, number];
export type V2 = [number, number];

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const lerp3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
export const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const len3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const deg = (r: number) => (r * 180) / Math.PI;
export const rad = (d: number) => (d * Math.PI) / 180;

export const EASE = {
  linear: (u: number) => u,
  smooth: (u: number) => u * u * (3 - 2 * u),
  smoother: (u: number) => u * u * u * (u * (u * 6 - 15) + 10),
  in: (u: number) => u * u * u,
  out: (u: number) => 1 - Math.pow(1 - u, 3),
  inOut: (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  outQuart: (u: number) => 1 - Math.pow(1 - u, 4),
  expo: (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u < 0.5 ? Math.pow(2, 20 * u - 10) / 2 : (2 - Math.pow(2, -20 * u + 10)) / 2),
  back: (u: number) => { const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); },
  // gerak kamera "sinematik": mulai pelan, meluncur, mendarat lembut dengan sedikit ekor panjang
  cine: (u: number) => { const a = u * u * u * (u * (u * 6 - 15) + 10); return a * 0.85 + (1 - Math.pow(1 - u, 4)) * 0.15; },
} as const;
export type EaseName = keyof typeof EASE;

/** progres 0..1 antara detik a dan b dengan easing */
export const ramp = (t: number, a: number, b: number, ease: EaseName = "smoother") =>
  b <= a ? (t >= a ? 1 : 0) : EASE[ease](clamp((t - a) / (b - a)));

/** visibilitas 0..1: muncul di a (fade fi), hilang di b (fade fo) */
export const win = (t: number, a: number, b: number, fi = 0.3, fo = 0.3) =>
  Math.min(ramp(t, a, a + fi, "smooth"), 1 - ramp(t, b - fo, b, "smooth"));

/** angka acak berbiji (mulberry32) - sama setiap render */
export const rng = (seed: number) => {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
};

const hash = (i: number, seed: number) => {
  let x = Math.imul((i | 0) ^ Math.imul(seed | 0, 0x9e3779b1), 0x85ebca6b);
  x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
};
/** noise 1D halus (-1..1), untuk getar kamera genggam */
export const noise1 = (x: number, seed = 1) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(hash(i, seed), hash(i + 1, seed), u) * 2 - 1;
};
/** fbm: tiga oktaf noise1 */
export const fbm1 = (x: number, seed = 1) => noise1(x, seed) * 0.6 + noise1(x * 2.1, seed + 7) * 0.28 + noise1(x * 4.3, seed + 13) * 0.12;

/** titik di garis p-q pada ketinggian y (bantu menyusun penampang) */
export const xAtY = (p: V2, q: V2, y: number) => p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1] || 1e-9);

/** kurva Catmull-Rom melalui titik-titik (u 0..1 sepanjang semua segmen) */
export const catmull = (pts: V3[], u: number): V3 => {
  if (pts.length === 1) return pts[0];
  const n = pts.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
  const c = (k: 0 | 1 | 2) => {
    const a = p0[k], b = p1[k], cc = p2[k], d = p3[k];
    return 0.5 * (2 * b + (-a + cc) * f + (2 * a - 5 * b + 4 * cc - d) * f * f + (-a + 3 * b - 3 * cc + d) * f * f * f);
  };
  return [c(0), c(1), c(2)];
};
