// TEKNIKA 3D - LOKASI & PENAMPANG.
// Konvensi: 1 unit = 1 m, permukaan tanah y = 0. Benda panjang (jalan, tanggul, rel, pipa, terowongan) membentang
// sepanjang sumbu Z dan DIBELAH di bidang z = 0; kamera berdiri di sisi +z menghadap penampang.
// Penampang digambar sebagai poligon di bidang x-y (Slice shape) lalu diekstrusi sepanjang z, jadi muka belahannya
// adalah benda padat sungguhan (bukan gambar tempel). <CutSite> merender isinya dua kali: blok jauh (z <= 0, tetap)
// dan blok dekat (z >= 0) yang DIBUKA: turun / geser / angkat / xray (tembus pandang).
import React, { createContext, useContext, useMemo } from "react";
import * as THREE from "three";
import { LOOK } from "./look";
import { material, MatName, waterNormal } from "./materials";
import { ramp, V2, V3, win } from "./math";
import { useT } from "./time";

export type OpenMode = "turun" | "geser" | "angkat" | "xray";
type Half = { half: "far" | "near"; z0: number; z1: number; xray: number; flash: number };
const CutCtx = createContext<Half | null>(null);
/** untuk geometri buatan sendiri di dalam <CutSite>: half "far" (z0..0, tetap) / "near" (0..z1, dibuka), xray, flash.
 *  null bila di luar CutSite. */
export const useCut = () => useContext(CutCtx);

/** kotak dengan UV = koordinat dunia (m), supaya tekstur bahan menyambung dengan Slice di sebelahnya */
export const boxUV = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    if (ax > 0.5) uv.setXY(i, p.getZ(i), p.getY(i)); else if (ay > 0.5) uv.setXY(i, p.getX(i), p.getZ(i)); else uv.setXY(i, p.getX(i), p.getY(i));
  }
  uv.needsUpdate = true; return g;
};

/** cahaya aksen: warna anotasi dibuat sedikit "HDR" supaya ditangkap bloom */
export const glowColor = (hex: string, k = 1.4) => new THREE.Color(hex).multiplyScalar(k);

export type CutProps = {
  /** batas lokasi yang dibelah (m) */
  x: [number, number]; z: [number, number];
  /** kedalaman blok di bawah tanah (m, positif) */
  depth: number;
  /** cara & waktu membuka blok dekat */
  open?: { mode: OpenMode; at: number; dur?: number; dir?: 1 | -1 };
  /** garis belahan (poligon x-y sepanjang permukaan atas). Default: garis lurus di permukaan tanah */
  seam?: V2[];
  children: React.ReactNode;
};

export const CutSite: React.FC<CutProps> = ({ x, z, depth, open, seam, children }) => {
  const t = useT();
  const mode = open?.mode ?? "turun", dur = open?.dur ?? 1.4, dir = open?.dir ?? 1;
  const p = open ? ramp(t, open.at, open.at + dur, mode === "xray" ? "smoother" : "inOut") : 0;
  const W = x[1] - x[0];
  let pos: V3 = [0, 0, 0], rot: V3 = [0, 0, 0];
  if (mode === "turun") pos = [0, -p * (depth + 8), 0];
  if (mode === "geser") pos = [dir * p * (W + 10), 0, 0];
  if (mode === "angkat") { pos = [0, p * (depth * 1.4 + 16), p * 3]; rot = [-p * 0.1, 0, 0]; }
  const gone = mode !== "xray" && p >= 0.999;
  const flash = open ? win(t, open.at + dur * 0.7, open.at + dur + 0.45, 0.15, 0.4) * 0.6 : 0;
  return <>
    <CutCtx.Provider value={{ half: "far", z0: z[0], z1: 0, xray: 0, flash }}>{children}</CutCtx.Provider>
    {gone ? null : <group position={pos} rotation={rot}>
      <CutCtx.Provider value={{ half: "near", z0: 0.004, z1: z[1], xray: mode === "xray" ? p : 0, flash: 0 }}>{children}</CutCtx.Provider>
    </group>}
    {mode !== "xray" && p > 0.001 ? <Pit x={x} z1={z[1]} depth={depth} /> : null}
    {open ? <Seam pts={seam ?? [[x[0], 0], [x[1], 0]]} at={open.at} until={open.at + dur + 0.9} /> : null}
  </>;
};

