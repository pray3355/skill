// CONTOH / TEMPLAT - "Kenapa tanggul sungai bisa menahan air?" (± 30 detik, 9:16, tanpa VO = waktu rencana).
// Untuk video sungguhan: TULIS ULANG file ini untuk topik user (jangan pakai cerita, ukuran, atau shot contoh ini).
// Pola yang dipertahankan:
//   1) NASKAH -> jam naskah S -> jangkar T (semua waktu dari frasa, tidak ada detik ketikan)
//   2) ukuran struktur sebagai konstanta + poligon penampang (x-y), struktur membentang sepanjang z, dibelah di z = 0
//   3) SHOTS: satu shot per ketukan naskah, jenis gerak bervariasi, transisi glide/whip/zoom/cut
//   4) dunia 3D di dalam <Stage>, teks minimal di `overlay`, suara di luar
import React from "react";
import { AbsoluteFill } from "remotion";
import P from "../project.json";
import {
  Arrow3D, CameraSfx, Captions, CutSite, Flow, Ground, Hills, Houses, lerp, makeClock, makeRig, Measure, Person, Ping, ramp,
  Sfx, Shot, Slice, Soundtrack, Stage, Tag, Trees, useFonts, useT, V2, V3, Water, xAtY,
} from "../kit";

// ---------- 1. naskah & jam ----------
export const NASKAH = `
Kenapa tanggul sungai bisa menahan air setinggi ini?
Dari jauh, dia cuma gundukan tanah memanjang.
Tapi coba kita belah.
Di tengahnya ada inti lempung yang dipadatkan.
Lempung ini hampir kedap, air sulit menembusnya.
Di sisi sungai, batu besar melindungi lereng dari gerusan arus.
Saat banjir datang, air mendorong dan mencoba merembes.
Rembesan itu melambat di inti, lalu keluar lewat saluran kerikil di kaki tanggul.
Jadi tanggul tidak melawan air dengan keras. Dia mengatur ke mana air pergi.
`;
const S = makeClock(NASKAH);
const T = {
  jauh: S.at("Dari jauh"), belah: S.at("coba kita belah"), inti: S.at("inti lempung"), kedap: S.at("hampir kedap"),
  batu: S.at("batu besar"), banjir: S.at("Saat banjir"), rembes: S.at("mencoba merembes"), melambat: S.at("melambat di inti"),
  saluran: S.at("saluran kerikil"), jadi: S.at("Jadi tanggul"), atur: S.at("Dia mengatur"),
};
const PJ = P as { voice: string | null; duration: number };
export const LENGTH = PJ.voice && PJ.duration ? PJ.duration : S.end + 2.2;
const OPEN = T.belah + 0.15, OPEN_DUR = 1.6;

// ---------- 2. ukuran & penampang (m) ----------
const H = 5;                                  // tinggi tanggul (contoh)
const TOE = 14, CREST = 2;                    // setengah lebar kaki & puncak
const CORE_B: V2 = [-3, -1.5], CORE_T: V2 = [-1.2, H]; // inti lempung (sisi kiri; kanan dicerminkan)
const c0 = -xAtY(CORE_B, CORE_T, 0);          // setengah lebar inti di muka tanah
const slopeX = (y: number) => TOE - ((TOE - CREST) * y) / H; // lereng kanan pada ketinggian y
const DRAIN_H = 1;
const n = [-5 / 13, 12 / 13], RIP = 0.7;      // normal lereng kiri (keluar) & tebal batu
const rip = (p: V2): V2 => [p[0] + n[0] * RIP, p[1] + n[1] * RIP];
const RIP_A: V2 = [-TOE, 0], RIP_B: V2 = [-4.4, 4];

