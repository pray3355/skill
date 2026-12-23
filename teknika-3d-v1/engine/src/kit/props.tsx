// TEKNIKA 3D - PEMBANDING SKALA: truk, mobil, orang. Bentuk generik, tanpa merek/logo.
// Arah depan = +x lokal; `heading` (derajat) memutar di sumbu Y. `roll` = jarak tempuh (m) untuk memutar roda.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { V3 } from "./math";

const std = (color: string, rough = 0.6, metal = 0) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
const RB = (w: number, h: number, d: number, r = 0.12) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.2, h / 2.2, d / 2.2));

const Wheel: React.FC<{ p: V3; r: number; w: number; roll: number; twin?: boolean }> = ({ p, r, w, roll, twin }) => {
  const tyre = useMemo(() => std("#1d1e20", 0.9), []), rim = useMemo(() => std("#b9bec4", 0.4, 0.6), []);
  return <group position={p} rotation={[0, 0, -roll / r]}>
    {(twin ? [-w * 0.55, w * 0.55] : [0]).map((dz, i) => <group key={i} position={[0, 0, dz]}>
      <mesh material={tyre} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[r, r, w, 18]} /></mesh>
      <mesh material={rim} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, (dz >= 0 ? 1 : -1) * w * 0.02]}><cylinderGeometry args={[r * 0.55, r * 0.55, w * 1.04, 10]} /></mesh>
    </group>)}
  </group>;
};

/** truk tiga gandar (± 9.6 m x 2.5 m x 3.7 m) */
export const Truck: React.FC<{ pos: V3; heading?: number; color?: string; cargo?: string; roll?: number }> = ({ pos, heading = 0, color = "#e8e3d6", cargo = "#5b7f95", roll = 0 }) => {
  const m = useMemo(() => ({ body: std(color, 0.45, 0.1), cargo: std(cargo, 0.7), glass: std("#24323a", 0.08, 0.3), dark: std("#2a2c2f", 0.8), lamp: new THREE.MeshBasicMaterial({ color: "#fff4d6" }) }), [color, cargo]);
  const g = useMemo(() => ({ cab: RB(2.3, 2.6, 2.45, 0.18), box: RB(6.9, 2.8, 2.5, 0.08), chassis: new THREE.BoxGeometry(9.2, 0.35, 1.2) }), []);
  return <group position={pos} rotation={[0, (heading * Math.PI) / 180, 0]}>
    <mesh geometry={g.chassis} material={m.dark} position={[0, 0.85, 0]} castShadow />
    <mesh geometry={g.cab} material={m.body} position={[3.55, 2.15, 0]} castShadow receiveShadow />
    <mesh material={m.glass} position={[4.72, 2.75, 0]}><boxGeometry args={[0.06, 1.0, 2.1]} /></mesh>
    {[-0.85, 0.85].map((z) => <mesh key={z} material={m.lamp} position={[4.71, 1.35, z]}><boxGeometry args={[0.05, 0.22, 0.4]} /></mesh>)}
    <mesh geometry={g.box} material={m.cargo} position={[-1.15, 2.45, 0]} castShadow receiveShadow />
    {[3.6, -1.6, -2.9].map((x, i) => <React.Fragment key={x}>
      <Wheel p={[x, 0.52, 1.05]} r={0.52} w={0.38} roll={roll} twin={i > 0} />
      <Wheel p={[x, 0.52, -1.05]} r={0.52} w={0.38} roll={roll} twin={i > 0} />
    </React.Fragment>)}
  </group>;
};

/** mobil penumpang (± 4.4 m) */
export const Car: React.FC<{ pos: V3; heading?: number; color?: string; roll?: number }> = ({ pos, heading = 0, color = "#3f6f9a", roll = 0 }) => {
  const m = useMemo(() => ({ body: std(color, 0.35, 0.3), glass: std("#1f2a31", 0.06, 0.4), lamp: new THREE.MeshBasicMaterial({ color: "#fff4d6" }) }), [color]);
  const g = useMemo(() => ({ low: RB(4.4, 0.75, 1.8, 0.22), top: RB(2.3, 0.62, 1.6, 0.2) }), []);
  return <group position={pos} rotation={[0, (heading * Math.PI) / 180, 0]}>
    <mesh geometry={g.low} material={m.body} position={[0, 0.72, 0]} castShadow receiveShadow />
    <mesh geometry={g.top} material={m.glass} position={[-0.25, 1.36, 0]} castShadow />
    {[-0.6, 0.6].map((z) => <mesh key={z} material={m.lamp} position={[2.19, 0.8, z]}><boxGeometry args={[0.04, 0.14, 0.32]} /></mesh>)}
    {[1.35, -1.35].map((x) => <React.Fragment key={x}>
      <Wheel p={[x, 0.36, 0.82]} r={0.36} w={0.24} roll={roll} />
      <Wheel p={[x, 0.36, -0.82]} r={0.36} w={0.24} roll={roll} />
    </React.Fragment>)}
  </group>;
};

/** orang 1.7 m (pembanding ukuran). walk = fase langkah (detik x kecepatan) */
export const Person: React.FC<{ pos: V3; heading?: number; shirt?: string; pants?: string; walk?: number; helm?: boolean }> = ({ pos, heading = 0, shirt = "#e07a4f", pants = "#2f3a4a", walk = 0, helm = false }) => {
  const m = useMemo(() => ({ s: std(shirt, 0.8), p: std(pants, 0.8), k: std("#c99a74", 0.7), h: std("#f3c33c", 0.5) }), [shirt, pants]);
  const sw = Math.sin(walk * 6) * 0.45 * (walk ? 1 : 0);
  return <group position={pos} rotation={[0, (heading * Math.PI) / 180, 0]}>
    {[-1, 1].map((s) => <mesh key={`l${s}`} material={m.p} position={[0, 0.82, s * 0.11]} rotation={[0, 0, s * sw]} castShadow>
      <boxGeometry args={[0.16, 0.84, 0.16]} />
    </mesh>)}
    <mesh material={m.s} position={[0, 1.27, 0]} castShadow><boxGeometry args={[0.26, 0.62, 0.42]} /></mesh>
    {[-1, 1].map((s) => <mesh key={`a${s}`} material={m.s} position={[0, 1.27, s * 0.27]} rotation={[0, 0, -s * sw]} castShadow><boxGeometry args={[0.12, 0.6, 0.12]} /></mesh>)}
    <mesh material={m.k} position={[0, 1.7, 0]} castShadow><sphereGeometry args={[0.13, 14, 10]} /></mesh>
    {helm ? <mesh material={m.h} position={[0, 1.76, 0]}><sphereGeometry args={[0.15, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh> : null}
  </group>;
};
