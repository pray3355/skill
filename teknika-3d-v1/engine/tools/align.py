#!/usr/bin/env python3
"""align.py [--script naskah.txt] [--model small|medium] [--lang id]
Timestamp per kata untuk public/audio/voice.wav -> src/words.json  {method, duration, words:[{w,s,e}]}
- Dengan naskah: ejaan & tanda baca diambil dari NASKAH, waktunya dari pengenalan suara (faster-whisper, offline).
  Tag ElevenLabs [whispers] dll, judul bab (#, ##, BAB ...), dan catatan ((...)) dibuang otomatis.
- Tanpa faster-whisper: kata disebar proporsional di segmen bicara (method=proportional) -> beri tahu user sinkronnya perkiraan.
Kata tidak pernah ditambah/diubah."""
import argparse, difflib, json, os, re, subprocess, sys, unicodedata

ap = argparse.ArgumentParser(); ap.add_argument('--script'); ap.add_argument('--model', default='small'); ap.add_argument('--lang', default='id')
ap.add_argument('--audio', default='public/audio/voice.wav'); ap.add_argument('--out', default='src/words.json')
a = ap.parse_args()
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.audio]))

def clean_script(txt):
    out = []
    for ln in txt.splitlines():
        s = ln.strip()
        if not s or s.startswith('#') or re.match(r'^(BAB|CHAPTER|BAGIAN)\b', s, re.I) or re.match(r'^[-=*_]{3,}$', s): continue
        s = re.sub(r'\[[^\]]*\]', ' ', s); s = re.sub(r'\(\([^)]*\)\)', ' ', s); s = re.sub(r'<[^>]+>', ' ', s)
        out.append(s)
    return ' '.join(out).split()

def norm(x):
    x = unicodedata.normalize('NFD', x.lower()); x = ''.join(c for c in x if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '', x)

script = clean_script(open(a.script, encoding='utf8').read()) if a.script else None
if a.script:
    os.makedirs('input', exist_ok=True)
    open('input/script.clean.txt', 'w', encoding='utf8').write(' '.join(script))

rec, method = [], 'proportional'
try:
    from faster_whisper import WhisperModel
    m = WhisperModel(a.model, device='cpu', compute_type='int8')
    prompt = None  # prompt naskah membuat whisper 'mengulang' teks -> waktu salah; jangan dipakai
    import numpy as np  # dekode sendiri lewat ffmpeg (hindari masalah versi PyAV)
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.audio, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    audio16 = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
    segs, _ = m.transcribe(audio16, language=a.lang, word_timestamps=True, vad_filter=False, initial_prompt=prompt, beam_size=5)
    for sg in segs:
        for w in (sg.words or []):
            t = w.word.strip()
            if t: rec.append({'w': t, 's': float(w.start), 'e': float(w.end)})
    method = f'whisper-{a.model}'
except Exception as e:
    print('faster-whisper tidak tersedia/gagal -> perkiraan proporsional:', str(e)[:200], file=sys.stderr)

def speech_segments():
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.audio, '-af', 'silencedetect=noise=-38dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    segs, cur = [], 0.0
    for s, e in zip(st, en + [dur] * (len(st) - len(en))):
        if s - cur > 0.08: segs.append((cur, s))
        cur = e
    if dur - cur > 0.08: segs.append((cur, dur))
    return segs or [(0, dur)]

def spread(words, segs):
    tot = sum(e - s for s, e in segs); L = sum(len(w) + 1 for w in words) or 1; out = []; acc = 0.0
    def at(x):
        for s, e in segs:
            if x <= e - s: return s + x
            x -= e - s
        return segs[-1][1]
    for w in words:
        a0 = at(acc / L * tot); acc += len(w) + 1; out.append({'w': w, 's': round(a0, 3), 'e': round(at(acc / L * tot) - 0.02, 3)})
    return out

ratio = None
if not rec:
    words = spread(script or [], speech_segments())
elif not script:
    words = [{'w': r['w'], 's': round(r['s'], 3), 'e': round(r['e'], 3)} for r in rec]
else:
    S = [norm(w) for w in script]; R = [norm(r['w']) for r in rec]
    sm = difflib.SequenceMatcher(a=S, b=R, autojunk=False); t = [None] * len(S)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): t[blk.a + k] = (rec[blk.b + k]['s'], rec[blk.b + k]['e'])
    for op, i1, i2, j1, j2 in sm.get_opcodes():           # ganti blok: bagi rentang waktu yang dikenali
        if op == 'replace' and j2 > j1:
            s0, e0 = rec[j1]['s'], rec[j2 - 1]['e']; L = sum(len(script[i]) for i in range(i1, i2)) or 1; acc = 0
            for i in range(i1, i2):
                a0 = s0 + (e0 - s0) * acc / L; acc += len(script[i]); t[i] = (a0, s0 + (e0 - s0) * acc / L)
    ratio = sum(1 for x in t if x) / max(1, len(t))
    i = 0
    while i < len(t):                                        # sisa celah: interpolasi di antara tetangga
        if t[i] is None:
            j = i
            while j < len(t) and t[j] is None: j += 1
            s0 = t[i - 1][1] if i > 0 else 0.0; e0 = t[j][0] if j < len(t) else dur
            L = sum(len(script[k]) for k in range(i, j)) or 1; acc = 0
            for k in range(i, j):
                a0 = s0 + (e0 - s0) * acc / L; acc += len(script[k]); t[k] = (a0, s0 + (e0 - s0) * acc / L)
            i = j
        else: i += 1
    words = []; prev = 0.0
    for w, (s, e) in zip(script, t):
        s = max(s, prev); e = max(e, s + 0.05); words.append({'w': w, 's': round(s, 3), 'e': round(e, 3)}); prev = s
os.makedirs(os.path.dirname(a.out) or '.', exist_ok=True)
json.dump({'method': method, 'duration': round(dur, 3), 'matched': ratio, 'words': words}, open(a.out, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print(f'{len(words)} kata -> {a.out} ({method}' + (f', cocok naskah {ratio:.0%}' if ratio is not None else '') + ')')
if method == 'proportional': print('WORD TIMING ESTIMATED: sinkron caption/visual hanya perkiraan.')
elif ratio is not None and ratio < 0.8: print('PERINGATAN: kecocokan naskah < 80% - cek apakah naskah sama dengan yang dibacakan.')
if words: print('contoh:', ' | '.join(f"{w['w']}@{w['s']}" for w in words[:8]))
