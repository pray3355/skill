# 🎬 Stickman Video Director

Animasi stickman otomatis untuk channel tanpa wajah: satu pesan ke agen AI → setujui naskah dan pratinjau → video jadi lengkap dengan naskah, voiceover, subtitle, dan suara, dalam salah satu dari 20 gaya. Dibuat untuk Claude Code dan Codex; agen lain yang bisa membaca/menulis file dan menjalankan perintah terminal juga bisa memakainya, dengan hasil yang berbeda menurut kemampuan model dan konfigurasi alat — kemampuan pemrograman yang kuat paling mendekati contoh. Tanpa After Effects dan tanpa langganan SaaS video untuk Skill-nya sendiri.

Upstream: [github.com/doorlessai/stickman-video-director](https://github.com/doorlessai/stickman-video-director) · [Panduan di X](https://x.com/AveryRunsAI/status/2124444676937621723) · Lisensi MIT (lihat Lisensi di bawah).
Edisi bahasa lain dari README upstream ada di folder ini (`docs/i18n/`; EN di `../../README.md`, selain 简中, 日本語, 한국어, FR, PT-BR, TR, ES). Di salinan terpasang ini, `../../SKILL.md` dan `../../references/` memuat instruksi yang dijalankan per gaya; README ini ikhtisar dan indeks gayanya.

<a id="creation-modes"></a>

## Dua mode pembuatan video

Mulai dari ide, artikel, tautan web, atau naskah lengkap. Kedua mode mendukung video pendek maupun panjang, horizontal `16:9` atau vertikal `9:16`, serta subtitle, narasi, musik latar, dan efek suara yang disesuaikan dengan gaya yang dipilih.

### A · Model Engine

Prompt dan storyboard masuk ke model pembuat video, yang langsung menghasilkan klip mengalir: gerakan alami, pencahayaan sinematik, dinamika hidup. Cocok untuk kreator yang punya akses sumber daya pembuat video (Google Flow, API terjangkau, atau model lokal) dan berfokus pada konten pendek yang visualnya memukau.

- Alur: konfirmasikan naskah dan gaya, dapatkan prompt per adegan, lalu buat klip secara manual atau minta agen mengoperasikan browser untuk membuat klip, menyambung adegan, serta menangani subtitle dan audio.
- Hasil: naskah storyboard + prompt per adegan + (file video lengkap).
- Biaya: menghabiskan kredit/poin model video; video lebih panjang menaikkan biaya dan beban pembuatan ulang secara signifikan.
- Contoh mode A saat ini dibuat dengan [Google Flow](https://flow.google.com/); platform lain bisa menggantikannya. Sebelum menyerahkan produksi otomatis ke agen, pastikan akun sudah masuk dan kuotanya tersedia.
- Konsistensi karakter bertumpu pada teks-ke-video: bila gaya rambut, pakaian, atau ciri lain sulit direproduksi konsisten hanya dengan teks, tambahkan satu gambar referensi karakter stickman dan terus pakai pada klip berikutnya.

### B · Code Engine

Aset visual berlapis dibuat dulu, lalu kode menganimasikan, menyusun komposisi, dan merender secara lokal: karakter konsisten dengan aset yang dapat dipakai ulang, ritme linimasa dan tata letak presisi, penyesuaian lokal mudah. Cocok untuk pengguna yang ingin memanfaatkan sisa kuota Codex atau Claude Code tanpa membayar kredit model video.

- Alur: konfirmasikan naskah dan sampel 20 detik untuk gaya yang dipilih, lalu agen menangani persiapan aset, penulisan kode, animasi, subtitle, audio, dan rendering lokal.
- Hasil: pustaka aset berlapis (karakter/adegan/properti) + file video lengkap.
- Biaya: tanpa kredit model video; rendering lokal memakai kuota agen yang sudah dimiliki serta alat gambar/TTS dasar.
- Contoh mode B saat ini dibuat dengan Codex: model gambar bawaannya `gpt-image-2` menghasilkan aset, lalu kode menggerakkan animasi berlapis. Model gambar lain bebas dipilih; konfigurasi Codex tidak memerlukan API gambar terpisah. Sebelum produksi otomatis, agen harus bisa membaca/menulis file, menjalankan perintah terminal, dan semua alat yang dibutuhkan sudah terkonfigurasi.
- Aset karakter dibuat sebelum produksi dan dipakai ulang antaradegan, sehingga penampilannya relatif konsisten.
- Nama seperti Bodi, Fola, Brian, Claire, The Pharaoh 3, dan Myrrdin pada keterangan contoh adalah suara text-to-speech yang dipakai di video tersebut; suara apa pun bisa dipilih.

<a id="quick-start"></a>

## 🧭 Mulai menggunakan

### Step 1: Pasang Skill

Pada penggunaan pertama, konfigurasi yang diperlukan akan diperiksa; kekurangan dan cara melengkapinya dijelaskan langkah demi langkah:

```text
Bantu saya memasang Skill ini:
https://github.com/doorlessai/stickman-video-director

Setelah pemasangan berhasil, baca SKILL.md dan beri tahu saya bahwa Anda sudah siap.
```

Jika lebih suka terminal atau instalasi kehabisan waktu, lihat panduan instalasi manual di `../../references/installation-troubleshooting.md` (path upstream: `skills/directing-stickman-videos/references/installation-troubleshooting.md`).

### Step 2: Pilih gaya dan mode, lalu mulai dengan satu permintaan

**A · Model Engine** — sesuaikan prompt ini:

```text
Gunakan Model Engine (mode A) untuk mengubah topik/teks berikut menjadi video stickman:
[Tulis topik, tempel teks, atau jelaskan ide Anda secara langsung]

Ketentuan: Horizontal 16:9, gunakan gaya A3 “Gua Prasejarah”, buat 30 detik terlebih dahulu.

Berikan struktur cerita, arah desain suara, dan storyboard terlebih dahulu;
setelah saya menyetujuinya, berikan prompt pembuatan video per adegan yang dapat digunakan secara mandiri.
```

Setelah storyboard disetujui, buat video secara manual atau minta agen mengoperasikan browser. Uji dahulu dengan resolusi rendah; jika hasilnya sesuai, lanjutkan produksi dan penyuntingan hingga menjadi video utuh. Klip yang dihasilkan adalah bahan penyuntingan, bukan berarti satu klip harus menjadi satu shot utuh: tentukan durasinya sesuai cerita dan kemampuan model, lalu pangkas, bagi, dan gabungkan saat menyunting. Google Flow paling mendekati hasil contoh.

**B · Code Engine** — sesuaikan prompt ini:

```text
Gunakan Code Engine (mode B) untuk mengubah topik/artikel berikut menjadi video stickman yang menarik:
[Tempel artikel panjang, berita, atau tautan, atau jelaskan kebutuhan topiknya]

Ketentuan: Horizontal 16:9, durasi 8 menit, gunakan gaya B1 “Seni Garis Minimalis”, lengkap dengan narasi, subtitle, dan efek suara.

Periksa dahulu lingkungan pembuatan gambar dan penggabungan video lokal, lalu berikan naskah lengkap beserta contoh 20 detik pertama dengan suara;
setelah disetujui, selesaikan seluruh persiapan aset, penulisan kode, dan rendering lokal secara otomatis, lalu serahkan video utuhnya.
```

Setelah naskah dan contoh 20 detik dengan suara disetujui, agen menyiapkan aset, animasi, subtitle, dan suara sesuai gaya, merender video utuh secara lokal, dan menyediakan pratinjau. Jika visual atau suara belum sesuai, minta penyesuaian bagian terkait saja sambil mempertahankan bagian yang sudah disetujui.

### Step 3: Buat thumbnail dan teks publikasi

```text
Buat thumbnail dan teks publikasi untuk video tadi dengan mempertahankan gaya visual yang sudah disetujui.
```

Rinciannya di Kit Thumbnail & Publikasi di bawah.

<a id="style-gallery"></a>

## Indeks gaya

Deskripsi lengkap, judul contoh, GIF pratinjau, dan tautan video contoh tiap gaya ada di `../../README.id-style-gallery.md` (lihat Detail Files). Jumlah subscriber adalah angka README upstream untuk channel yang menginspirasi gaya tersebut.

<a id="a-styles"></a>

### A · Gaya Model Engine

- **A1 Hitam Putih Klasik** — garis hitam di atas putih (A1.1) atau putih di atas hitam (A1.2), sedikit warna cerah penegas inti, perumpamaan visual (kecemasan jadi sangkar, perhatian jadi baterai hampir habis). Sains, psikologi, pengembangan diri, bisnis, konsep yang terbantu analogi visual.
- **A2 Pop Modern** — tokoh berkupluk merah kaus kuning. A2.1 Teknologi Minimalis: ruang putih, antarmuka kaca, cahaya sian. A2.2 Cerita Berwarna: latar kaya, kedalaman, cahaya sesuai suasana. Alat AI, produk teknologi, tutorial, pertumbuhan pribadi, keseharian, petualangan.
- **A3 Gua Prasejarah** — terinspirasi [@Zenn0009](https://www.youtube.com/@Zenn0009) di YouTube (200 ribu subscriber). Garis kasar, warna bumi gua/api unggun, reaksi besar dan jeda komedi; masalah modern di dunia prasejarah. Satire kerja, sifat manusia, pengandaian, komedi gelap, fabel, cerita belajar bahasa Inggris untuk anak.
- **A4 Cerita Hangat** — latar keseharian berwarna (stasiun, kamar, kafe kecil), cahaya lembut, gestur sederhana, close-up emosional. Hubungan, emosi, kebiasaan, pertumbuhan diri, cerita hangat yang tetap mengakui cemas dan lelah.
- **A5 Kartun Sejarah** — kepala putih bulat, garis tegas, latar zaman penuh warna; busana dan bangunan menetapkan masa (samurai Edo, Mesir kuno). Sejarah dunia, peradaban, keseharian masa lalu, tokoh sejarah, sejarah jenaka. Kontribusi gaya dan prompt: [Lawal Ridwan / @leksautomate](https://github.com/leksautomate).
- **A6 Amber Noir** — terinspirasi [@IfverseTales](https://www.youtube.com/@IfverseTales) di YouTube (bertambah 60 ribu subscriber dalam 3 minggu). Sosok berhoodie oranye, sorotan ambar, bayangan ungu tua, kota berlapis, kamera terkendali. Pengandaian, fabel modern, psikologi, penemuan mengejutkan, cerita berbalik arah.
- **A7 Rubber Hose Animation** — figur stik garis tipis (wajah bulat putih, dua helai rambut melengkung) di latar retro rinci; hijau sage, gading, sedikit merah pudar; gerakan lentur, ekspresi kuat, interaksi properti. Komedi absurd, fabel keseharian, cerita kejutan, film pendek mengikuti musik.
- **A8 Terinspirasi Ghibli** — langit/laut biru pekat, awan kumulus menjulang, dinding batu hangat matahari, latar cat guas bertekstur, bayangan tegas; tokoh stickman pewarnaan datar sel, wajah bulat, mata titik, lengan/kaki garis tipis. Kisah perjalanan, petualangan sehari-hari, cerita pekerjaan, dongeng fantasi.
- **A9 Dunia Sandbox Voxel** — kepala kubus putih, dua mata persegi, lengan/kaki hitam ramping di dunia balok (hutan jamur bercahaya sampai atap disinari matahari); tiap mekanisme hasilnya terlihat. Petualangan pendek, teka-teki membangun, penyelamatan, cerita ala gim bertujuan jelas.
- **A10 Stop Motion Kertas** — panggung mini lapisan potongan kertas; kepala kertas gading, lengan/kaki potongan kertas arang tipis, serat dan tepi potongan serta bayangan antarlapisan terlihat; ritme stop motion, benda berubah bentuk. Dongeng sehari-hari, film pendek tanpa dialog, komedi kejutan lewat benda.

<a id="b-styles"></a>

### B · Gaya Code Engine

- **B1 Seni Garis Minimalis** — kertas nyaris putih, goresan hidup, teks inti yang berguna, wajah ekspresif dan sedikit benda berwarna, animasi ringan. Penjelasan YouTube, pendidikan, psikologi, pengembangan diri, cerita kerja, pengenalan produk.
- **B2 Gambar Tangan Berwarna** — terinspirasi [@PsychToonsHQ](https://www.youtube.com/@PsychToonsHQ) di YouTube (200 ribu subscriber). Kertas hangat, garis tipis, warna lembut, takarir kertas gading, metafora visual, gerak lembut. Psikologi sehari-hari, tidur, kebiasaan, perhatian, pertumbuhan diri.
- **B3 Gaya TV Retro** — terinspirasi [@BradikininVideos](https://www.youtube.com/@BradikininVideos) di YouTube (bertambah 55 ribu subscriber dalam 3 minggu). Tokoh putih-abu membulat, cahaya tipis, tekstur analog dan garis pindai, teks putih bersih. Sains keseharian, psikologi, perilaku hewan, fakta unik, misteri pendek.
- **B4 Thriller Bertahan Hidup** — terinspirasi [@BeanieSurvives](https://www.youtube.com/@BeanieSurvives) di YouTube (bertambah 100 ribu subscriber dalam 3 minggu). Kepala putih bulat, sarung tangan putih, kontras tajam, pembuka setengah berbayang, ancaman dari gelap. Suara: narasi Brian, ambiens pelan terus mengalir, efek sesuai cerita. Aturan bertahan hidup, legenda urban, pelarian bencana, ketegangan kejutan.
- **B5 Penjelasan dengan Karakter** — pembawa acara khas di sudut layar (karakter terkenal memerlukan izin), manusia lidi memperagakan ide; tekstur kertas hangat, teks penekanan hitam-merah, bobot berlebihan dan properti berubah bentuk. Suara: narasi memimpin, gerak bibir/ekspresi/takarir mengikuti suara, efek tepat di momen aksi, musik ringan tidak menutupi narasi. Penjelasan, psikologi sehari-hari, pengamatan kehidupan, budaya pop, komentar jenaka.
- **B6 Meme Story Animation** — terinspirasi [@RicksClips3000](https://www.youtube.com/@RicksClips3000) di YouTube (sekitar 180 ribu subscriber). Ekspresi meme berlebihan, garis tinta ketebalan bervariasi, cat matte, warna dan cahaya lembut; hasil lebih baik vertikal. Pelacakan menyamping, kedalaman berlapis, penyerahan benda, close-up reaksi, jeda lelucon. Keanehan sejarah, kisah penipuan, komedi absurd, cerita pendek berkejutan.
- **B7 Teater Piksel** — seni piksel tajam, tokoh stik putih ekspresif, palet sesuai adegan, tanpa pembesaran buram; renungan penutup, ketikan retro, teks berpendar lembut, musik pas. Cerita pilihan, pelajaran hidup ironis, komedi gelap, kisah menyentuh nuansa permainan.
- **B8 Mitologi Yunani** — terinspirasi [@HeyHistorically](https://www.youtube.com/@HeyHistorically) di YouTube (sekitar 1,65 juta subscriber). Wajah putih ekspresif, tampilan dewa khas, cahaya-bayangan cel shading tegas di kuil/halaman/istana; karakter, properti, latar bergerak berlapis. Mitos Yunani, legenda, kekuasaan, takdir, pilihan sulit.
- **B9 Whiteboard Animation** — terinspirasi [@abettermind](https://www.youtube.com/@abettermind) di YouTube (sekitar 40 ribu subscriber). Karakter, objek, panah, catatan digambar goresan demi goresan jadi diagram berkembang, dengan memilih/mengubah teks/menggeser yang mudah diikuti; latar putih bersih, garis hitam tipis, sedikit warna penekanan, takarir abu-abu tulisan tangan satu baris. Penjelasan pengetahuan, psikologi dan kebiasaan, langkah kerja, perbandingan, konsep yang diperagakan. Kredit musik contoh: [Tiptoes — Myuu (Nicolas Gasparini)](https://www.youtube.com/watch?v=lJKeIzPzrWE).
- **B10 Keseharian** — tokoh putih solid membulat tanpa wajah di lingkungan 2D berlapis; malam dingin bercahaya sian lembut atau ruang hangat bercahaya hangat tidak berlebihan; tanpa narasi secara default; hasil lebih baik vertikal. Genggaman, peletakan benda, reaksi alami; teks singkat teranimasi halus, SFX sinkron, musik dan ambiens. Kebiasaan sehari-hari, perhatian, penundaan, pilihan pribadi dan konsekuensinya.
- **B11** — gaya Code Engine dan animasi berbasis kode baru sedang disiapkan upstream.

<a id="thumbnail-publishing-kit"></a>

## 🖼️ Kit Thumbnail CTR Tinggi & Publikasi

Paket penyelesaian terpadu untuk Model Engine dan Code Engine, selaras karakter, gaya, palet, dan konflik video yang sudah disetujui. Setelah video akhir disetujui, asisten menawarkan paket opsional ini; lewati tanpa menunda penyerahan video, atau minta langsung:

```text
Buat Kit Thumbnail & Publikasi untuk video ini:
- 1 gambar thumbnail lanskap 16:9 yang sesuai dengan gaya yang disetujui
- 5 opsi judul YouTube
- Deskripsi, tag relevan, dan penanda waktu terverifikasi jika tersedia
- 1 pertanyaan interaksi untuk komentar tersemat
- Checklist sebelum publikasi dengan pemeriksaan tertunda yang ditandai jelas
```

Isi kit:

- **Gambar thumbnail**: satu sampul lanskap 16:9, dibuat langsung jika alat gambar yang sesuai tersedia dan biaya yang diperlukan telah disetujui. Desain mengikuti psikologi pengemasan YouTube: kontradiksi visual kuat, siluet bersih, tipografi terbaca di ponsel. Contoh konsep: “NO CAMERA?”, “THE FIRST JOB”, “SAMURAI VS TAXES”, “YOU vs YOU”, “BUSY ≠ BETTER”, “3AM. AGAIN.” (file `../../assets/readme/thumbnails/*.jpg`; gambarnya di galeri).
- **5 variasi judul berpotensi CTR tinggi** untuk maksud pencarian, celah rasa penasaran, dan daya tarik penonton yang luas.
- **Deskripsi YouTube Studio & SEO**: ringkasan topik, tag relevan, penanda waktu berdasarkan hasil edit akhir atau linimasa terverifikasi.
- **Pemantik komentar tersemat**: satu pertanyaan relevan yang mengundang diskusi tulus.
- **Checklist sebelum publikasi**: area aman ponsel, kontras, akurasi konten, status pemeriksaan hak materi. Kelulusan Content-ID dan kelayakan monetisasi tidak dijamin.

Jika alat gambar tidak tersedia, asisten menjelaskan kendalanya dan tetap menyerahkan paket teks. Permintaan lebih awal berdasarkan naskah yang disetujui menghasilkan draf dengan pemeriksaan hasil edit akhir tertunda. Unduh sampul dan salin teks ke YouTube Studio atau TikTok secara manual; tidak ada unggahan atau publikasi otomatis.

<a id="faq"></a>

## ❓ Tanya jawab

**Apakah ini benar-benar gratis?** Skill-nya gratis: open source lisensi MIT, untuk proyek pribadi maupun komersial, tanpa biaya langganan (berbeda dari SaaS US$30–60/bulan). Layanan yang dihubungkan punya biayanya sendiri: paket agen AI (Codex atau Claude Code), API pihak ketiga untuk gambar/suara (misalnya Google Gemini atau ElevenLabs), dan di Model Engine (A) kredit pembuatan video di platform seperti Google Flow.

**Alat apa yang direkomendasikan?** Google Flow untuk klip mode A dan Codex untuk video lengkap mode B (lihat bagian mode di atas); apa pun pilihannya, buat dulu cuplikan pendek dengan audio untuk memeriksa gaya visual, subtitle, dan suara sebelum video lengkap.

**Bisakah membuat video tanpa naskah jadi?** Ya: tempel ide kasar, pemikiran spontan, tautan berita, atau artikel blog lengkap. Sutradara AI mengambil konflik utama, menulis hook 3 detik, lalu menyusun cerita dan pengambilan gambar sesuai topik, durasi target, dan gaya pilihan, dengan timing komedi dan arahan narasi.

**Bagaimana menjaga retensi penonton?** Hook 3 detik (kontradiksi visual langsung atau celah rasa ingin tahu), metafora visual untuk konsep abstrak (kecemasan sebagai roda hamster menyusut, burnout sebagai indikator baterai 1%), serta ritme dan jeda komedi: jeda terstruktur, shot reaksi, petunjuk efek suara.

**Bisakah dimonetisasi di YouTube dan TikTok?** Ya, video milik Anda untuk dipublikasikan dan dimonetisasi; tiap video mendapat naskah, ritme, dan penataan visualnya sendiri tanpa memakai ulang materi yang sudah ada. Persetujuan YouTube Partner Program atau TikTok Creator Rewards tetap diputuskan tiap platform berdasarkan channel secara keseluruhan: tambahkan ide dan suara sendiri, unggah konsisten, ikuti aturan konten buatan AI tiap platform.

**Perlu bisa coding atau GPU mahal?** Tidak. Mode A memakai platform video online; mode B agen menulis kode dan merender lokal. Kinerja komputer memengaruhi kecepatan produksi, bukan kelayakannya.

## Keamanan, aset, dan lisensi

- Berjalan lokal dengan Python, Node.js, dan `ffmpeg`, tanpa telemetri menurut upstream. Kunci API opsional hanya dibaca dari variabel lingkungan, dan hanya untuk `generativelanguage.googleapis.com`, `api.apimart.ai`, atau `deeptimetoken.com` bila dikonfigurasi. Ringkasan ramah AI: [ikhtisar web resmi](https://doorlessai.github.io/stickman-video-director/) dan `../../llms.txt`.
- Pustaka audio B (`../../references/b-audio-library.md`) berisi 774 SFX/transisi, 31 musik latar, dan 85 jingle singkat, berlisensi dan siap dipakai.
- Dirilis dengan [lisensi MIT](https://github.com/doorlessai/stickman-video-director/blob/main/LICENSE): bebas dipakai, diubah, didistribusikan, dan dipakai komersial; sertakan pemberitahuan hak cipta dan lisensi saat mendistribusikan proyek atau bagian pentingnya. Musik, efek suara, dan aset pihak ketiga tetap tunduk pada lisensi dan persyaratan atribusi masing-masing; lihat keterangan lisensi aset terkait. Disediakan “apa adanya”, tanpa jaminan.

## Detail Files

- `../../README.id-style-gallery.md` — galeri upstream berbahasa Indonesia: deskripsi lengkap per gaya, judul dan keterangan contoh, GIF pratinjau, dan tautan video contoh A1–A10 dan B1–B10, plus gambar contoh thumbnail. Buka dengan `muse.read` saat memilih gaya dari contohnya atau saat tautan contoh/pratinjau dibutuhkan.
- `../../README.id-upstream-extras.md` — penawaran mitra API/sponsor upstream, roadmap star, gaya terencana, tautan komunitas, proyek saudara (Explainer Video), dan tabel perbandingan. Harga dan penawaran di sana klaim upstream, belum terverifikasi terkini; buka dengan `muse.read` hanya saat user menanyakan sponsor, roadmap, gaya terencana, atau komunitas.
