# GAYA TEKNIKA 3D

## Identitas
Kunjungan lapangan yang tidak bisa dilakukan di dunia nyata: pertanyaan tentang sesuatu yang besar dan dibangun
("tanggul kok kuat nahan banjir?", "di bawah jalan tol ada apa?", "terowongan kok nggak runtuh?") dijawab **di tempatnya**.
Diorama 3D berskala nyata (1 unit = 1 m), cahaya sinematik, lalu struktur **dibelah di depan mata** dan bagian dalamnya
diterangkan dengan cahaya dan gerak, bukan dengan tulisan.

Topik yang cocok: tanggul, bendungan, saluran & gorong-gorong, jalan & jalan tol (lapisan perkerasan), rel & bantalan,
jembatan (gelagar, pilar, perletakan), terowongan & ring segmen, pondasi (tapak, tiang pancang, bored pile), dinding
penahan tanah, menara & tiang listrik, pelabuhan & pemecah gelombang, landasan pacu, sumur resapan, septic tank,
pipa bawah tanah, galian basement.

## Teks: sesedikit mungkin
| Boleh | Batas |
|---|---|
| **Caption ucapan** (`Captions`) | maks 3 kata per potongan, putih, kata yang diucapkan = warna aksen. Boleh dimatikan (`captions: false`). |
| **Label** (`Tag`) | 1-2 kata (maks 3 untuk ukuran "± 5 m"), menempel ke titik 3D lewat garis tipis. Maks 2 label di layar bersamaan. Hilang sendiri setelah ketukannya. |
| **Angka besar** (`Num`) | maks 2-3 per film, hanya untuk angka yang jadi inti cerita, selalu bersumber (`note` = sumber singkat atau "contoh"). |
| **Tidak boleh** | judul/header di atas, kicker, kartu ringkasan, kotak/panel gelap, daftar ✓, paragraf, label yang sekadar mengulang caption. |

Kalau sesuatu bisa ditunjukkan, tunjukkan: sorotan pendar pada lapisan (`Slice glow`), cincin ping, garis ukur,
panah gaya, aliran bergerak, kamera mendekat. Penutup = gambar pahlawan + kalimat terakhir di caption, bukan kartu.

## Warna
Satu suasana per film (`project.json › look`):

| Suasana | Langit & cahaya | Aksen (nama, ukuran, sorotan) | Gaya (beban, aliran, bahaya) |
|---|---|---|---|
| `toska` (default) | toska tua ke persik senja, matahari rendah hangat | mint `#6ff7e4` | koral `#ff5e7e` |
| `siang` | biru muda bersih, matahari tinggi | lime `#c8ff4d` | merah muda `#ff4f6d` |
| `malam` | jam biru, kabut biru, bloom kuat | cyan menyala `#7cf9ff` | magenta `#ff5fd2` |
| `kabut` | mendung setelah hujan, cahaya lembut | toska `#00e0c6` | oranye-koral `#ff7a59` |

- Hanya dua warna anotasi. Teks selalu putih dengan bayangan lembut, tanpa kotak.
- Bahan penampang dibedakan dari nilai & butirnya (tanah gelap berbintik, lempung coklat-merah berlapis, timbunan oker
  dengan garis lapis 25 cm, kerikil batu kecil, batu besar bersudut, beton abu pucat, aspal gelap). Permukaan luar
  memakai `skin` (rumput, batu) supaya dari luar tampak wajar dan baru "berwarna dalam" saat dibelah.
- Variasi antar film: ganti suasana, tempat (sawah, tepi kota, sungai, pantai, perbukitan), cara belah, dan tanda
  tangan kamera. Catat di `teknika-ledger.md`.

## Struktur babak (pola, sesuaikan dengan naskah)
1. **Hook (0-3 s)**: dari udara, tempatnya hidup (air mengalir, kendaraan lewat, orang berjalan), pertanyaan di caption.
2. **Dari dekat**: kamera turun & terbang menyusuri strukturnya (path/track), memperlihatkan skala (orang, truk).
3. **Belah**: garis belahan menyala tumbuh di permukaan → blok dekat terbuka (turun/geser/angkat/xray) → guncangan
   kecil saat blok mendarat → penampang berkilat sekali.
4. **Lapisan/bagian**: satu bagian per kalimat: kamera makro, bagian itu berpendar, label 1-2 kata. Garis ukur bila
   ukurannya penting.
5. **Mekanisme**: gaya/aliran digambar di penampang (Flow, Arrow3D), kamera mengikuti alirannya (track).
6. **Kejadian** (bila ada di naskah): banjir naik, beban truk lewat, gempa, panas — vertigo atau whip di sini.
7. **Penutup**: kamera crane/orbit naik sampai seluruh tempat terlihat; kalimat terakhir di caption.

25-60 detik paling enak; sampai 90 detik boleh bila naskahnya memang panjang.

## Fakta
1. Setiap angka di layar punya sumber (standar, manual desain, data operator) yang tercatat di TREATMENT.md; angka
   contoh ditulis "± …" dan `note="contoh"`.
2. Mekanisme yang disederhanakan tetap boleh, asal tidak salah arah. Ukuran yang dibesarkan supaya terlihat di HP
   (baut, tulangan, kabel) dicatat di TREATMENT.md.
3. Struktur nyata yang disebut namanya: bentuk generik, tanpa logo atau merek operator.
4. Tidak pernah menggambar gaya, aliran, retakan, atau kegagalan yang tidak dikatakan naskah.

## Hindari
Judul di atas layar, kartu teks, lebih dari dua warna anotasi, kamera diam lebih dari ~1 detik, potong keras di
tengah kalimat, belahan yang tidak dipanggil naskah, lapisan dipertebal tanpa catatan, z-fighting di bidang belahan,
lubang galian yang tampak kosong, meniru maskot/watermark/judul/tampilan kanal lain.
