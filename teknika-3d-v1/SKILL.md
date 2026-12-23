---
name: teknika-3d-v1
description: "TEKNIKA 3D: video PENJELASAN TEKNIK 3D 9:16 (16:9 bila diminta) dengan Remotion + three.js. Bangunan/infrastruktur ditampilkan pada skala nyata lalu DIBELAH (blok turun, bergeser, terangkat, atau tembus pandang) sehingga lapisan dan bagian dalamnya terlihat; aliran, beban, dan ukuran jadi anotasi 3D menyala. KAMERA SINEMATIK terus bergerak (orbit, push, crane, dolly-zoom, makro, glide, whip, guncangan), TANPA judul di atas, teks minimal, palet toska/siang/malam/kabut. MP4 1080x1920 30/60 fps, -14 LUFS, musik orisinal + SFX. Lampirkan VO + naskah lalu panggil /teknika-3d-v1, atau beri topik dan Claude menulis naskahnya. Gunakan untuk video edukasi teknik/sipil/mesin 3D: 'kenapa jalan tol tidak ambles', 'cara kerja tanggul', isi dalam bendungan/terowongan/jembatan/rel/pondasi/menara, cutaway 3D, explainer infrastruktur, atau saat user menyebut teknika 3d. Komunikasi Bahasa Indonesia."
---

# TEKNIKA 3D

Video penjelasan teknik dalam 3D: **sesuatu yang besar dan dibangun, dijelaskan di tempatnya, lalu dibelah**.
Penonton melihat tempatnya dari udara, kamera turun dan mendekat, bloknya terbelah di depan mata, lapisan dan bagian
dalamnya disorot satu per satu, gaya dan aliran digambar menyala di penampang, lalu kamera naik lagi untuk penutup.

Bedanya dengan gaya penampang yang lain (identitas skill ini, jangan dilonggarkan):
- **Kamera tidak pernah diam.** Satu shot per ketukan naskah, jenis gerak berganti-ganti, perpindahan meluncur
  melengkung (bukan garis lurus), whip/zoom di momen tegas, getar genggam halus, guncangan saat benda berat mendarat.
  Lihat [references/KAMERA.md](references/KAMERA.md).
- **Tanpa judul/header di atas layar. Tanpa kartu, kotak, atau panel.** Teks hanya: caption ucapan maks 3 kata,
  label 1-2 kata yang menempel ke bendanya, dan paling banyak 2-3 angka besar per film. Selebihnya gambar yang bicara:
  sorotan pendar, garis belahan menyala, aliran, panah, garis ukur, cincin ping. Lihat [references/GAYA.md](references/GAYA.md).
- **Palet suasana sendiri** (`toska` default: langit toska ke persik, anotasi mint, gaya koral; `siang`, `malam`,
  `kabut`). Hanya dua warna anotasi: aksen dan gaya.

Kode skill ini orisinal. Komunikasi dengan user **Bahasa Indonesia**, ramah, tanpa istilah teknis pemrograman.
`SKILL_DIR` = folder file ini. Engine di `SKILL_DIR/engine/` (Remotion + React Three Fiber). **Engine (src/kit) tidak
diubah per film**: isi film ditulis di `src/film/Film.tsx` proyek. Perbaikan kit hanya bila user meminta pengembangan skill.

## 0. Input & keputusan awal
- **VO + naskah dilampirkan** (mp3/wav/m4a + teks) → brief lengkap. Jangan bertanya lagi; kerjakan sampai MP4 final,
  lalu tawarkan revisi. VO tanpa naskah juga cukup: transkrip dari `align.py` dijadikan naskah.
- **Hanya topik / ide** → tulis naskah dengan [references/NASKAH.md](references/NASKAH.md), tunjukkan, lalu satu
  pertanyaan suara: rekam sendiri (HP ±20 cm, ruangan sepi, sekali ambil) atau teks siap tempel untuk ElevenLabs.
  Tunggu naskah disetujui sebelum produksi. Boleh membuat **cek tampilan** dulu tanpa VO (waktu rencana, lihat §4).
- Default: 9:16 1080×1920, 30 fps (60 fps bila diminta), suasana `toska`, durasi mengikuti VO (25-90 s).
  16:9 hanya bila user memintanya (`--landscape`), dan shotnya disutradarai ulang untuk bingkai lebar.
- Bukan untuk skill ini: grafik/data murni, tipografi kinetik saja, cerita dengan tokoh yang berakting, benda kecil di
  meja yang dibongkar per part. Katakan dengan ramah, sarankan skill lain milik user yang lebih cocok.

## 1. Alat (sekali per komputer)
Butuh Node 20+, FFmpeg, Python 3 (numpy, scipy, pillow, faster-whisper), dan sebaiknya GPU.
`node SKILL_DIR/scripts/cek-alat.mjs` memeriksa semuanya dan mencetak yang kurang. Jangan memasang software sistem
tanpa izin user. Tanpa GPU: set `TEKNIKA_GL=swangle` (render jauh lebih lambat, katakan sekali ke user).