const SHAPE = {
  tanah: [[-86, -10], [80, -10], [80, 0], [c0, 0], [3, -1.5], [-3, -1.5], [-c0, 0], [-18, 0], [-21, -2.5], [-80, -2.5], [-86, 0]] as V2[],
  dasar: [[-86, 0], [-86, -4], [-TOE, -4], [-TOE, 0], [-18, 0], [-21, -2.5], [-80, -2.5]] as V2[], // dasar sungai di luar blok
  kiri: [[-TOE, 0], [-c0, 0], CORE_T, [-CREST, H]] as V2[],
  kanan: [[c0, 0], [10, 0], [10, DRAIN_H], [slopeX(DRAIN_H), DRAIN_H], [CREST, H], [-CORE_T[0], H]] as V2[],
  inti: [CORE_B, [3, -1.5], [-CORE_T[0], H], CORE_T] as V2[],
  batu: [RIP_A, RIP_B, rip(RIP_B), rip(RIP_A)] as V2[],
  saluran: [[10, 0], [15.4, 0], [14.6, DRAIN_H], [10, DRAIN_H]] as V2[],
};
const SEAM: V2[] = [[-86, 0], [-80, -2.5], [-21, -2.5], [-18, 0], rip(RIP_A), rip(RIP_B), [-CREST, H], [CREST, H], [slopeX(DRAIN_H), DRAIN_H], [14.6, DRAIN_H], [15.4, 0], [80, 0]];
const SITE = { x: [-86, 80] as [number, number], z: [-90, 40] as [number, number], depth: 10 };
const FAR = -1400, NEAR = 900; // panjang tanggul di luar blok
// lubang tanah: blok penampang + alur sungai di kedua sisinya (satu poligon, titik x-z)
const HOLE: V2[] = [[-86, FAR], [-TOE, FAR], [-TOE, SITE.z[0]], [SITE.x[1], SITE.z[0]], [SITE.x[1], SITE.z[1]], [-TOE, SITE.z[1]], [-TOE, NEAR], [-86, NEAR]];
const level = (t: number) => 1.6 + 2.3 * ramp(t, T.banjir + 0.2, T.banjir + 3.6, "inOut");

// ---------- 3. kamera ----------
const SHOTS: Shot[] = [
  { at: 0, kind: "establish", target: [-12, 2, -70], dist: 200, az: 32, el: 30 },
  { at: T.jauh, kind: "path", pts: [[10, 9, 36], [8, 7.6, 2], [6, 7, -34]], look: [[-3, 3.5, -30], [-4, 3.2, -64], [-6, 3, -100]], fov: 34, blend: 1.3 },
  { at: T.belah - 0.5, kind: "push", target: [0, 0.2, 0], dist: 42, az: 14, el: 9, fov: 30, blend: 1.2 },
  { at: T.inti, kind: "macro", target: [0, 1.7, 0], dist: 15, az: -4, el: 5, fov: 24, dof: 0.45 },
  { at: T.kedap, kind: "orbit", target: [-1.5, 1.6, 0], dist: 21, az: 4, el: 7, fov: 26 },
  { at: T.batu, target: [-9.3, 2.2, 0], dist: 13, az: [-30, -20], el: 14, fov: 28, enter: "whip" },
  { at: T.banjir, kind: "vertigo", target: [-5, 1.4, 0], dist: 30, az: 16, el: 9, fov: 34 },
  { at: T.melambat, kind: "track", target: (t) => [lerp(-5, 12, ramp(t, T.melambat, T.saluran + 0.6, "inOut")), 1.0, 0], dist: 17, az: 6, el: 8, fov: 28 },
  { at: T.saluran, kind: "macro", target: [12.6, 0.6, 0], dist: 11, az: 12, el: 9, fov: 24, dof: 0.55, enter: "zoom" },
  { at: T.jadi, kind: "crane", target: [0, 2, -12], dist: 80, az: 30, el: 20, fov: 32, blend: 1.4 },
  { at: T.atur, kind: "orbit", target: [-14, 0, -50], dist: 220, az: [40, 58], el: 32, fov: 32, blend: 1.6 },
];
const RIG = makeRig(SHOTS, [{ t: OPEN + OPEN_DUR, k: 0.6 }], LENGTH);

// ---------- 4. dunia ----------
const Levee: React.FC<{ z?: [number, number]; t: number }> = ({ z, t }) => <>
  <Slice shape={SHAPE.kiri} mat="timbunan" skin="rumput" z={z} />
  <Slice shape={SHAPE.kanan} mat="timbunan" skin="rumput" z={z} />
  <Slice shape={SHAPE.inti} mat="lempung" skin="rumput" z={z} glow={z ? undefined : [T.inti, T.kedap + 1.4]} />
  <Slice shape={SHAPE.batu} mat="batu" z={z} glow={z ? undefined : [T.batu, T.batu + 1.8]} />
  <Slice shape={SHAPE.saluran} mat="kerikil" z={z} glow={z ? undefined : [T.saluran, T.saluran + 2]} />
  {z ? <Slice shape={SHAPE.dasar} mat="tanah" z={z} /> : null}
  <Water x={[-80, -4]} bed={-2.5} level={level(t)} z={z} />
</>;

