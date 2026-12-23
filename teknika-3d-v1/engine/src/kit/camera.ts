// TEKNIKA 3D - MESIN KAMERA.
// Kamera = daftar SHOT yang menempel ke jam naskah. Tiap shot punya JENIS gerak (establish, orbit, push, crane,
// vertigo, track, path, ...) yang terus bergerak selama shot-nya; perpindahan antar shot memakai:
//   glide - meluncur melengkung (interpolasi bola di sekitar titik pandang, kecepatan menyambung, tidak berhenti)
//   whip  - sabetan cepat dengan blur arah
//   zoom  - masuk lewat zoom (fov menyempit, ganti, melebar) dengan blur radial
//   cut   - potong keras (di jeda VO)
// Ditambah getar genggam halus, guncangan tumbukan (HITS), roll, dan fokus otomatis untuk ruang tajam.
// Fungsi murni: pose = camAt(t, SHOTS, HITS). Overlay memproyeksikan titik 3D dengan pose yang sama.
import * as THREE from "three";
import { add3, clamp, deg, EASE, EaseName, fbm1, lerp, lerp3, len3, rad, sub3, V3, catmull } from "./math";

export type N2 = number | [number, number];
export type Enter = "glide" | "cut" | "whip" | "zoom";
export type ShotKind = "bebas" | "establish" | "orbit" | "push" | "pull" | "crane" | "low" | "top" | "macro" | "vertigo" | "track" | "path";

export type Shot = {
  /** detik mulai shot (dari jam naskah: T.x) */
  at: number;
  kind?: ShotKind;
  /** titik pandang; fungsi (t) untuk mengikuti benda bergerak */
  target?: V3 | ((t: number) => V3);
  /** jarak kamera ke titik pandang (m); [awal, akhir] untuk bergerak */
  dist?: N2;
  /** azimut (derajat): 0 = kamera di sisi +z menghadap penampang z=0, + = berputar ke sisi +x */
  az?: N2;
  /** elevasi (derajat di atas horizontal) */
  el?: N2;
  /** sudut pandang vertikal (derajat). Kecil = tele/makro, besar = lebar */
  fov?: N2;
  /** kemiringan kamera (derajat), untuk momen dramatis */
  roll?: N2;
  /** 0..1 blur latar (ruang tajam) - untuk shot dekat */
  dof?: number;
  /** getar genggam 0..1 (default 0.12; 0 = tripod) */
  shake?: number;
  /** kurva gerak di dalam shot (default "cine") */
  ease?: EaseName;
  /** cara masuk dari shot sebelumnya (default "glide") */
  enter?: Enter;
  /** lama transisi (detik): glide 1.1, whip 0.38, zoom 0.5 */
  blend?: number;
  /** lengkung transisi glide (derajat naik di tengah perjalanan); default otomatis */
  arc?: number;
  /** kind "path": lintasan posisi kamera (Catmull-Rom) */
  pts?: V3[];
  /** kind "path": titik pandang tetap atau lintasan */
  look?: V3 | V3[];
};

export type Hit = { t: number; k?: number };
export type Pose = {
  pos: V3; target: V3; fov: number; roll: number; dof: number; focus: number;
  blurX: number;   // 0..1 blur sabetan (whip)
  blurR: number;   // 0..1 blur zoom
};

const pick = (v: N2 | undefined, d: N2): [number, number] => {
  const x = v ?? d; return Array.isArray(x) ? [x[0], x[1]] : [x, x];
};
const one = (v: N2 | undefined, d: number) => (v == null ? d : Array.isArray(v) ? v[0] : v);
const sph = (r: number, azD: number, elD: number): V3 => {
  const a = rad(azD), e = rad(elD);
  return [r * Math.sin(a) * Math.cos(e), r * Math.sin(e), r * Math.cos(a) * Math.cos(e)];
};
const toSph = (o: V3) => {
  const r = Math.max(1e-6, len3(o));
  return { r, az: deg(Math.atan2(o[0], o[2])), el: deg(Math.asin(clamp(o[1] / r, -1, 1))) };
};
const angLerp = (a: number, b: number, u: number) => { let d = ((b - a + 540) % 360) - 180; return a + d * u; };