const prism = (shape: V2[], holes: V2[][] | undefined, z0: number, z1: number) => {
  const s = new THREE.Shape(shape.map(([a, b]) => new THREE.Vector2(a, b)));
  for (const h of holes ?? []) s.holes.push(new THREE.Path(h.map(([a, b]) => new THREE.Vector2(a, b))));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.01, z1 - z0), bevelEnabled: false, steps: 1 });
  g.translate(0, 0, z0); g.computeVertexNormals();
  return g; // UV = koordinat meter (WorldUVGenerator bawaan three)
};

export type SliceProps = {
  /** poligon penampang di bidang x-y (m), searah atau berlawanan jarum jam */
  shape: V2[]; holes?: V2[][];
  mat: MatName; color?: string;
  /** bahan permukaan LUAR (lereng, puncak, alas). Muka belahan tetap `mat`. Contoh: isi "timbunan", kulit "rumput" */
  skin?: MatName;
  /** rentang z bila dipakai di luar CutSite */
  z?: [number, number];
  /** [mulai, selesai] lapisan ini disorot (pendar warna aksen) */
  glow?: [number, number];
  shadow?: boolean;
};

/** satu lapisan / bagian padat dengan penampang `shape`. Di dalam CutSite otomatis terbelah di z = 0. */
export const Slice: React.FC<SliceProps> = ({ shape, holes, mat, color, skin, z, glow, shadow = true }) => {
  const ctx = useContext(CutCtx); const t = useT();
  const z0 = ctx ? ctx.z0 : z?.[0] ?? -40, z1 = ctx ? ctx.z1 : z?.[1] ?? 40;
  const key = JSON.stringify([shape, holes ?? null]);
  const geo = useMemo(() => prism(shape, holes, z0, z1), [key, z0, z1]);
  const edges = useMemo(() => new THREE.EdgesGeometry(geo, 20), [geo]);
  // ExtrudeGeometry: grup 0 = tutup (muka belahan), grup 1 = sisi (permukaan luar)
  const ms = useMemo(() => [material(mat, color), skin ? material(skin) : material(mat, color)], [mat, color, skin]);
  const xr = ctx?.xray ?? 0;
  const g = (glow ? win(t, glow[0], glow[1], 0.25, 0.45) * (0.82 + 0.18 * Math.sin(t * 7)) : 0) + (ctx?.flash ?? 0) * 0.5;
  const transp = xr > 0.001;
  for (const m of ms) {
    m.emissive.set(LOOK.aksen); m.emissiveIntensity = 0.55 * g;
    if (m.transparent !== transp) { m.transparent = transp; m.needsUpdate = true; }
    m.opacity = 1 - 0.88 * xr; m.depthWrite = xr < 0.5;
  }
  return <group>
    <mesh geometry={geo} material={ms} castShadow={shadow && xr < 0.5} receiveShadow />
    {transp ? <lineSegments geometry={edges}>
      <lineBasicMaterial color={glowColor(LOOK.aksen)} transparent opacity={0.9 * xr} toneMapped={false} />
    </lineSegments> : null}
  </group>;
};

/** air bervolume (sungai, kolam, banjir). level boleh berubah tiap frame. Di dalam CutSite ikut terbelah. */
export const Water: React.FC<{ x: [number, number]; bed: number; level: number; z?: [number, number]; opacity?: number; color?: string }> = ({ x, bed, level, z, opacity = 0.8, color }) => {
  const ctx = useContext(CutCtx); const t = useT();
  // muka belahan air sedikit di belakang z = 0 supaya tidak berkedip dengan tanah di bidang yang sama
  const z0 = ctx ? ctx.z0 : z?.[0] ?? -40, z1 = ctx ? (ctx.half === "far" ? -0.012 : ctx.z1) : z?.[1] ?? 40;
  const zz0 = ctx?.half === "near" ? 0.016 : z0;
  const m = useMemo(() => {
    const n = waterNormal().clone(); n.needsUpdate = true;
    return new THREE.MeshStandardMaterial({ color: color ?? LOOK.air, transparent: true, opacity, roughness: 0.1, metalness: 0.05, normalMap: n, normalScale: new THREE.Vector2(0.35, 0.35) });
  }, [opacity, color]);
  const W = x[1] - x[0], H = Math.max(0.02, level - bed), D = Math.max(0.02, z1 - zz0);
  m.normalMap!.repeat.set(W / 14, D / 14); m.normalMap!.offset.set(t * 0.012, t * 0.02);
  m.opacity = opacity * (1 - 0.5 * (ctx?.xray ?? 0));
  return <mesh position={[(x[0] + x[1]) / 2, bed + H / 2, (zz0 + z1) / 2]} scale={[W, H, D]} material={m} receiveShadow>
    <boxGeometry args={[1, 1, 1]} />
  </mesh>;
};

