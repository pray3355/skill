---
name: desa-3d-story-short
description: Buat film cerita pendek vertikal 55-70 detik berlatar desa dengan karakter dan dunia 3D prosedural three.js, contoh scene 10 detik, render GPU lokal, desain suara, color grading, analisa kekurangan bernomor, dan putaran revisi Lanjut render/Perbaiki lagi. Gunakan untuk cerita desa, misteri desa, dongeng desa, atau short 3D prosedural sejenis.
---

# Desa 3D Story Short

Buat short cerita vertikal yang seluruh karakter, lingkungan, properti, tekstur, dan gerakannya dibangun prosedural dari kode three.js. Target bawaan adalah video 1080×1920, 24 fps, sekitar 55–70 detik.

Skill ini menggabungkan pelajaran dari `cartoon-3d-short`, `direct-procedural-short-films`, skill three.js terpilih, `sound-design-film`, dan `color-grading-finishing`, tetapi instruksi di sini ditulis sebagai alur kerja mandiri untuk proyek desa.

## Prinsip utama

1. **Cerita dulu, render kemudian.** Kunci aturan dunia, konflik, twist, dan benda penutup sebelum membangun shot.
2. **Karakter dulu.** Tampilkan dan perbaiki karakter/wajah sebelum memoles seluruh film.
3. **Contoh 10 detik dulu.** Jangan langsung render penuh bila gaya karakter belum disetujui.
4. **Gerakan harus terbaca.** Idle, langkah, gestur, arah pandang, dan kontak dengan properti harus jelas pada layar ponsel.
5. **Tidak menembus benda.** Pintu dibuka sebelum karakter keluar; tangan, kaki, gaun, dan properti tidak menembus dinding, lantai, meja, atau daun pintu.
6. **Jujur soal batas gaya.** Karakter prosedural dari kode bukan model realistis dan bukan model ber-rig penuh. Sampaikan batas itu sejak awal.
7. **Analisa setiap render penting.** Sampaikan kekurangan dengan nomor, lalu beri pilihan **“Lanjut render”** atau **“Perbaiki lagi”**.
8. **Jaga perangkat.** Render frame memakai GPU bila tersedia. Jaga suhu CPU maksimal **96 °C**; jeda sebelum melewatinya.

## Aturan proyek bawaan

Terapkan aturan berikut kecuali pengguna mengubahnya secara eksplisit:

1. Selesai render contoh 10 detik, analisa videonya.
2. Sampaikan kekurangannya dengan nomor di tiap bagian.
3. Beri tombol pilihan **“Lanjut render”** / **“Perbaiki lagi”**.
4. Jaga suhu CPU maksimal **96 °C** saat render; jeda render sebelum melewatinya.
5. Perbaiki karakter terlebih dahulu, terutama wajah, sebelum memperbaiki semua bagian lain.
6. Tampilkan contoh karakter/scene langsung di chat agar pengguna dapat menilai.
7. Bila adegan mengetuk pintu, gunakan tangan yang kosong; lentera atau benda lain tetap di tangan satunya.
8. Bila karakter keluar rumah, pintu harus terbuka lebih dulu dan karakter melangkah melalui celah pintu.

Perintah sekali jalan tidak otomatis menjadi aturan tetap. Aturan tetap hanya berubah bila pengguna menyatakannya sebagai aturan atau menghapusnya secara eksplisit.

## Alur kerja

### 1. Padatkan naskah

- Pertahankan satu aturan dunia yang mudah diingat, satu pelanggaran, satu petunjuk, satu twist, dan satu benda emosional penutup.
- Targetkan sekitar 130–160 kata untuk 65 detik, menyesuaikan kecepatan suara dan jeda dramatis.
- Susun sekitar 8 shot. Setiap shot hanya membawa satu informasi visual utama.
- Tandai dialog yang benar-benar perlu diucapkan; sisanya dapat dibawa narator atau gambar.
- Jangan mempercepat suara secara berlebihan hanya agar durasi pas. Lebih baik memadatkan kalimat.

Gunakan [templates/brief.md](templates/brief.md) dan [templates/shot-list.md](templates/shot-list.md).

### 2. Kunci gaya visual

Tentukan sebelum membangun aset:

- palet malam/pagi;
- tingkat kabut;
- bentuk rumah dan atap;
- vegetasi khas desa;
- sumber cahaya utama;
- motif visual berulang, misalnya lentera, pita, jendela menyala, atau sumur;
- batas gaya: kartun prosedural, bukan realistis.

