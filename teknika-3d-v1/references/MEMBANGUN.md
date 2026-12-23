# MEMBANGUN FILM (src/film/Film.tsx)

Semua dari `import { ... } from "../kit"`. Contoh lengkap: Film.tsx bawaan (tanggul). Tulis ulang per topik.

## Kerangka file
```tsx
export const NASKAH = `...persis naskah yang dibacakan...`;
const S = makeClock(NASKAH);                       // words.json bila ada VO, kalau tidak: waktu rencana
const T = { belah: S.at("kita belah"), lapis1: S.at("paling atas"), ... };  // frasa persis dari naskah
export const LENGTH = P.voice && P.duration ? P.duration : S.end + 2.2;
// konstanta ukuran (m) + poligon penampang
const SHOTS: Shot[] = [ ... ];                     // KAMERA.md
const RIG = makeRig(SHOTS, [{ t: T.mendarat, k: 0.6 }], LENGTH);
const World = () => { const t = useT(); return <> ...dunia 3D... </>; };
const Overlay = () => <> <Tag .../> <Num .../> <Captions chunks={S.caps(3)} keywords={[...]} /> </>;
export const Film = () => { useFonts(); return <AbsoluteFill>
  <Stage rig={RIG} shadow={{ center: [0, 0, -15], size: 110 }} overlay={<Overlay />}><World /></Stage>
  <Soundtrack /> <CameraSfx rig={RIG} /> <Sfx name="slice" t={T.belah - 0.6} /> ...
</AbsoluteFill>; };
```
Jam naskah: `S.at(frasa, { n, after, offset })` = detik mulai; `S.endOf(frasa)` = detik selesai; `S.caps(3)` = potongan
caption. Frasa yang tidak ada di naskah membuat error yang jelas — tulis persis.

## Penampang: poligon x-y, diekstrusi sepanjang z
Struktur panjang membentang sepanjang z; penampangnya adalah poligon di bidang x-y (m), y = 0 permukaan tanah.
```tsx
<Ground polys={[HOLE]} />                                     // tanah berumput, berlubang di tempat blok (titik x-z)
<CutSite x={[-80, 80]} z={[-90, 40]} depth={10}
  open={{ mode: "turun", at: T.belah + 0.15, dur: 1.6 }} seam={GARIS_ATAS}>
  <Slice shape={TANAH} mat="tanah" skin="rumput" />
  <Slice shape={INTI} mat="lempung" skin="rumput" glow={[T.inti, T.kedap]} />
  <Water x={[-80, -4]} bed={-2.5} level={level(t)} />
</CutSite>
<Slice shape={INTI} mat="lempung" skin="rumput" z={[-1400, -90]} />   // lanjutan di luar blok (tidak terbelah)
```
- `CutSite` merender isinya dua kali: blok jauh (z0..0, tetap) dan blok dekat (0..z1) yang dibuka:
  `turun` (tenggelam, menyisakan galian berdinding tanah), `geser` (meluncur ke samping, `dir` ±1),
  `angkat` (terangkat keluar bingkai), `xray` (blok dekat jadi tembus pandang bergaris aksen; tidak ada galian).
  Garis `seam` (poligon permukaan atas di z = 0) menyala & tumbuh 0,7 s sebelum `at`; penampang berkilat sekali.
- `Slice`: `shape` (+ `holes` untuk lubang: pipa, terowongan, rongga), `mat` = isi (muka belahan), `skin` = permukaan
  luar, `glow=[a,b]` = pendar aksen, `z` bila di luar CutSite.
- **Jangan ada dua potongan yang menumpuk** (muka belahan akan berkedip). Bagi poligon supaya saling bersebelahan:
  potong lekukan (notch) di poligon tanah untuk inti/pondasi, atau pakai `holes`. `xAtY(p, q, y)` membantu mencari
  titik di garis miring.
- Tanah di luar blok: lubang `Ground` harus satu poligon bila beberapa daerah bersentuhan (blok + alur sungai).
  Dasar sungai/galian di luar blok dibuat dengan `Slice` juga, supaya tidak ada celah di bawah air.

