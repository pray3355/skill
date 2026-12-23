#!/usr/bin/env python3
"""vo.py <voiceover.(mp3|wav|m4a)> [--no-trim] [--tail 1.0]
Menyiapkan VO untuk proyek:
- public/audio/voice.wav (48 kHz mono). Jeda panjang dipendekkan secara alami (jeda < 0.45 s tidak disentuh),
  hening di awal/akhir dirapikan. --no-trim = apa adanya.
- out/voiceover-trimmed.mp3 (untuk user menambah musik sendiri di editor)
- src/project.json: voice, duration = durasi VO + tail
Kata-kata dan kecepatan bicara TIDAK diubah."""
import argparse, json, os, re, subprocess

ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('--no-trim', action='store_true'); ap.add_argument('--tail', type=float, default=1.0)
a = ap.parse_args()
os.makedirs('public/audio', exist_ok=True); os.makedirs('out', exist_ok=True)
dst = 'public/audio/voice.wav'
dur = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
D = dur(a.src)

if a.no_trim:
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', a.src, '-ar', '48000', '-ac', '1', dst], check=True); cuts = []
else:
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.src, '-af', 'silencedetect=noise=-40dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    if len(en) < len(st): en.append(D)
    keep, cuts, cur = [], [], 0.0
    for s, e in zip(st, en):
        s = max(0.0, s); p = e - s
        if s < 0.05: kl = 0.12                      # hening awal
        elif e >= D - 0.01: kl = 0.15               # hening akhir
        elif p < 0.45: continue                     # jeda napas wajar: biarkan
        else: kl = min(1.0, 0.35 + 0.35 * (p - 0.35))
        if p - kl < 0.03: continue
        if s < 0.05: keep.append((cur, 0.0)); cur = e - kl   # buang awal
        elif e >= D - 0.01: keep.append((cur, s + kl)); cur = D
        else: keep.append((cur, s + kl / 2)); cur = e - kl / 2
        cuts.append({'at': round(s, 3), 'pause': round(p, 3), 'now': round(kl, 3)})
    if cur < D: keep.append((cur, D))
    keep = [(x, y) for x, y in keep if y - x > 0.005]
    fc = ''.join(f"[0:a]atrim={x:.4f}:{y:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.004,afade=t=out:st={max(0, y - x - 0.004):.4f}:d=0.004[a{i}];" for i, (x, y) in enumerate(keep))
    fc += ''.join(f'[a{i}]' for i in range(len(keep))) + f'concat=n={len(keep)}:v=0:a=1[o]'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', a.src, '-filter_complex', fc, '-map', '[o]', '-ar', '48000', '-ac', '1', dst], check=True)

subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', dst, '-b:a', '256k', 'out/voiceover-trimmed.mp3'], check=True)
nd = dur(dst)
pj = 'src/project.json'; P = json.load(open(pj, encoding='utf8'))
P['voice'] = 'audio/voice.wav'; P['duration'] = round(nd + a.tail, 3)
json.dump(P, open(pj, 'w', encoding='utf8'), indent=2, ensure_ascii=False)
print(f'VO {D:.2f} s -> {nd:.2f} s ({len(cuts)} jeda dirapikan, hemat {D - nd:.2f} s). durasi video = {P["duration"]} s')
