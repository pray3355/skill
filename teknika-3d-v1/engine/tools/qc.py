#!/usr/bin/env python3
"""qc.py - pemeriksaan mutu.
  python tools/qc.py sheet <out.jpg> <img1> <img2> ...      lembar kontak berlabel (dipakai stills.mjs)
  python tools/qc.py video <final.mp4> [--every 2]          ffprobe + loudness + celah sunyi + lembar kontak tiap N detik
"""
import json, os, re, subprocess, sys, tempfile, glob
from PIL import Image, ImageDraw

def sheet(out, files, cols=None, w=360):
    ims = [Image.open(f).convert('RGB') for f in files]
    if not ims: print('tidak ada gambar'); return
    r = w / ims[0].width; h = int(ims[0].height * r)
    cols = cols or (6 if ims[0].height > ims[0].width else 4)
    rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * h), (0, 0, 0)); d = ImageDraw.Draw(S)
    for k, (im, f) in enumerate(zip(ims, files)):
        x, y = (k % cols) * w, (k // cols) * h; S.paste(im.resize((w, h)), (x, y))
        m = re.search(r't_0*([\d.]+)\.jpg$', f.replace('\\', '/')); lab = (m.group(1) + 's') if m else os.path.basename(f)
        d.rectangle((x + 4, y + 4, x + 74, y + 22), fill=(0, 0, 0)); d.text((x + 8, y + 7), lab, fill=(255, 235, 59))
    S.save(out, quality=85); print(f'lembar kontak -> {out} ({len(ims)} frame)')

def video(path, every=2.0):
    pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels', '-of', 'json', path], capture_output=True, text=True).stdout)
    dur = float(pr['format']['duration']); print(f'durasi {dur:.2f} s')
    for s in pr['streams']: print(' ', {k: v for k, v in s.items() if k != 'disposition'})
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = re.findall(r'I:\s+(-?[\d.]+) LUFS', log); TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', log)
    if I: print(f'loudness {I[-1]} LUFS, true peak {TP[-1] if TP else "?"} dBFS (target -14 / <= -1.5)')
    sil = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'silencedetect=noise=-38dB:d=0.4', '-f', 'null', '-'], capture_output=True, text=True).stderr
    gaps = re.findall(r'silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)', sil)
    print(f'celah sunyi > 0.4 s di bawah -38 dB: {len(gaps)}' + (''.join(f'\n  {float(a):.2f}-{float(b):.2f}' for a, b in gaps[:12])))
    fps = eval(next(s['r_frame_rate'] for s in pr['streams'] if s['codec_type'] == 'video')); step = max(1, round(every * fps))
    tmp = tempfile.mkdtemp(); subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f"select='not(mod(n\\,{step}))',scale=360:-1", '-fps_mode', 'vfr', os.path.join(tmp, 'f%04d.jpg')], check=True)
    fr = sorted(glob.glob(os.path.join(tmp, 'f*.jpg')))
    named = []
    for i, f in enumerate(fr):
        n = os.path.join(tmp, f't_{i * step / fps:07.2f}.jpg'); os.replace(f, n); named.append(n)
    out = os.path.join(os.path.dirname(os.path.abspath(path)), 'qc', os.path.splitext(os.path.basename(path))[0] + '_sheet.jpg')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    per = 30
    for k in range(0, len(named), per):
        sheet(out.replace('_sheet.jpg', f'_sheet{k // per + 1}.jpg'), named[k:k + per])

if __name__ == '__main__':
    if len(sys.argv) < 3: print(__doc__); sys.exit(1)
    if sys.argv[1] == 'sheet': sheet(sys.argv[2], sys.argv[3:])
    elif sys.argv[1] == 'video':
        ev = float(sys.argv[sys.argv.index('--every') + 1]) if '--every' in sys.argv else 2.0
        video(sys.argv[2], ev)