type Full = {
  kind: ShotKind; target: (t: number) => V3; dist: [number, number]; az: [number, number]; el: [number, number];
  fov: [number, number]; roll: [number, number]; dof: number; shake: number; ease: EaseName; vertigo: boolean;
  pts?: V3[]; look?: V3 | V3[];
};

/** isi nilai bawaan tiap jenis shot - jenis = "rasa" gerak, angka yang diberi tetap menang */
const resolve = (s: Shot): Full => {
  const tg = s.target ?? [0, 0, 0];
  const target = typeof tg === "function" ? tg : () => tg as V3;
  const d = one(s.dist, 40), a = one(s.az, 0), e = one(s.el, 15);
  const k = s.kind ?? "bebas";
  const base: Full = {
    kind: k, target, dist: pick(s.dist, d), az: pick(s.az, a), el: pick(s.el, e), fov: pick(s.fov, 32), roll: pick(s.roll, 0),
    dof: s.dof ?? 0, shake: s.shake ?? 0.12, ease: s.ease ?? "cine", vertigo: false, pts: s.pts, look: s.look,
  };
  const only = (v: N2 | undefined) => v == null || !Array.isArray(v); // nilai tunggal -> preset boleh membentangkan
  switch (k) {
    case "establish":
      if (only(s.dist)) base.dist = [d * 1.12, d];
      if (only(s.az)) base.az = [a + 9, a - 5];
      if (only(s.el)) base.el = [e + 5, e];
      if (s.fov == null) base.fov = [30, 30];
      if (s.shake == null) base.shake = 0.06;
      break;
    case "orbit":
      if (only(s.az)) base.az = [a - 24, a + 24];
      if (s.shake == null) base.shake = 0.08;
      break;
    case "push":
      if (only(s.dist)) base.dist = [d * 1.45, d];
      if (s.ease == null) base.ease = "inOut";
      break;
    case "pull":
      if (only(s.dist)) base.dist = [d, d * 1.7];
      if (only(s.el)) base.el = [e, e + 6];
      break;
    case "crane":
      if (only(s.el)) base.el = [Math.max(2, e - 14), e + 14];
      if (only(s.dist)) base.dist = [d * 0.95, d * 1.12];
      break;
    case "low":
      if (only(s.el)) base.el = [3, 9];
      if (s.fov == null) base.fov = [38, 36];
      if (s.shake == null) base.shake = 0.16;
      break;
    case "top":
      if (only(s.el)) base.el = [76, 84];
      if (only(s.az)) base.az = [a, a + 32];
      break;
    case "macro":
      if (s.fov == null) base.fov = [22, 21];
      if (s.dof == null) base.dof = 0.8;
      if (only(s.az)) base.az = [a - 5, a + 5];
      if (only(s.dist)) base.dist = [d * 1.1, d];
      if (s.shake == null) base.shake = 0.2;
      break;
    case "vertigo":
      if (only(s.dist)) base.dist = [d * 2.4, d];
      base.vertigo = true;
      if (s.ease == null) base.ease = "inOut";
      break;
    case "track":
      if (only(s.az)) base.az = [a - 6, a + 6];
      if (s.shake == null) base.shake = 0.18;
      break;
    default: break;
  }
  return base;
};

const shotPose = (f: Full, t: number, t0: number, t1: number) => {
  const u = EASE[f.ease](clamp((t - t0) / Math.max(1e-3, t1 - t0)));
  const L = (p: [number, number]) => lerp(p[0], p[1], u);
  let target: V3, pos: V3;
  const dist = L(f.dist);
  if (f.kind === "path" && f.pts && f.pts.length) {
    pos = catmull(f.pts, u);
    target = Array.isArray(f.look?.[0]) ? catmull(f.look as V3[], u) : ((f.look as V3) ?? f.target(t));
  } else {
    target = f.target(t);
    pos = add3(target, sph(dist, L(f.az), L(f.el)));
  }
  let fov = L(f.fov);
  if (f.vertigo) { // ukuran subjek tetap, latar "melar": fov mengimbangi jarak
    const H = 2 * f.dist[1] * Math.tan(rad(f.fov[1]) / 2);
    fov = deg(2 * Math.atan(H / (2 * dist)));
  }
  return { pos, target, fov, roll: L(f.roll), dof: f.dof, shake: f.shake };
};

