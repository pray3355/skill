# Render, audio, dan QA

## Kontrak scene untuk render deterministik

Scene sebaiknya menyediakan:

```js
window.__ready = true;
window.__capture = (timeSeconds) => {
  updateScene(timeSeconds);
  renderer.render(scene, camera);
  gl.finish();
  return canvas.toDataURL("image/jpeg", 0.92);
};
window.__meanLum = () => { /* rata-rata luminansi frame terakhir */ };
```

Nama fungsi dapat berbeda, tetapi prinsipnya sama: waktu masuk, frame keluar, tanpa bergantung pada urutan frame sebelumnya.

## Warmup GPU

Sebelum capture frame pertama:

```js
if (renderer.compileAsync) {
  await renderer.compileAsync(scene, camera);
}
for (let i = 0; i < 5; i++) {
  updateScene(i / fps);
  renderer.render(scene, camera);
}
gl.finish();
```

Frame hitam pada capture pertama belum tentu berarti GPU gagal. Penyebab yang pernah terbukti adalah capture dilakukan sebelum kompilasi shader async selesai. Warmup dan `gl.finish()` mengatasi race tersebut.

Pada Windows/NVIDIA, jalur proyek ini memakai:

```text
--use-angle=vulkan
--enable-features=Vulkan
```

Encode memakai NVENC bila tersedia. Sediakan fallback CPU hanya sebagai cadangan dan sampaikan perbedaan waktunya.

## Validasi frame

Untuk setiap frame:

- pastikan capture berhasil;
- hitung rata-rata luminansi;
- gagalkan render bila frame hitam di bawah ambang yang masuk akal untuk scene;
- catat nomor frame yang gagal;
- jangan diam-diam mengganti frame hitam dengan frame sebelumnya.

Ambang luminansi harus disesuaikan dengan scene malam. Tujuannya menangkap frame kosong/hitam, bukan menolak shot gelap yang sah.

## Suhu CPU

Aturan proyek: CPU maksimal **96 °C**.

- Baca suhu sebelum render.
- Pantau selama render bila alat pembaca tersedia.
- Jeda sebelum melewati 96 °C.
- Lanjutkan dari frame berikutnya setelah suhu turun.
- Catat suhu sesudah render.
- Bila pembacaan saat render kosong, laporkan apa adanya; jangan mengarang suhu tertinggi.

Render frame GPU dapat selesai cepat, tetapi proses membangun scene, menganalisa stills, dan merevisi kode tetap memakan waktu. Bedakan waktu render frame dari waktu pengerjaan keseluruhan.

## Audio

Timeline audio mengikuti timeline shot:

- dialog per baris;
- musik pembuka, tengah, klimaks, penutup;
- angin, jangkrik malam, burung pagi;
- ketukan pintu;
- derit pintu;
- langkah;
- benda kecil yang diletakkan atau diambil.

Sinkronisasi penting:

| Aksi visual | Suara |
|---|---|
| Kepalan menyentuh pintu | TOK pada frame kontak |
| Pintu mulai bergerak | derit mulai |
| Pintu berhenti terbuka | bunyi engsel/daun pintu pelan |
| Kaki menyentuh lantai | langkah |
| Surat dibuka | kertas halus |
| Benda ditinggalkan | bunyi kecil atau hening singkat |

Dialog harus lebih jelas daripada musik dan efek. Periksa clipping, loudness, dan bagian yang terlalu pelan di speaker ponsel.

## Encode dan verifikasi

Verifikasi file final:

- resolusi 1080×1920;
- frame rate sesuai target, bawaan 24 fps;
- durasi tepat;
- codec video/audio terbaca;
- tidak ada frame hitam atau beku yang tidak disengaja;
- audio tidak clipping;
- ukuran file masuk akal;
- lembar stills diambil dari file final;
- thumbnail terbaca kecil.

Bila encode video+audio dalam satu proses macet pada mesin tertentu, encode video lebih dulu lalu mux audio dengan stream copy. Perlakukan itu sebagai workaround mesin tersebut, bukan hukum umum.

## Checklist QA akhir

1. Cerita dapat dipahami tanpa membaca naskah.
2. Wajah karakter utama terbaca pada shot penting.
3. Tangan kosong mengetuk; tangan lain tetap memegang benda.
4. Pintu terbuka sebelum karakter keluar.
5. Tidak ada karakter menembus pintu, dinding, meja, atau lantai.
6. Kaki menempel tanah dan langkah bergantian.
7. Lip-sync mengikuti frasa dialog.
8. Lokasi penting terlihat utuh sekurang-kurangnya sekali.
9. Surat/foto/benda kecil tidak melayang tanpa sebab.
10. Suara sinkron dengan aksi.
11. Grade malam/pagi/interior konsisten.
12. Suhu CPU tidak melewati 96 °C.
13. Kekurangan tersisa ditulis bernomor.
14. Pilihan “Lanjut render” / “Perbaiki lagi” diberikan.