const World: React.FC = () => {
  const t = useT();
  const walk = 1.3 * t;
  return <>
    <Ground polys={[HOLE]} />
    <CutSite x={SITE.x} z={SITE.z} depth={SITE.depth} open={{ mode: "turun", at: OPEN, dur: OPEN_DUR }} seam={SEAM}>
      <Slice shape={SHAPE.tanah} mat="tanah" skin="rumput" />
      <Levee t={t} />
    </CutSite>
    {/* tanggul berlanjut di luar blok yang dibelah */}
    <Levee z={[FAR, SITE.z[0]]} t={t} />
    <Levee z={[SITE.z[1], NEAR]} t={t} />
    <Person pos={[0.7, H, -72 + walk]} heading={-90} walk={t} shirt="#e9a03b" helm />
    {/* latar: seberang sungai berpohon, sisi darat berumah & berpohon, bukit di cakrawala */}
    <Trees area={[-260, -94, -800, 300]} n={140} seed={4} />
    <Trees area={[22, 260, -800, 300]} n={90} seed={9} avoid={[[SITE.x[0], SITE.x[1], SITE.z[0], SITE.z[1]]]} />
    <Houses area={[40, 240, -600, 120]} n={26} seed={12} avoid={[[SITE.x[0], SITE.x[1], SITE.z[0], SITE.z[1]]]} />
    <Hills seed={3} n={16} ring={[700, 1300]} arc={[-120, 120]} />
    {/* anotasi 3D */}
    <Measure a={[17, 0, 0.1]} b={[17, H, 0.1]} show={[OPEN + OPEN_DUR + 0.3, T.inti - 0.1]} />
    <Flow pts={[[-9, 2.6, 0.08], [-5, 2.2, 0.08], [-2.4, 1.7, 0.08], [0, 1.35, 0.08], [2.4, 1.0, 0.08], [6, 0.7, 0.08], [10.5, 0.5, 0.08], [13.4, 0.4, 0.08], [16, 0.18, 0.08]]}
      show={[T.kedap, T.jadi + 0.8]} n={16} speed={0.16} dwell={[0.25, 0.5, 3.5]} />
    {[0.8, 1.8, 2.8].map((y) => <Arrow3D key={y} from={[-18.5, y, 0.4]} dir={[1, 0, 0]} len={3.8 - y * 0.8} show={[T.banjir + 0.7, T.melambat]} />)}
    <Ping at={[12.8, 0.6, 0.12]} show={[T.saluran + 0.2, T.jadi]} size={1.6} />
  </>;
};

const Overlay: React.FC = () => <>
  <Tag at={[17, H / 2, 0.1]} text="± 5 m" show={[OPEN + OPEN_DUR + 0.5, T.inti - 0.1]} side="kiri" rise={60} />
  <Tag at={[0, 2.4, 0.06]} text="Inti lempung" show={[T.inti + 0.15, T.batu - 0.15]} />
  <Tag at={[-9.3, 2.35, 0.06]} text="Batu pelindung" show={[T.batu + 0.2, T.banjir]} side="kanan" />
  <Tag at={[12.6, 0.55, 0.06]} text="Saluran kerikil" show={[T.saluran + 0.3, T.jadi]} side="kiri" />
  <Captions chunks={S.caps(3)} keywords={["lempung", "kedap", "banjir", "saluran", "mengatur"]} />
</>;

// ---------- 5. film ----------
export const Film: React.FC = () => {
  useFonts();
  return <AbsoluteFill>
    <Stage rig={RIG} shadow={{ center: [0, 0, -15], size: 110 }} overlay={<Overlay />}>
      <World />
    </Stage>
    <Soundtrack />
    <CameraSfx rig={RIG} />
    <Sfx name="water" t={0} dur={LENGTH} gain={0.22} />
    <Sfx name="wind" t={0} dur={LENGTH} gain={0.12} />
    <Sfx name="slice" t={T.belah - 0.6} gain={0.8} />
    <Sfx name="rumble" t={OPEN} gain={0.7} />
    <Sfx name="thud" t={OPEN + OPEN_DUR - 0.05} gain={0.8} />
    <Sfx name="chime" t={T.inti} gain={0.5} />
    {[T.inti + 0.15, T.batu + 0.2, T.saluran + 0.3].map((x) => <Sfx key={x} name="tick" t={x} gain={0.6} />)}
    <Sfx name="riser" t={T.banjir - 1.5} gain={0.5} />
    <Sfx name="splash" t={T.banjir + 0.4} gain={0.6} />
    <Sfx name="pop" t={T.saluran + 0.2} gain={0.5} />
    <Sfx name="chime" t={T.atur} gain={0.4} />
  </AbsoluteFill>;
};
