# Studi kasus: Desa yang Melupakan Namanya

Studi kasus ini merangkum metode dan pelajaran produksi, bukan naskah lengkapnya.

## Bentuk film

- Cerita misteri desa versi padat sekitar 65 detik.
- Vertikal 1080×1920, 24 fps.
- Delapan shot: desa berkabut, pintu rumah, jendela, sumur pagi, kemunculan Sinta, rumah tua, interior surat, dan pita kecil di pagi berkabut.
- Karakter utama Arman, didukung Ibu, Pak Tua, dan Sinta.
- Motif visual: lampu/lentera, pintu, jendela, rumah tua, foto, surat, dan pita pink.

## Metode yang dipakai

1. Naskah panjang dipadatkan menjadi versi sekitar 65 detik.
2. Contoh scene 10 detik dibuat lebih dulu: Arman di depan pintu, mengetuk dengan tangan kosong, lentera tetap di tangan lain, Ibu muncul di jendela.
3. Karakter dan wajah diperbaiki berulang sebelum film penuh.
4. Desa, rumah, karakter, tekstur, dan gerakan dibangun prosedural dengan three.js.
5. Frame dirender deterministik berdasarkan waktu.
6. GPU dipakai dengan warmup kompilasi shader dan validasi frame tidak hitam.
7. Dialog, piano minor sintesis, angin, jangkrik, burung, ketukan, derit pintu, dan langkah disusun pada timeline yang sama.
8. Setiap hasil penting dianalisa dengan kekurangan bernomor dan pilihan “Lanjut render” / “Perbaiki lagi”.

## Pelajaran penting

### Karakter menentukan kepercayaan

Shot lebar dapat terlihat bagus, tetapi pengguna menilai wajah, tangan, dan gerakan dari dekat. Tampilkan karakter besar dan perbaiki wajah lebih dulu.

### Tangan harus masuk akal

Mengetuk dengan tangan yang memegang lentera terlihat salah. Tangan kosong mengetuk, tangan lain tetap memegang lentera.

### Pintu harus benar-benar terbuka

Sinta sempat terlihat menembus pintu karena pivot pintu berada di tengah daun pintu. Perbaikannya:

- engsel dipindah ke tepi;
- celah pintu dan interior gelap dibuat sungguhan;
- pintu dibuka penuh lebih dulu;
- Arman menyingkir;
- Sinta melangkah keluar melalui tengah pintu;
- derit dan langkah diselaraskan.

### Frame hitam belum tentu GPU gagal

Capture canvas sebelum kompilasi shader async selesai menghasilkan frame hitam. Solusinya adalah `compileAsync`, frame pemanasan, `gl.finish()`, dan validasi luminansi.

### Analisa harus spesifik

Kekurangan yang berguna menyebut bagian, sebab visual, dan batasnya. Misalnya wajah kecil/profil, lip-sync viseme, gaun kaku, surat melayang, atau pita terbaca seperti kupu-kupu. Daftar bernomor membuat putaran “Perbaiki lagi” dapat dikerjakan satu per satu.

## Batas hasil

- Gaya tetap kartun prosedural, bukan realistis.
- Pak Tua dan Sinta lebih sederhana daripada Arman/Ibu.
- Lip-sync adalah viseme perkiraan.
- Kain dan rambut tidak disimulasikan seperti kain sungguhan.
- Musik dan efek suara adalah sintesis.
- File final dapat besar bila bitrate tidak dikendalikan.
