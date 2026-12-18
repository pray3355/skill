# Karakter dan scene prosedural

## Pembangun karakter

Pisahkan karakter menjadi kelompok yang dapat digerakkan:

```text
root
├─ hips
│  ├─ torso
│  │  ├─ head
│  │  │  ├─ eyes / brows / nose / mouth / hair
│  │  ├─ armL → forearmL → handL → fingersL
│  │  └─ armR → forearmR → handR → fingersR
│  ├─ legL → shinL → shoeL
│  └─ legR → shinR → shoeR
└─ props
```

Titik putar bahu, siku, pergelangan, pinggul, lutut, dan pergelangan kaki harus berada pada sendi, bukan di tengah anggota badan.

## Wajah

- Bentuk kepala jangan hanya bola. Bedakan dahi, pipi, rahang, dan dagu.
- Mata perlu putih mata, iris/pupil, kelopak, dan alis yang terbaca.
- Hidung dan telinga membantu wajah terbaca dari samping.
- Rambut dibuat berlapis/berhelai; cap rambut tunggal mudah terlihat keras.
- Mulut mempunyai keadaan tertutup, terbuka kecil, terbuka lebar, dan bentuk membulat.
- Rahang bergerak sedikit mengikuti viseme.
- Kedip dan arah pandang membuat karakter terasa hidup.

## Tangan dan kontak

- Tangan yang memegang lentera harus benar-benar mengelilingi pegangan.
- Tangan kosong yang mengetuk harus membentuk kepalan rapat dengan buku jari terbaca.
- Jari jangan terlihat terpisah seperti jari kaki.
- Saat menunjuk, lengan boleh sedikit menekuk agar tidak terlihat seperti tongkat.
- Saat mengambil benda, ujung jari harus mencapai benda atau analisa harus menyebut bila belum menyentuh.

## Kaki dan langkah

- Kaki bergantian menyentuh tanah.
- Badan naik-turun halus mengikuti langkah.
- Lengan berayun berlawanan dengan kaki.
- Rok/gaun bergoyang mengikuti langkah.
- Pose berlutut dibuat bertahap: turun, lutut menyentuh, badan condong, tangan meraih.

## Pintu dan celah

Kesalahan umum: pivot pintu diletakkan di tengah daun pintu sehingga pintu berputar seperti pintu putar dan karakter terlihat menembus sisinya.

Perbaikan:

1. Pivot/engsel berada di tepi daun pintu.
2. Daun pintu digeser dari pivot sejauh setengah lebarnya.
3. Kusen, ambang, dan interior gelap membentuk celah sungguhan.
4. Pintu terbuka penuh lebih dulu.
5. Karakter lain menyingkir dari celah.
6. Karakter yang keluar muncul di celah, lalu melangkah melalui tengah pintu.
7. Derit dan bunyi pintu berhenti diselaraskan dengan gerakan.

Periksa aksi ini sebagai urutan frame, bukan satu still.

## Desa

Elemen yang membantu latar terbaca sebagai desa:

- rumah kayu/atap genteng atau seng;
- teras dan tangga;
- jalan tanah;
- pagar bambu/kayu;
- sumur;
- jemuran;
- bambu, palem, pohon pisang, semak, dan rumput;
- kabel/listrik sederhana;
- kabut rendah;
- satu-dua jendela menyala sebagai titik fokus.

Rumput foreground jangan hanya duri hijau kecil. Gunakan rumpun berlapis, variasi tinggi, dan warna yang tidak terlalu jenuh.

Bambu jangan terbaca seperti perancah. Beri ruas, daun menggumpal, variasi miring, dan jarak yang tidak terlalu teratur.

## Tekstur prosedural

Tekstur canvas dapat dipakai untuk:

- serat dan papan kayu;
- dinding;
- genteng;
- tanah dan jalan;
- batu sumur;
- anyaman;
- kain;
- foto dan surat;
- cahaya glow dan kabut.

Gunakan tekstur yang sama sebagai bump map secukupnya. Jangan membuat permukaan terlalu kasar sampai wajah dan pakaian terlihat kotor.

## Kamera vertikal

- Gunakan shot lebar untuk memperkenalkan lokasi.
- Gunakan shot medium untuk dialog dan gestur.
- Gunakan close-up untuk wajah, kepalan tangan, surat, foto, dan benda penutup.
- Gerakan kamera pelan: dolly, pan, atau push-in kecil.
- Jangan memotong kepala, tangan penting, atau benda cerita.
- Periksa komposisi pada ukuran ponsel dan thumbnail.