Untuk format vertikal, komposisikan subjek pada sepertiga tengah. Hindari langit dan tanah kosong berlebihan. Rumah, karakter, dan benda cerita harus tetap terbaca dalam thumbnail kecil.

### 3. Bangun karakter prosedural

Buat fungsi pembangun karakter yang dapat dipakai ulang, dengan parameter:

- tinggi dan proporsi badan;
- bentuk kepala, rahang, hidung, mata, alis, telinga, dan rambut;
- pakaian, kerah, kancing, jahitan, sash, rok, atau rompi;
- lengan atas, lengan bawah, pergelangan, telapak, dan jari;
- paha, betis, sepatu, dan titik kontak kaki;
- ekspresi dan viseme mulut;
- aksesori khas seperti peci, kacamata, pita, atau lentera.

Periksa karakter dalam ukuran besar dari depan, tiga per empat, dan samping. Wajah tidak cukup dinilai dari shot lebar.

Gerakan minimum:

- napas/idle halus;
- kedip;
- gerak kepala dan arah pandang;
- ayunan lengan saat berjalan;
- langkah bergantian dengan kaki menempel tanah;
- gestur khas per shot;
- rahang/mulut bergerak mengikuti frasa dialog;
- pakaian atau rambut bergerak secukupnya tanpa terlihat seperti benda keras.

Lip-sync prosedural adalah viseme perkiraan per suku kata/frasa, bukan bentuk mulut per fonem persis. Nyatakan batas ini dalam analisa.

Baca [references/character-and-scene.md](references/character-and-scene.md).

### 4. Bangun desa dan set

Bangun set dari primitif three.js dan tekstur canvas prosedural:

- rumah panggung/rumah desa, atap, dinding kayu, jendela, tirai, teras, tangga, dan pintu berengsel di tepi;
- jalan tanah, pagar, sumur, jemuran, bambu, palem, pohon, semak, dan rumput;
- interior sederhana dengan meja, kotak, foto, surat, dan properti cerita;
- kabut berlapis, cahaya jendela, lentera, dan bayangan lembut;
- variasi warna dan rotasi agar benda berulang tidak terlihat disalin persis.

Gunakan benih acak tetap agar render dapat diulang dan frame yang sama menghasilkan gambar yang sama.

### 5. Buat contoh scene 10 detik

Pilih scene yang menguji hal tersulit, bukan scene termudah. Untuk cerita misteri desa, contoh yang baik biasanya memuat:

- karakter utama dekat kamera;
- wajah terbaca;
- satu gestur penting;
- satu karakter pendukung;
- cahaya khas;
- dialog dan efek suara sinkron;
- latar desa yang mewakili film penuh.

Render contoh pada resolusi final 1080×1920 dan frame rate final. Buat lembar stills dari video hasil render, bukan hanya dari pratinjau.

Analisa contoh dengan nomor. Periksa minimal:

1. wajah dan proporsi karakter;
2. tangan, jari, kaki, dan kontak tanah;
3. gerakan kaku atau melayang;
4. benda menembus benda lain;
5. lip-sync;
6. komposisi vertikal;
7. cahaya dan keterbacaan latar;
8. sinkron suara;
9. ukuran file;
10. suhu dan waktu render.

Setelah analisa, beri pilihan **“Lanjut render”** / **“Perbaiki lagi”**. Jangan render penuh sebelum pengguna memilih lanjut, kecuali ia sudah memerintahkan render penuh secara eksplisit.

### 6. Susun film penuh

- Gunakan fungsi waktu deterministik: keadaan scene pada waktu `t` harus dapat dihitung langsung tanpa bergantung pada frame sebelumnya.
- Setiap shot mempunyai waktu mulai, waktu selesai, posisi kamera, target kamera, aksi karakter, dialog, musik, dan efek suara.
- Beri transisi potong yang bersih atau dip gelap halus. Jangan membuat perpindahan lokasi terasa seperti karakter berpindah tanpa sebab bila cerita membutuhkan perjalanan.
- Tampilkan lokasi penting secara utuh sekurang-kurangnya sekali sebelum close-up detailnya.
- Surat, foto, dan benda kecil harus bersandar atau diletakkan secara fisik masuk akal, tidak melayang tegak tanpa penyangga.

### 7. Suara

