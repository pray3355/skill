# NASKAH TEKNIKA 3D (bila user hanya membawa topik)

Tulis draf langsung (jangan rantai pertanyaan), tampilkan, lalu tanya satu hal: "Udah pas? Balas **gas**, atau bilang
yang mau diganti." Setelah disetujui → pertanyaan suara (SKILL.md §0).

## Bentuk
- 25-60 detik (± 65-150 kata), bahasa lisan santai, kalimat pendek. Satu kalimat = satu gambar baru.
- **Hook** (kalimat 1): pertanyaan tentang sesuatu yang semua orang lihat tiap hari, dengan keanehan yang jelas.
  "Kenapa tanggul sungai bisa menahan air setinggi ini?"
- **Dari luar** (1 kalimat): seperti apa kelihatannya. "Dari jauh, dia cuma gundukan tanah memanjang."
- **Belah** (kalimat pendek tersendiri, karena kamera & suara memuncak di sini): "Tapi coba kita belah."
- **Bagian demi bagian** (2-4 kalimat): satu bagian per kalimat, nama bagiannya disebut (jadi label 1-2 kata).
- **Mekanisme / kejadian** (1-3 kalimat): apa yang terjadi saat diuji (banjir, beban, panas, gempa) dan bagaimana
  bagian-bagian tadi bekerja.
- **Penutup** (1-2 kalimat): pembalikan sudut pandang atau prinsip yang mudah diingat.
  "Jadi tanggul tidak melawan air dengan keras. Dia mengatur ke mana air pergi."

## Aturan
- Fakta benar. Setiap angka punya sumber (catat di bawah naskah: `SUMBER: …`). Angka contoh disebut "sekitar".
- Jangan menulis "seperti yang terlihat di layar", "di video ini", atau judul bab — teks layar sangat minim, jadi narasi
  harus berdiri sendiri.
- Kata kunci (nama bagian) diucapkan persis sama setiap kali, supaya label dan jam naskah menemukannya.
- Untuk ElevenLabs boleh tambah tag ekspresi `[curious]`, `[serious]` di salinan yang dibacakan; tag dibuang otomatis
  saat penyelarasan, tapi jangan dimasukkan ke `NASKAH` di Film.tsx.

## Format yang ditunjukkan ke user
```
JUDUL KERJA: Tanggul Sungai
DURASI: ± 30 detik · SUASANA: toska (senja)

Kenapa tanggul sungai bisa menahan air setinggi ini?
Dari jauh, dia cuma gundukan tanah memanjang.
Tapi coba kita belah.
...

SUMBER: (daftar singkat, atau "angka contoh, ilustrasi umum")
```