/** tanah luas berumput dengan lubang di tempat blok penampang (supaya blok tidak tertutup) */
export const Ground: React.FC<{ holes?: [number, number, number, number][]; polys?: V2[][]; size?: number; y?: number; mat?: MatName }> = ({ holes = [], polys = [], size = 2600, y = 0, mat = "rumput" }) => {
  // holes: persegi [x0,x1,z0,z1]. polys: lubang poligon titik (x, z) - pakai bila beberapa lubang bersentuhan (gabungkan jadi satu)
  const geo = useMemo(() => {
    const s = new THREE.Shape([new THREE.Vector2(-size, -size), new THREE.Vector2(size, -size), new THREE.Vector2(size, size), new THREE.Vector2(-size, size)]);
    for (const [x0, x1, z0, z1] of holes) s.holes.push(new THREE.Path([new THREE.Vector2(x0, -z1), new THREE.Vector2(x0, -z0), new THREE.Vector2(x1, -z0), new THREE.Vector2(x1, -z1)]));
    for (const p of polys) s.holes.push(new THREE.Path(p.map(([x, z]) => new THREE.Vector2(x, -z))));
    const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); return g;
  }, [JSON.stringify([holes, polys]), size]);
  const m = useMemo(() => material(mat), [mat]);
  return <mesh geometry={geo} material={m} position={[0, y, 0]} receiveShadow />;
};

/** dinding & lantai lubang setelah blok dekat pergi */
const Pit: React.FC<{ x: [number, number]; z1: number; depth: number }> = ({ x, z1, depth }) => {
  const m = useMemo(() => material("tanah"), []);
  const W = x[1] - x[0], cx = (x[0] + x[1]) / 2, e = 0.03;
  return <group>
    <mesh material={m} position={[cx, -depth + e, z1 / 2]} receiveShadow><boxGeometry args={[W - 2 * e, 0.05, z1]} /></mesh>
    <mesh material={m} position={[x[0] + e, -depth / 2, z1 / 2]} receiveShadow><boxGeometry args={[0.05, depth, z1]} /></mesh>
    <mesh material={m} position={[x[1] - e, -depth / 2, z1 / 2]} receiveShadow><boxGeometry args={[0.05, depth, z1]} /></mesh>
    <mesh material={m} position={[cx, -depth / 2, z1 - e]} receiveShadow><boxGeometry args={[W, depth, 0.05]} /></mesh>
  </group>;
};

/** garis belahan menyala: tumbuh dari ujung ke ujung sebelum blok terbuka, lalu meredup */
const Seam: React.FC<{ pts: V2[]; at: number; until: number }> = ({ pts, at, until }) => {
  const t = useT();
  const geo = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 0; i + 1 < pts.length; i++) path.add(new THREE.LineCurve3(new THREE.Vector3(pts[i][0], pts[i][1] + 0.04, 0.05), new THREE.Vector3(pts[i + 1][0], pts[i + 1][1] + 0.04, 0.05)));
    return new THREE.TubeGeometry(path, Math.max(64, pts.length * 40), 0.07, 6, false);
  }, [JSON.stringify(pts)]);
  const grow = ramp(t, at - 0.7, at, "inOut"), vis = win(t, at - 0.7, until, 0.05, 0.6);
  const n = geo.index ? geo.index.count : 0;
  geo.setDrawRange(0, Math.floor((n * grow) / 6) * 6);
  if (vis <= 0) return null;
  return <mesh geometry={geo}><meshBasicMaterial color={glowColor(LOOK.aksen, 1.8)} transparent opacity={vis} toneMapped={false} /></mesh>;
};