### Contoh poligon
```ts
// perkerasan jalan (setengah lebar 7 m): aspal 5 cm + 7 cm, pondasi atas 20 cm, bawah 30 cm, tanah dasar
const lap = (y0: number, y1: number, w = 7): V2[] => [[-w, y0], [w, y0], [w, y1], [-w, y1]];
const ASPAL = lap(-0.12, 0), BASE = lap(-0.32, -0.12, 7.3), SUBBASE = lap(-0.62, -0.32, 7.6);
// terowongan: ring beton 30 cm (lubang = ruang dalam)
const ring = (r: number, n = 48): V2[] => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 6.283) * r, -12 + Math.sin((i / n) * 6.283) * r]);
<Slice shape={ring(5.3)} holes={[ring(5.0)]} mat="beton" />          // tanah di sekitarnya: holes={[ring(5.3)]}
// pondasi tiang: tapak + tiang (tiap tiang potongan sendiri di bawah tapak)
// dinding penahan tanah, tanggul, saluran trapesium: poligon 4-6 titik
```

## Bahan (`mat` / `skin`)
`tanah`, `lempung`, `pasir`, `kerikil`, `batu`, `beton`, `aspal`, `timbunan`, `rumput`, `bata`, `kayu`, `baja`, `cat`,
`kaca`. Tekstur dibuat kode, berukuran meter, menyambung antar potongan. `material(nama, warna?)` untuk mesh sendiri.
Air: `<Water x bed level z? opacity? />` (level boleh fungsi waktu → banjir naik).

## Latar & pembanding skala
- `<Trees area={[x0,x1,z0,z1]} n seed avoid={[rect]} kind="bulat"|"kelapa" />`, `<Houses area n seed avoid />`,
  `<Hills ring={[700,1300]} arc={[-120,120]} />`. Semua instanced & berbiji (sama tiap render). Ganti `seed` per film.
- `<Truck pos heading roll />`, `<Car pos heading color roll />`, `<Person pos heading walk helm />`. `heading` derajat:
  0 = menghadap +x, -90 = menghadap +z (ke kamera), 90 = menghadap -z. `roll` = jarak tempuh (roda berputar).
- Benda baru: mesh primitif (`boxGeometry`, `cylinderGeometry`, `RoundedBoxGeometry`) dengan `material(...)`.
  Gerak selalu dari `t` (useT), tidak pernah `useFrame`.

## Anotasi 3D (menyala lewat bloom, ikut perspektif)
- `<Flow pts show n speed color dwell={[u0,u1,k]} />` aliran chevron; `dwell` = bagian lintasan dilalui k× lebih lambat.
- `<Arrow3D from dir len show color width />` panah gaya yang tumbuh & berdenyut.
- `<Measure a b show tick normal />` garis ukur dengan ujung tegak (angkanya pakai `Tag`).
- `<Ping at show size axis />` cincin memancar (pengganti tulisan "di sini").
- `<Glint a b at dur />` kilau menyapu sepanjang tepi/sambungan.
- Letakkan anotasi penampang di z = 0,05-0,12 (sedikit di depan muka belahan).

## Teks (overlay)
- `<Tag at={[x,y,z]} text="Inti lempung" show={[a,b]} side="auto|kiri|kanan" rise={120} />`
- `<Num value={10000} unit="kali" show={[a,b]} at? pos={[0.5,0.3]} note="sumber singkat" />`
- `<Captions chunks={S.caps(3)} keywords={[...]} hide={[[a,b]]} />`

## Suara
`<Soundtrack />` (VO + musik), `<CameraSfx rig={RIG} />` (whoosh/whip/zoom otomatis), `<Sfx name t gain dur />`:
`slice` (garis belah), `rumble` (blok bergerak), `thud` (mendarat), `lift`, `slide`, `tick` (label), `pop`, `chime`
(sorotan), `count` (angka menghitung), `riser`, `boom`, `crack`, `clank`, `splash`; suasana berulang dengan `dur`:
`water`, `wind`, `traffic`, `hum`.

## Kinerja (GPU)
- Bayangan matahari: `shadow.size` secukupnya (110-150 m), pusatkan di tempat yang paling sering dilihat.
- Potongan panjang di luar blok cukup satu `Slice` panjang; jangan ratusan mesh kecil (pakai instancing).
- `dof` hanya di shot makro; ruang tajam merender adegan dua kali.
- `project.json › post: false` mematikan bloom & ruang tajam bila render bermasalah di komputer user.
