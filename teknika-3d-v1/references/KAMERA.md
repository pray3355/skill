# KAMERA TEKNIKA 3D

Kamera adalah daftar `SHOTS` (src/kit/camera.ts). Pose dihitung murni dari detik t: `camAt(rig, t)`, jadi setiap
frame sama di setiap render, dan label di overlay menempel tepat ke bendanya.

## Koordinat
- 1 unit = 1 m, tanah y = 0. Struktur panjang membentang sepanjang **z**, dibelah di **z = 0**; kamera di sisi **+z**.
- `target` = titik pandang. `dist` = jarak (m). `az` = azimut: 0 = tepat di depan penampang, + = berputar ke sisi +x.
  `el` = derajat di atas horizontal. `fov` = sudut pandang vertikal (kecil = tele/makro, besar = lebar).
- Setiap nilai boleh tunggal atau `[awal, akhir]`. Nilai tunggal pada shot berjenis akan dibentangkan oleh jenisnya.

## Jenis shot (`kind`)
| Jenis | Rasa gerak (bawaan bila nilai tunggal) | Pakai untuk |
|---|---|---|
| `establish` | jauh & tinggi, turun pelan + bergeser 14° | hook, tempat baru |
| `orbit` | berputar ±24° mengelilingi target | memperlihatkan bentuk, jeda berpikir |
| `push` | maju dari 1,45× jarak | "coba kita lihat", menuju belahan |
| `pull` | mundur ke 1,7× jarak + naik sedikit | membuka konteks, akibat |
| `crane` | elevasi naik 28° | penutup, "jadi…" |
| `low` | dari dekat tanah, lensa lebar | skala raksasa, kendaraan lewat |
| `top` | dari atas (76-84°) sambil berputar | denah, tata letak |
| `macro` | fov 22, ruang tajam (dof 0,8), getar genggam | satu lapisan / detail |
| `vertigo` | dolly-zoom: jarak 2,4× → 1×, fov mengimbangi | bahaya, kejutan, "saat banjir datang" |
| `track` | target berupa fungsi `(t) => [x,y,z]`, mengikuti | aliran, kendaraan, beban yang berjalan |
| `path` | lintasan `pts` (Catmull-Rom) + `look` tetap/lintasan | terbang menyusuri struktur, menembus terowongan |
| `bebas` | apa adanya | kendali penuh |

Pilihan lain per shot: `roll` (miring dramatis, mis. `[0, -4]`), `dof` (0..1 blur latar), `shake` (0 = tripod,
0,12 bawaan, 0,2 genggam), `ease` (`cine` bawaan, `inOut`, `smoother`, `expo`, `out`…).

## Perpindahan (`enter`)
| Masuk | Kesan | Lama bawaan |
|---|---|---|
| `glide` (bawaan) | meluncur melengkung: berputar di sekitar titik pandang, sedikit naik di tengah, kecepatan menyambung tanpa berhenti | 1,1 s (`blend`) |
| `whip` | sabetan cepat + blur arah horizontal + suara whip | 0,38 s |
| `zoom` | masuk lewat zoom: menyempit, ganti, melebar + blur | 0,5 s |
| `cut` | potong keras | 0 |

Transisi dimulai TEPAT di jangkar shot (kata pemicunya) dan shot sebelumnya terus bergerak sampai transisi selesai,
jadi tidak ada momen berhenti-lalu-jalan. `arc` mengatur lengkungan glide (derajat naik di tengah).

## Guncangan
`makeRig(SHOTS, HITS, LENGTH)`: `HITS = [{ t: T.mendarat, k: 0.6 }]` → guncangan cepat yang meluruh (blok jatuh,
air menghantam, beban berat diletakkan). k 0,3 halus … 1 keras.

## Aturan menyutradarai
1. **Satu shot per ketukan naskah** (kalimat atau anak kalimat yang membawa gambar baru). Shot 1,5-4 s.
2. **Kamera tidak pernah diam.** Setiap shot punya gerak; tripod (`shake: 0`) hanya untuk detail yang harus tajam.
3. **Variasi**: minimal 5 jenis berbeda per 30 detik; jangan dua jenis sama berurutan; glide paling sering, whip/zoom
   untuk 2-3 momen tegas, cut hanya di jeda VO.
4. **Satu tanda tangan per film**: vertigo saat bahaya, terbang menembus struktur, makro yang menarik mundur sampai
   seluruh kota, atau orbit 180° mengelilingi penampang. Catat di ledger supaya film berikutnya berbeda.
5. **Belahan selalu terlihat**: saat blok terbuka, kamera di depan penampang (az 8-20°, el 6-12°), cukup jauh supaya
   seluruh tinggi penampang masuk; bergerak pelan (push) supaya tetap hidup.
6. **Bingkai potret sempit**: lebar terlihat ≈ 0,3 × jarak pada fov 30. Dua benda yang harus satu frame harus sejajar
   dalam kedalaman. Lapisan tipis butuh fov kecil dan jarak dekat (lapisan tertipis ≥ 50 px tinggi di layar).
7. **Jangan menembus geometri**: cek posisi kamera di tengah glide (stills di tengah transisi). Naikkan `arc` atau
   `el` bila kamera melewati tanah, pohon, atau blok.
8. **Label butuh kamera tenang**: selama Tag tampil, pakai gerak lambat (orbit/macro), bukan whip.

## Resep
```ts
// hook dari udara
{ at: 0, kind: "establish", target: [0, 2, -60], dist: 200, az: 30, el: 30 },
// terbang menyusuri puncak
{ at: T.dekat, kind: "path", pts: [[10, 9, 36], [8, 7.6, 0], [6, 7, -34]], look: [[-3, 3.5, -30], [-4, 3, -100]], fov: 34, blend: 1.3 },
// menuju belahan
{ at: T.belah - 0.5, kind: "push", target: [0, 0, 0], dist: 42, az: 14, el: 9 },
// satu lapisan
{ at: T.lapis1, kind: "macro", target: [0, -0.4, 0], dist: 9, az: -4, el: 4, dof: 0.5 },
// sabetan ke bagian lain
{ at: T.lapis2, target: [-9, 2, 0], dist: 13, az: [-30, -20], el: 14, enter: "whip" },
// bahaya: dolly-zoom
{ at: T.bahaya, kind: "vertigo", target: [-5, 1.4, 0], dist: 30, az: 16, el: 9, fov: 34 },
// mengikuti aliran
{ at: T.aliran, kind: "track", target: (t) => [lerp(-5, 12, ramp(t, T.aliran, T.ujung)), 1, 0], dist: 17, az: 6, el: 8 },
// detail lewat zoom
{ at: T.detail, kind: "macro", target: [12.6, 0.6, 0], dist: 11, az: 12, el: 9, enter: "zoom" },
// penutup naik
{ at: T.jadi, kind: "crane", target: [0, 2, -12], dist: 80, az: 30, el: 20, blend: 1.4 },
```

## Bingkai 16:9
`fov` adalah sudut VERTIKAL: di 16:9 gambar jauh lebih lebar. Sutradarai ulang: jarak lebih dekat atau fov lebih
kecil, penampang di tengah-kanan, label ke kiri. Jangan memotong/menambal render potret.
