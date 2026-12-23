// TEKNIKA 3D - LATAR: pohon, rumah, bukit (instancing; posisi dari biji acak, jadi sama setiap render).
// Bentuknya low-poly bersih (bidang datar, tanpa garis tinta) supaya struktur yang dijelaskan tetap jadi pusat perhatian.
import React, { useMemo } from "react";
import * as THREE from "three";
import { LOOK } from "./look";
import { rng } from "./math";

type Rect = [number, number, number, number]; // x0, x1, z0, z1
const inside = (x: number, z: number, r: Rect, pad = 0) => x > r[0] - pad && x < r[1] + pad && z > r[2] - pad && z < r[3] + pad;

const scatter = (area: Rect, n: number, seed: number, avoid: Rect[], pad: number, clump = 0.5) => {
  const r = rng(seed); const out: { x: number; z: number; s: number; k: number }[] = [];
  // titik pusat rumpun, supaya sebaran terasa alami (bergerombol), bukan rata
  const centers = Array.from({ length: Math.max(2, Math.round(n / 9)) }, () => [area[0] + r() * (area[1] - area[0]), area[2] + r() * (area[3] - area[2])]);
  let tries = 0;
  while (out.length < n && tries++ < n * 40) {
    let x: number, z: number;
    if (r() < clump) { const c = centers[Math.floor(r() * centers.length)]; const a = r() * 6.283, d = Math.sqrt(r()) * 26; x = c[0] + Math.cos(a) * d; z = c[1] + Math.sin(a) * d; }
    else { x = area[0] + r() * (area[1] - area[0]); z = area[2] + r() * (area[3] - area[2]); }
    if (!inside(x, z, area) || avoid.some((a) => inside(x, z, a, pad))) continue;
    out.push({ x, z, s: 0.75 + r() * 0.6, k: r() });
  }
  return out;
};

const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), Pv = new THREE.Vector3(), C = new THREE.Color();

export const Trees: React.FC<{ area: Rect; n?: number; seed?: number; avoid?: Rect[]; size?: number; kind?: "bulat" | "kelapa" }> = ({ area, n = 60, seed = 1, avoid = [], size = 1, kind = "bulat" }) => {
  const objs = useMemo(() => {
    const pts = scatter(area, n, seed, avoid, 3);
    const r = rng(seed + 5);
    const tg = new THREE.CylinderGeometry(0.16, 0.3, 1, 6); tg.translate(0, 0.5, 0);
    const cg = kind === "kelapa" ? new THREE.ConeGeometry(1, 0.35, 7) : new THREE.IcosahedronGeometry(1, 0);
    const tm = new THREE.MeshStandardMaterial({ color: "#5a4331", roughness: 1 });
    const cm = new THREE.MeshStandardMaterial({ roughness: 0.92, flatShading: true });
    const trunk = new THREE.InstancedMesh(tg, tm, pts.length);
    const per = kind === "kelapa" ? 1 : 2;
    const crown = new THREE.InstancedMesh(cg, cm, pts.length * per);
    pts.forEach((p, i) => {
      const h = (kind === "kelapa" ? 9 + r() * 4 : 3.2 + r() * 2.4) * size * p.s;
      E.set((r() - 0.5) * 0.08, 0, (r() - 0.5) * 0.08); Q.setFromEuler(E);
      M4.compose(Pv.set(p.x, 0, p.z), Q, S.set(size * p.s, h * (kind === "kelapa" ? 1 : 0.6), size * p.s)); trunk.setMatrixAt(i, M4);
      const R = (kind === "kelapa" ? 3.2 : 2.2 + r() * 1.4) * size * p.s;
      for (let j = 0; j < per; j++) {
        const rr = j ? R * 0.7 : R;
        E.set(r() * 3, r() * 3, r() * 3); Q.setFromEuler(kind === "kelapa" ? E.set(0, r() * 6, 0) : E);
        M4.compose(Pv.set(p.x + (j ? (r() - 0.5) * R : 0), (kind === "kelapa" ? h : h * 0.6 + R * 0.55) + j * R * 0.55, p.z + (j ? (r() - 0.5) * R : 0)), Q, S.set(rr, rr * (kind === "kelapa" ? 1 : 0.85), rr));
        crown.setMatrixAt(i * per + j, M4);
        crown.setColorAt(i * per + j, C.set(LOOK.daun[Math.floor(r() * LOOK.daun.length)]).multiplyScalar(0.9 + r() * 0.2));
      }
    });
    for (const m of [trunk, crown]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.needsUpdate = true; }
    return [trunk, crown];
  }, [JSON.stringify([area, avoid]), n, seed, size, kind]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} />)}</>;
};

