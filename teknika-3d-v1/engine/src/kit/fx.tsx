// TEKNIKA 3D - ANOTASI DI DALAM DUNIA 3D (ikut perspektif & paralaks kamera, menyala lewat bloom):
//   Flow     - aliran (air merembes, panas, beban menyebar): chevron bergerak di sepanjang lintasan
//   Arrow3D  - panah gaya/beban yang tumbuh dari titik
//   Measure  - garis ukur dengan ujung tegak, tergambar dari tengah ke luar (angkanya pakai <Tag> / <Num>)
//   Ping     - cincin yang memancar di satu titik (pengganti tulisan "lihat di sini")
//   Glint    - kilau sapuan di sepanjang garis (menandai tepi/sambungan)
import React, { useMemo } from "react";
import * as THREE from "three";
import { LOOK } from "./look";
import { catmull, clamp, len3, ramp, sub3, V3, win } from "./math";
import { glowColor } from "./site";
import { useT } from "./time";

const UP = new THREE.Vector3(0, 1, 0), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), D = new THREE.Vector3();

/** warp: bagian [u0,u1] dilalui k kali lebih lambat (aliran "tertahan" di lapisan kedap) */
const warp = (p: number, dw?: [number, number, number]) => {
  if (!dw) return p;
  const [u0, u1, k] = dw, T = 1 - (u1 - u0) + (u1 - u0) * k, x = p * T;
  if (x < u0) return x;
  if (x < u0 + (u1 - u0) * k) return u0 + (x - u0) / k;
  return u1 + (x - u0 - (u1 - u0) * k);
};

export const Flow: React.FC<{
  pts: V3[]; show: [number, number]; n?: number; speed?: number; color?: string; size?: number;
  dwell?: [number, number, number]; fade?: number;
}> = ({ pts, show, n = 14, speed = 0.22, color = LOOK.gaya, size = 0.32, dwell, fade = 0.12 }) => {
  const t = useT();
  const mesh = useMemo(() => {
    const g = new THREE.ConeGeometry(0.42, 1.1, 3); // ujung ke +y, diputar ke arah aliran
    const m = new THREE.MeshBasicMaterial({ color: glowColor(color, 1.5), toneMapped: false, transparent: true });
    const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; return im;
  }, [n, color]);
  const vis = win(t, show[0], show[1], 0.45, 0.5);
  (mesh.material as THREE.MeshBasicMaterial).opacity = vis;
  for (let i = 0; i < n; i++) {
    const p = (((i / n + (t - show[0]) * speed) % 1) + 1) % 1, u = warp(p, dwell);
    const a = catmull(pts, u), b = catmull(pts, Math.min(1, u + 0.004));
    const dir = D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (dir.lengthSq() < 1e-10) dir.set(1, 0, 0);
    Q.setFromUnitVectors(UP, dir.normalize());
    const taper = Math.min(1, p / fade, (1 - p) / fade);
    const s = size * vis * clamp(taper);
    M4.compose(P.set(a[0], a[1], a[2]), Q, S.set(s, s, s)); mesh.setMatrixAt(i, M4);
  }
  mesh.instanceMatrix.needsUpdate = true;
  return vis > 0 ? <primitive object={mesh} /> : null;
};

/** panah gaya: dari `from` ke arah `dir` sepanjang `len` (m) */
export const Arrow3D: React.FC<{ from: V3; dir: V3; len: number; show: [number, number]; color?: string; width?: number; pulse?: boolean }> = ({ from, dir, len, show, color = LOOK.gaya, width = 0.35, pulse = true }) => {
  const t = useT();
  const vis = win(t, show[0], show[1], 0.2, 0.4), g = ramp(t, show[0], show[0] + 0.45, "back");
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: glowColor(color, 1.5), toneMapped: false, transparent: true }), [color]);
  m.opacity = vis;
  if (vis <= 0) return null;
  const d = new THREE.Vector3(...dir).normalize();
  Q.setFromUnitVectors(UP, d);
  const L = len * g * (pulse ? 1 + 0.06 * Math.sin((t - show[0]) * 8) : 1), head = Math.min(L * 0.4, width * 3.2);
  return <group position={from} quaternion={Q.clone()}>
    <mesh material={m} position={[0, (L - head) / 2, 0]}><cylinderGeometry args={[width * 0.45, width * 0.45, Math.max(0.001, L - head), 10]} /></mesh>
    <mesh material={m} position={[0, L - head / 2, 0]}><coneGeometry args={[width * 1.25, head, 14]} /></mesh>
  </group>;
};