## 2. Proyek
```sh
node "SKILL_DIR/scripts/new-project.mjs" "<folder-kerja>/<nama-film>" [--fps 60] [--look siang] [--landscape]
```
Menyalin engine, menyetel ukuran & suasana, `npm install` (± 400 MB pertama kali), lalu mensintesis SFX.
`src/film/Film.tsx` berisi contoh lengkap (tanggul sungai) — **tulis ulang untuk topik user**, jangan memakai cerita,
ukuran, atau shot contoh itu. Pilih suasana yang berbeda dari video sebelumnya (lihat `teknika-ledger.md` di folder kerja).

## 3. Suara → waktu kata (bila ada VO)
```sh
cd <proyek>
python tools/vo.py <file VO>                         # public/audio/voice.wav, durasi -> project.json (jeda panjang dirapikan)
python tools/align.py --script <naskah.txt>          # src/words.json: kata persis naskah, waktu dari rekaman (offline)
python tools/words.py                                # TABEL WAKTU KATA untuk menyusun jangkar T
```
Tag ekspresi `[...]` dan baris judul dibuang otomatis. Kecocokan < 80 %: cek apakah naskah = yang dibacakan.

## 4. Sutradarai (TREATMENT.md, lalu Film.tsx)
1. **Lembar fakta** di `TREATMENT.md`: setiap angka yang akan tampil punya sumber; ukuran "contoh" ditandai. Tidak ada
   gaya, aliran, atau kegagalan yang tidak diucapkan naskah. Lihat GAYA.md › Fakta.
2. **Treatment setengah halaman**: kalimat naskah → apa yang terlihat → shot (jenis + alasan) → apa yang dibelah/disorot
   → SFX. Satu tanda tangan per film (momen paling berkesan: belahan, vertigo saat bahaya, terbang menembus, dll.).
3. **Film.tsx** mengikuti [references/MEMBANGUN.md](references/MEMBANGUN.md):
   `NASKAH` → `S = makeClock(NASKAH)` → `T = { belah: S.at("kita belah"), ... }` (**tidak ada detik ketikan**: semua dari
   frasa, jadi rekam ulang menggeser seluruh film) → konstanta ukuran + poligon penampang → `SHOTS` → dunia 3D →
   overlay (Tag, Num, Captions) → suara (`CameraSfx` + `Sfx` di jangkar T).
   Tanpa VO, `makeClock` memakai waktu rencana (± 2,6 kata/detik) untuk cek tampilan awal.
4. **Naskah yang menentukan, bukan kit.** Struktur yang belum ada (bendungan, terowongan, pondasi tiang, menara, pipa)
   dibangun baru dari poligon penampang + primitif. Jangan membelokkan naskah ke contoh tanggul.

## 5. Periksa sendiri sebelum render penuh
Ikuti [references/QA.md](references/QA.md): `npm run stills -- <detik...>` di setiap ketukan & tengah transisi, LIHAT
`out/qc/sheet.jpg` dengan Read, perbaiki, ulangi. Lalu pratinjau `npm run render -- --draft` dan cek lembar kontaknya.
Satu putaran perbaikan menyeluruh sebelum final.

## 6. Suara
Ikuti [references/SUARA.md](references/SUARA.md): `src/audio-plan.json` dari jangkar T → `python tools/score.py`
(musik orisinal, otomatis meredam di bawah VO). SFX sudah dipasang di Film.tsx. Lalu set `needsStoryboard` dan
`needsSound` di `src/project.json` ke `false` (gerbang render final).

## 7. Final & serahkan
`npm run render` → `out/<slug>-vN.mp4` (bertahap, bisa dilanjutkan; −14 LUFS). Verifikasi `python tools/qc.py video
<mp4>` (durasi, resolusi, loudness, celah sunyi) dan lihat frame dari MP4. Catat film di `teknika-ledger.md` folder
kerja (topik, suasana, cara belah, tanda tangan kamera). Laporkan ke user dalam 3-5 kalimat biasa: lokasi file, durasi,
apa yang sudah dicek; tawarkan revisi ("kameranya lebih pelan", "warnanya malam", "belahnya geser ke samping").

## Revisi
Ubah hanya yang diminta, cek stills bagian itu, render ulang potongan terkait (`npm run render -- --redo A-B`).
Revisi visual tidak pernah mengubah VO user.

## Batas
- Bentuk dari poligon penampang + primitif. Lengkung rumit dirakit dari banyak potongan. Ini visualisasi edukatif,
  bukan gambar kerja teknik; ukuran contoh selalu ditandai.
- Tidak membuat ulang video, karakter, logo, atau merek orang lain; struktur bernama ditampilkan generik.
