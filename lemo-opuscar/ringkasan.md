# Analisa lemo-opuscar (2026-12-14)

Repo https://github.com/lemomo-ai/lemo-opuscar di-clone shallow 254 MB ke /tmp, dibaca saja (tidak ada skrip dijalankan), lalu dihapus. Ringkasan ini satu-satunya yang disimpan.

## Isi
- 99 gaya film dalam 15 kategori, tiap gaya: STYLE.md (aturan gaya) + DEMO.md + kode demo + poster + subtitle.
- Panduan agen: AGENTS.md, DIRECTOR.md (penyutradaraan), TECHNIQUE.md (render frame-by-frame canvas/WebGL, suara, musik, mix), MY-STYLES.md.
- Plugin skill Claude Code di plugin/skills/lemo-opuscar/ (SKILL.md + scripts/setup.sh); core/ tools render/TTS/sampler/SFX/mux; dependensi npm hanya playwright-core + three.
- Output bawaan 1920×1080 24fps, ukuran lain bisa diminta. Satu film 30–60 menit kerja agen + token banyak (kata README).
- Kebutuhan: Node 20+, ffmpeg 7+, Python 3.11+ (PC user sudah punya). 3 gaya ✦ (Manga Panels, Text Flash Cuts, Comic History) butuh generator gambar dari user.

## Lisensi (dibaca dari LICENSE repo)
- Kode: MIT.
- Docs/prompt gaya (*.md): CC BY-NC 4.0, TETAPI ada izin tambahan: boleh dibaca/diikuti/disalin/diadaptasi untuk membuat film sendiri termasuk komersial/klien, tanpa kredit untuk filmnya. Yang dilarang: membagikan/menjual docs-nya ke orang lain.
- Film yang kita buat: milik kita, komersial boleh, tanpa kredit/watermark.
- Film demo/poster: CC BY 4.0. Pengecualian: karakter Clawd (Anthropic), 6 trek narasi TTS demo, merek/logo pihak ketiga — jangan dipakai ulang.

## Keamanan skrip pemasangan (dibaca, tidak dijalankan)
setup.sh: clone/update library ke ~/lemo-opuscar (clone kelolaannya di-reset --hard ke main), npm install, unduh Chromium headless Playwright, buat venv Python + pip install requirements (core/voice/music), unduh model suara Kokoro bila tier voice. Tidak ada yang mencurigakan terbaca, tapi ini kode pihak ketiga yang akan mengunduh+menjalankan banyak hal — pasang hanya atas persetujuan user, idealnya di VM dulu untuk uji satu gaya.

## Kesesuaian dengan alur kita
- Model: ditala Claude Fable/Opus/Sonnet effort high; README memperingatkan model lain mungkin tidak meniru gaya dengan baik. Kita Muse Spark — hasil tidak dijamin semulus demo, perlu uji 1 gaya pendek dulu.
- Vertikal 9:16: bukan bawaan, tapi ukuran lain bisa diminta; komposisi gaya mendatar perlu disutradarai ulang.
- VO user sendiri: didukung (brief menanyakan material sendiri: rekaman suara, musik, foto). Musik bisa ditiadakan atas permintaan.
- Waktu: 30–60 menit/film vs teknika-3d ±25 menit dan sudah terbukti; ini pelengkap variasi gaya, bukan pengganti.
- Gaya paling relevan: Exploded Teardown, Color-Coded Mechanism, Line-Art Cutaway, Blueprint, Stick-figure Explainer, Whiteboard/Chalkboard, Isometric Infographic, 3D Map Explainer, Data Storytelling, Low-poly Isometric Island, Tilt-Shift Miniature, Isometric People Scene, Crayon World 3D, Shadow Puppetry (wayang).

## Kesimpulan
BISA digunakan sebagian sebagai perpustakaan gaya tambahan (lisensi film komersial aman), dengan syarat uji dulu satu gaya pendek vertikal memakai VO user tanpa musik untuk membuktikan kualitas di Muse Spark. Belum dipasang; menunggu persetujuan user.