const BLEND: Record<Enter, number> = { glide: 1.1, whip: 0.38, zoom: 0.5, cut: 0 };

export type Rig = { shots: Shot[]; full: Full[]; hits: Hit[]; end: number };
export const makeRig = (shots: Shot[], hits: Hit[] = [], end = 1e9): Rig => {
  const s = [...shots].sort((a, b) => a.at - b.at);
  return { shots: s, full: s.map(resolve), hits, end };
};

/** batas shot k: dimulai di at_k, "diperpanjang" sampai transisi shot berikutnya selesai (kecepatan menyambung) */
const spanOf = (rig: Rig, k: number) => {
  const n = rig.shots[k + 1];
  const t0 = rig.shots[k].at;
  const t1 = n ? n.at + (n.enter === "cut" ? 0 : n.blend ?? BLEND[n.enter ?? "glide"]) : Math.max(t0 + 1, rig.end);
  return [t0, t1] as const;
};

export const camAt = (rig: Rig, t: number): Pose => {
  const S = rig.shots;
  let k = 0; while (k + 1 < S.length && t >= S[k + 1].at) k++;
  const [a0, a1] = spanOf(rig, k);
  const cur = shotPose(rig.full[k], t, a0, a1);
  let pos = cur.pos, target = cur.target, fov = cur.fov, roll = cur.roll, dof = cur.dof, shake = cur.shake;
  let blurX = 0, blurR = 0;

  const sh = S[k], enter = sh.enter ?? "glide", B = sh.blend ?? BLEND[enter];
  if (k > 0 && enter !== "cut" && t < sh.at + B) {
    const [p0, p1] = spanOf(rig, k - 1);
    const prev = shotPose(rig.full[k - 1], t, p0, p1);
    const w0 = clamp((t - sh.at) / B);
    if (enter === "zoom") {
      if (w0 < 0.5) {
        const z = EASE.in(w0 * 2);
        pos = prev.pos; target = prev.target; fov = prev.fov * lerp(1, 0.32, z); roll = prev.roll; dof = prev.dof; blurR = z;
      } else {
        const z = EASE.out((w0 - 0.5) * 2);
        fov = cur.fov * lerp(1.7, 1, z); blurR = 1 - z;
      }
    } else {
      const w = enter === "whip" ? EASE.expo(w0) : EASE.smoother(w0);
      const tg = lerp3(prev.target, cur.target, w);
      const A = toSph(sub3(prev.pos, prev.target)), Bs = toSph(sub3(cur.pos, cur.target));
      const dAz = Math.abs(((Bs.az - A.az + 540) % 360) - 180), dEl = Math.abs(Bs.el - A.el);
      const arc = enter === "whip" ? 0 : sh.arc ?? Math.min(12, 0.16 * dAz + 0.25 * dEl);
      const move = len3(sub3(cur.target, prev.target));
      const breath = enter === "whip" ? 0 : 0.16 * Math.min(1, move / Math.max(A.r, Bs.r));
      const bump = Math.sin(Math.PI * w);
      const r = Math.exp(lerp(Math.log(A.r), Math.log(Bs.r), w)) * (1 + breath * bump);
      pos = add3(tg, sph(r, angLerp(A.az, Bs.az, w), lerp(A.el, Bs.el, w) + arc * bump));
      target = tg;
      fov = lerp(prev.fov, cur.fov, w); roll = lerp(prev.roll, cur.roll, w); dof = lerp(prev.dof, cur.dof, w); shake = lerp(prev.shake, cur.shake, w);
      if (enter === "whip") blurX = Math.pow(Math.sin(Math.PI * w0), 2);
    }
  }

  // getar genggam: posisi & titik pandang bergeser sedikit dengan noise halus (bukan acak per frame)
  const dist = len3(sub3(pos, target));
  if (shake > 0) {
    const A = shake * dist * 0.0032;
    pos = add3(pos, [fbm1(t * 0.55, 11) * A, fbm1(t * 0.47, 23) * A * 0.7, fbm1(t * 0.51, 37) * A]);
    target = add3(target, [fbm1(t * 0.8, 41) * A * 0.6, fbm1(t * 0.74, 53) * A * 0.5, 0]);
    roll += fbm1(t * 0.35, 61) * shake * 0.9;
  }
  // guncangan tumbukan (benda berat mendarat, air menghantam)
  for (const h of rig.hits) {
    const dt = t - h.t;
    if (dt < 0 || dt > 1.4) continue;
    const amp = (h.k ?? 1) * Math.exp(-dt * 5.5) * dist * 0.006;
    pos = add3(pos, [Math.sin(dt * 47) * amp * 0.6, Math.sin(dt * 39 + 1.3) * amp, 0]);
    roll += Math.sin(dt * 31) * (h.k ?? 1) * Math.exp(-dt * 6) * 0.8;
  }
  return { pos, target, fov, roll, dof, focus: dist, blurX, blurR };
};