export const Houses: React.FC<{ area: Rect; n?: number; seed?: number; avoid?: Rect[]; face?: number }> = ({ area, n = 12, seed = 3, avoid = [], face }) => {
  const objs = useMemo(() => {
    const pts = scatter(area, n, seed, avoid, 9, 0.7);
    const r = rng(seed + 9);
    const bg = new THREE.BoxGeometry(1, 1, 1); bg.translate(0, 0.5, 0);
    const rg = new THREE.ConeGeometry(0.75, 1, 4); rg.rotateY(Math.PI / 4); rg.translate(0, 0.5, 0);
    const bm = new THREE.MeshStandardMaterial({ roughness: 0.85 }), rm = new THREE.MeshStandardMaterial({ roughness: 0.75, flatShading: true });
    const body = new THREE.InstancedMesh(bg, bm, pts.length), roof = new THREE.InstancedMesh(rg, rm, pts.length);
    pts.forEach((p, i) => {
      const w = 6 + r() * 4, d = 7 + r() * 4, h = 3 + r() * 1.2, yaw = face ?? Math.round(r() * 4) * (Math.PI / 2) + (r() - 0.5) * 0.2;
      Q.setFromEuler(E.set(0, yaw, 0));
      M4.compose(Pv.set(p.x, 0, p.z), Q, S.set(w, h, d)); body.setMatrixAt(i, M4);
      body.setColorAt(i, C.set(LOOK.dinding[Math.floor(r() * LOOK.dinding.length)]));
      M4.compose(Pv.set(p.x, h, p.z), Q, S.set(w * 1.42, 1.6 + r() * 1.2, d * 1.42)); roof.setMatrixAt(i, M4);
      roof.setColorAt(i, C.set(LOOK.atap[Math.floor(r() * LOOK.atap.length)]));
    });
    for (const m of [body, roof]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.needsUpdate = true; }
    return [body, roof];
  }, [JSON.stringify([area, avoid]), n, seed, face]);
  return <>{objs.map((o, i) => <primitive key={i} object={o} />)}</>;
};

/** bukit jauh di cakrawala (cincin), hilang ke dalam kabut */
export const Hills: React.FC<{ seed?: number; n?: number; ring?: [number, number]; height?: [number, number]; arc?: [number, number] }> = ({ seed = 7, n = 14, ring = [600, 1100], height = [60, 180], arc = [-180, 180] }) => {
  const obj = useMemo(() => {
    const r = rng(seed);
    const g = new THREE.IcosahedronGeometry(1, 2);
    const m = new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true });
    const mesh = new THREE.InstancedMesh(g, m, n);
    for (let i = 0; i < n; i++) {
      const a = ((arc[0] + (arc[1] - arc[0]) * (i + r() * 0.8) / n) * Math.PI) / 180, d = ring[0] + r() * (ring[1] - ring[0]);
      const h = height[0] + r() * (height[1] - height[0]), w = h * (2.2 + r() * 1.6);
      M4.compose(Pv.set(Math.sin(a) * d, -h * 0.15, -Math.cos(a) * d), Q.setFromEuler(E.set(0, r() * 6, 0)), S.set(w, h, w * (0.7 + r() * 0.5)));
      mesh.setMatrixAt(i, M4);
      mesh.setColorAt(i, C.set(LOOK.daun[i % LOOK.daun.length]).lerp(new THREE.Color(LOOK.fog.color), 0.25 + r() * 0.2));
    }
    mesh.frustumCulled = false; mesh.receiveShadow = false; mesh.instanceMatrix.needsUpdate = true;
    return mesh;
  }, [seed, n, JSON.stringify([ring, height, arc])]);
  return <primitive object={obj} />;
};
