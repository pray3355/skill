# SUARA TEKNIKA 3D

Urutan: VO (paling keras) → musik orisinal di bawahnya (otomatis diredam saat bicara) → SFX yang menempel ke gerak
yang terlihat → normalisasi −14 LUFS saat render.

## Musik: `src/audio-plan.json` → `python tools/score.py`
Batas bagian diambil dari jangkar T / `tools/words.py`, bukan tebakan; bagian menutup seluruh durasi.
```json
{ "seed": 5, "key": "E",
  "sections": [
    {"start": 0,    "end": 6.2,  "mood": "mystery",    "energy": 0.35},
    {"start": 6.2,  "end": 6.9,  "mood": "silence",    "energy": 0},
    {"start": 6.9,  "end": 17.5, "mood": "revelation", "energy": 0.55},
    {"start": 17.5, "end": 24.0, "mood": "tension",    "energy": 0.7},
    {"start": 24.0, "end": 31.0, "mood": "hopeful",    "energy": 0.45}
  ],
  "hits": [ {"time": 6.9, "type": "boom"}, {"time": 17.5, "type": "riser", "duration": 1.4} ] }
```
- Pola teknik: penasaran (`mystery`) di hook → hening sesaat sebelum "coba kita belah" → `revelation` saat bagian
  dalam terbuka → `tension` di kejadian (banjir/beban) → `hopeful` di penutup.
- Mood lain: `investigative` (berdetak, cocok untuk aliran/proses), `somber`, `nostalgia`, `neutral`.
- `key` & `seed` beda tiap film (variasi). `--level -16` lebih pelan, `-10` lebih keras.
- Musik milik user yang jelas haknya: salin ke `public/audio/`, set `music` di project.json, lewati score.py.

## SFX (sudah dipanggil di Film.tsx)
| Kejadian di layar | SFX |
|---|---|
| perpindahan kamera besar / whip / zoom | otomatis `CameraSfx` (whoosh, whoosh-low, whip, zoom) |
| garis belahan tumbuh | `slice` di `T.belah - 0.6` |
| blok turun / geser / angkat | `rumble` / `slide` / `lift` di awal gerak |
| blok mendarat (+ HITS) | `thud` |
| bagian disorot | `chime` (sekali per film atau dua) |
| label muncul | `tick` |
| angka menghitung | `count` |
| bahaya mendekat | `riser` berakhir di kata kejadiannya; `boom` untuk vonis |
| air menghantam / retak / logam | `splash` / `crack` / `clank` |
| suasana tempat (berulang, pakai `dur`) | `water` (sungai), `wind` (terbuka), `traffic` (jalan), `hum` (gardu/mesin) |

Jangan menebar SFX acak: satu suara per kejadian yang terlihat. SFX global `sfxGain` 0,35 (project.json).
