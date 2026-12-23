#!/usr/bin/env python3
"""words.py [--every 1] : TABEL WAKTU KATA dari src/words.json (hasil align.py) untuk menyusun jangkar T, shot,
dan bagian musik (src/audio-plan.json). Kalimat baru ditandai '|'."""
import json, sys
W = json.load(open('src/words.json', encoding='utf8'))
ws = W.get('words', [])
if not ws: print('words.json kosong: jalankan dulu `npm run vo -- <file VO>` lalu `npm run align -- --script naskah.txt`'); sys.exit(1)
print(f"metode {W.get('method')}  durasi {W.get('duration')} s  {len(ws)} kata")
line, t0 = [], ws[0]['s']
for w in ws:
    if not line: t0 = w['s']
    line.append(w['w'])
    if w['w'][-1:] in '.!?…':
        print(f"{t0:7.2f}s | " + ' '.join(f"{x}" for x in line)); line = []
if line: print(f"{t0:7.2f}s | " + ' '.join(line))
print('\nper kata:')
print('  '.join(f"{w['w']}@{w['s']:.2f}" for w in ws))