/** garis ukur dari a ke b, ujung tegak lurus di bidang yang menghadap `normal` (default menghadap kamera di +z) */
export const Measure: React.FC<{ a: V3; b: V3; show: [number, number]; color?: string; tick?: number; normal?: V3; width?: number }> = ({ a, b, show, color = "#ffffff", tick = 0.7, normal = [0, 0, 1], width = 0.06 }) => {
  const t = useT();
  const vis = win(t, show[0], show[1], 0.1, 0.4), g = ramp(t, show[0], show[0] + 0.55, "inOut");
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: glowColor(color, 1.2), toneMapped: false, transparent: true }), [color]);
  m.opacity = vis;
  if (vis <= 0) return null;
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), mid = A.clone().add(B).multiplyScalar(0.5);
  const dir = B.clone().sub(A), L = dir.length(); dir.normalize();
  const perp = new THREE.Vector3(...normal).cross(dir).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dir), qt = new THREE.Quaternion().setFromUnitVectors(UP, perp);
  const half = (L / 2) * g;
  return <group>
    <mesh material={m} position={mid} quaternion={q}><boxGeometry args={[width, Math.max(0.001, 2 * half), width]} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} material={m} position={mid.clone().addScaledVector(dir, s * half)} quaternion={qt}>
      <boxGeometry args={[width, tick * g, width]} />
    </mesh>)}
  </group>;
};

/** cincin memancar di titik `at`, berulang selama `show`. axis "y" = rebah di tanah, "z" = tegak menghadap kamera */
export const Ping: React.FC<{ at: V3; show: [number, number]; color?: string; size?: number; axis?: "y" | "z"; every?: number }> = ({ at, show, color = LOOK.aksen, size = 2, axis = "z", every = 1.1 }) => {
  const t = useT();
  const ms = useMemo(() => [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: glowColor(color, 1.6), toneMapped: false, transparent: true, side: THREE.DoubleSide, depthWrite: false })), [color]);
  const geo = useMemo(() => new THREE.RingGeometry(0.86, 1, 48), []);
  if (t < show[0] || t > show[1]) return null;
  const rings = [0, 1].map((k) => {
    const ph = (((t - show[0]) / every + k * 0.5) % 1 + 1) % 1;
    return { s: size * (0.25 + ph), o: (1 - ph) * win(t, show[0], show[1], 0.2, 0.3) };
  });
  return <group position={at} rotation={axis === "y" ? [-Math.PI / 2, 0, 0] : [0, 0, 0]}>
    {rings.map((r, i) => { ms[i].opacity = r.o; return <mesh key={i} geometry={geo} scale={r.s} material={ms[i]} />; })}
    <mesh scale={size * 0.12} material={ms[2]}><circleGeometry args={[1, 24]} /></mesh>
  </group>;
};

/** kilau yang menyapu sepanjang garis a->b sekali (menandai sambungan/tepi tanpa tulisan) */
export const Glint: React.FC<{ a: V3; b: V3; at: number; dur?: number; color?: string; width?: number }> = ({ a, b, at, dur = 0.8, color = LOOK.aksen, width = 0.12 }) => {
  const t = useT();
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: glowColor(color, 2), toneMapped: false, transparent: true }), [color]);
  const u = ramp(t, at, at + dur, "inOut"); if (t < at || t > at + dur) return null;
  const L = len3(sub3(b, a)), seg = Math.max(0.6, L * 0.18);
  const c: V3 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  const q = new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize());
  m.opacity = Math.sin(Math.PI * u);
  return <mesh material={m} position={c} quaternion={q}><cylinderGeometry args={[width, width, seg, 8]} /></mesh>;
};