/** kapan suara kamera perlu: whip/zoom selalu; glide hanya kalau perpindahannya besar */
export const cameraCues = (rig: Rig): { t: number; kind: "whoosh" | "whoosh-low" | "whip" | "zoom" }[] => {
  const out: { t: number; kind: "whoosh" | "whoosh-low" | "whip" | "zoom" }[] = [];
  rig.shots.forEach((s, k) => {
    if (k === 0) return;
    const e = s.enter ?? "glide";
    if (e === "whip") out.push({ t: s.at - 0.06, kind: "whip" });
    else if (e === "zoom") out.push({ t: s.at - 0.1, kind: "zoom" });
    else if (e === "glide") {
      const a = camAt(rig, s.at - 0.01), b = camAt(rig, s.at + (s.blend ?? BLEND.glide));
      const big = len3(sub3(a.pos, b.pos)) > 0.55 * Math.min(len3(sub3(a.pos, a.target)), len3(sub3(b.pos, b.target)));
      if (big) out.push({ t: s.at - 0.05, kind: k % 2 ? "whoosh" : "whoosh-low" });
    }
  });
  return out;
};

/** detik potong keras (untuk pemeriksaan) */
export const cutsOf = (rig: Rig) => rig.shots.filter((s, k) => k > 0 && s.enter === "cut").map((s) => s.at);

// ---- kamera three.js dari pose (dipakai rig 3D dan proyeksi overlay) ----
export const applyPose = (cam: THREE.PerspectiveCamera, p: Pose, aspect: number) => {
  cam.position.set(p.pos[0], p.pos[1], p.pos[2]);
  cam.up.set(0, 1, 0);
  cam.lookAt(p.target[0], p.target[1], p.target[2]);
  if (p.roll) cam.rotateZ(rad(p.roll));
  cam.fov = p.fov; cam.aspect = aspect;
  cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
};

const PCAM = new THREE.PerspectiveCamera(30, 1, 0.3, 8000);
const TMP = new THREE.Vector3();
/** titik dunia -> piksel layar. vis=false kalau di belakang kamera / jauh di luar layar */
export const project = (p: Pose, w: number, h: number, pt: V3) => {
  applyPose(PCAM, p, w / h);
  TMP.set(pt[0], pt[1], pt[2]).project(PCAM);
  const x = (TMP.x * 0.5 + 0.5) * w, y = (-TMP.y * 0.5 + 0.5) * h;
  const vis = TMP.z < 1 && TMP.z > -1 && x > -w * 0.2 && x < w * 1.2 && y > -h * 0.2 && y < h * 1.2;
  return { x, y, vis };
};
