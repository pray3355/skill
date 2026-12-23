# QA TEKNIKA 3D

## 1. Stills (setiap kali Film.tsx berubah besar)
`npm run stills -- <detik> <detik> ...` → `out/qc/t_*.jpg` + `out/qc/sheet.jpg` (skala 0,5). LIHAT dengan Read.
Ambil di: hook, tiap jangkar T (+0,4 s), tengah setiap transisi glide/whip/zoom, tengah blok terbuka, tepat setelah
blok mendarat, tiap label, akhir.

Periksa:
- [ ] Penampang terlihat utuh & terang (matahari di sisi kamera); tidak ada bintik/berkedip di bidang z = 0.
- [ ] Lapisan tertipis cukup besar untuk dibaca di HP (≥ 50 px tinggi di layar penuh).
- [ ] Tidak ada judul, kartu, atau kotak teks. Maks 2 label bersamaan; label tidak menabrak caption (caption mulai ±76 %
      tinggi layar) dan tidak keluar layar.
- [ ] Titik label tepat di bagian yang dimaksud (cek di frame awal & akhir label, karena kamera bergerak).
- [ ] Di tengah transisi kamera tidak menembus tanah, pohon, rumah, atau blok.
- [ ] Galian setelah blok turun tampak sebagai tanah (bukan kosong/langit); lubang `Ground` tidak bocor.
- [ ] Air: tidak ada celah di bawah air; muka belahan air tidak berkedip dengan tanah.
- [ ] Setiap shot bergerak; tidak ada dua shot berurutan dengan jenis sama.
- [ ] Warna: hanya aksen & gaya suasana yang dipilih.

## 2. Pratinjau
`npm run render -- --draft` (skala 0,5, tanpa gerbang) → `out/draft-<slug>-vN.mp4`.
`python tools/qc.py video out/draft-….mp4 --every 1.5` → lembar kontak per 1,5 s; lihat. Cari loncatan (benda muncul
tiba-tiba, kamera menyentak), kedipan, dan teks terlambat dari ucapannya.

## 3. Sinkron
Jangkar T jatuh di kata yang benar (`python tools/words.py`). Gerak besar (belah, whip) dimulai 0,1-0,3 s sebelum kata
kuncinya; label muncul 0,1-0,3 s setelah kata disebut.

## 4. Final
`npm run render` (gerbang: `needsStoryboard` & `needsSound` = false). Lalu:
- `python tools/qc.py video out/<slug>-vN.mp4` → durasi = komposisi, 1080×1920 (atau 1920×1080), loudness ± −14 LUFS,
  true peak ≤ −1,5, tidak ada celah sunyi yang tidak direncanakan.
- Lihat 4-6 frame dari MP4 final (bukan dari stills).
- Kamu tidak bisa mendengar: katakan ke user bahwa campuran suara diperiksa dengan angka, dan undang koreksi telinga.

## 5. Masalah umum
| Gejala | Perbaikan |
|---|---|
| Frame hitam/kosong saat render | `project.json › post: false`; atau `TEKNIKA_GL=swangle` bila tidak ada GPU |
| Render sangat lambat | kurangi `shadow.size`, matikan `dof`, `--concurrency 1`, atau `grain: false` |
| Bayangan bergerigi | perkecil `shadow.size` atau pusatkan `shadow.center` di area yang dilihat |
| Bidang belahan berkedip | dua potongan menumpuk: bagi poligonnya (MEMBANGUN.md) |
| Label melompat | titik label di belakang kamera/terpotong: pilih titik lain atau tampilkan di shot lain |
| "frasa tidak ada" | tulis frasa persis seperti di naskah (tanda baca diabaikan, huruf besar diabaikan) |