- Rekam atau hasilkan dialog per baris, lalu tempatkan pada timeline yang sama dengan shot.
- Beri contoh suara per karakter bila pilihan suara belum dikunci.
- Musik mengikuti struktur: pembuka pelan misterius, tengah percakapan dengan jeda, klimaks lebih tegang, penutup lembut.
- Efek suara harus sinkron dengan aksi yang terlihat: ketukan saat kepalan menyentuh pintu, derit saat pintu bergerak, langkah saat kaki menyentuh lantai.
- Suara dari balik jendela/pintu dapat diberi gema halus, tetapi dialog tetap harus jelas.
- Periksa loudness, clipping, dan keseimbangan dialog terhadap musik.

Baca [references/render-audio-qa.md](references/render-audio-qa.md).

### 8. Render GPU lokal

Metode yang terbukti pada proyek ini:

1. Scene three.js menyediakan fungsi capture berdasarkan waktu.
2. Chrome headless membuka scene lokal.
3. Renderer dikompilasi lebih dulu dengan `renderer.compileAsync(scene, camera)` bila tersedia.
4. Lakukan beberapa frame pemanasan/warmup.
5. Panggil `gl.finish()` sebelum membaca canvas.
6. Validasi setiap frame tidak hitam, misalnya dengan rata-rata luminansi minimum.
7. Simpan frame sebagai gambar berurutan.
8. Encode video, lalu gabungkan audio.
9. Verifikasi hasil akhir dengan ffprobe dan lembar stills dari file final.

Di Windows dengan GPU NVIDIA, jalur yang dipakai adalah ANGLE Vulkan untuk WebGL dan NVENC untuk encode. Jangan menyimpulkan GPU tidak bisa dipakai hanya karena frame pertama hitam; frame hitam dapat berasal dari race antara render, kompilasi shader async, dan capture canvas.

Pantau suhu CPU. Bila mendekati 96 °C, jeda pada batas frame yang aman, biarkan turun, lalu lanjutkan dari frame berikutnya. Catat suhu sebelum, tertinggi yang terpantau, dan sesudah render. Bila pembacaan saat render tidak tersedia, katakan terus terang dan jangan mengarang angka tertinggi.

### 9. Color grading dan finishing

- Pisahkan grade malam, pagi berkabut, dan interior.
- Jaga wajah tetap terbaca; jangan biarkan lentera membuat dinding teras terlalu oranye atau highlight pecah.
- Kabut menambah kedalaman, tetapi jangan menghapus bentuk rumah dan karakter.
- Gunakan vignette dan grain sangat halus hanya bila membantu suasana.
- Periksa thumbnail: satu subjek, satu sumber cahaya, dan satu benda cerita harus langsung terbaca.

### 10. Analisa akhir dan revisi

Setelah render selesai:

1. Tonton/periksa video final dan lembar stills dari file final.
2. Periksa urutan frame pada aksi berisiko: membuka pintu, keluar pintu, mengetuk, berlutut, mengambil benda, dan menyerahkan benda.
3. Sampaikan kekurangan tersisa dengan nomor.
4. Sebutkan spesifikasi terverifikasi: resolusi, fps, durasi, ukuran file, waktu render, dan suhu.
5. Beri pilihan **“Lanjut render”** / **“Perbaiki lagi”**.

Bila pengguna memilih **“Perbaiki lagi”**, perbaiki kekurangan bernomor itu dan ulangi analisa. Bila memilih **“Lanjut render”**, lanjutkan tahap berikutnya tanpa mengulang pertanyaan yang sudah dijawab.

Gunakan [templates/review.md](templates/review.md).

## Batas yang harus disampaikan

- Karakter prosedural dapat terlihat kartun/kaku dibanding model ber-rig.
- Wajah kecil dalam shot lebar sulit terbaca; gunakan close-up seperlunya.
- Lip-sync viseme bukan lip-sync fonem persis.
- Kain, rambut, dan gaun prosedural tidak bergerak seperti simulasi kain sungguhan.
- Musik dan efek suara sintesis tidak sama dengan rekaman asli.
- Render GPU cepat tidak menghapus waktu membangun scene dan menganalisa revisi.

## Referensi

- [Alur kerja rinci](references/workflow.md)
- [Karakter dan scene](references/character-and-scene.md)
- [Render, audio, dan QA](references/render-audio-qa.md)
- [Studi kasus Desa yang Melupakan Namanya](examples/desa-melupakan-namanya-case-study.md)
