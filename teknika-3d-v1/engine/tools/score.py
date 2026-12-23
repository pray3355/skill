#!/usr/bin/env python3
"""score.py [--plan src/audio-plan.json] [--out public/audio/music.wav] [--no-duck]
Musik latar dokumenter ORISINAL (disintesis, tanpa sampel pihak ketiga) mengikuti suasana per bagian di audio-plan,
lalu diredam otomatis (ducking) di bawah VO. Menulis path musik ke src/project.json.

audio-plan.json:
{ "seed": 7, "key": "D", "sections": [ {"start":0,"end":8.5,"mood":"mystery","energy":0.4}, ... ],
  "hits": [ {"time": 12.3, "type": "boom"|"riser"|"drop"} ] }
Mood: mystery (misteri), tension (tegang), investigative (penyelidikan, jam berdetak), somber (duka), war (perang),
      revelation (pengungkapan, crescendo), hopeful (harapan, mayor), nostalgia (hangat, kenangan), neutral, silence.
"""
import argparse, json, os, subprocess
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

ap = argparse.ArgumentParser(); ap.add_argument('--plan', default='src/audio-plan.json'); ap.add_argument('--out', default='public/audio/music.wav')
ap.add_argument('--no-duck', action='store_true'); ap.add_argument('--level', type=float, default=-13.0, help='musik relatif terhadap VO (dB) sebelum ducking')
a = ap.parse_args()
P = json.load(open('src/project.json', encoding='utf8')); plan = json.load(open(a.plan, encoding='utf8'))
SR = 48000; D = float(plan.get('durationSeconds') or P['duration']); N = int(D * SR) + SR
rng = np.random.default_rng(plan.get('seed', 7))
KEYS = {'C': 48, 'C#': 49, 'D': 50, 'D#': 51, 'E': 52, 'F': 53, 'F#': 54, 'G': 43, 'G#': 44, 'A': 45, 'A#': 46, 'B': 47}
root = KEYS.get(plan.get('key', 'D'), 50)  # nada dasar minor (MIDI, oktaf 3)
hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)

# akor relatif terhadap tonik minor (semitone)
MIN, MAJ = [0, 3, 7], [0, 4, 7]
MOODS = {
    'mystery':       dict(bpm=66, prog=[(0, MIN), (8, MAJ), (5, MIN), (7, MAJ)], pad=1.0, piano=0.55, pulse=0.0, tick=0.0, strings=0.3, bright=0.35),
    'tension':       dict(bpm=76, prog=[(0, MIN), (1, MAJ), (0, MIN), (1, MAJ)], pad=0.9, piano=0.25, pulse=0.7, tick=0.0, strings=0.45, bright=0.3),
    'investigative': dict(bpm=84, prog=[(0, MIN), (10, MAJ), (8, MAJ), (10, MAJ)], pad=0.7, piano=0.6, pulse=0.35, tick=0.6, strings=0.2, bright=0.45),
    'somber':        dict(bpm=58, prog=[(0, MIN), (5, MIN), (8, MAJ), (7, MIN)], pad=1.0, piano=0.5, pulse=0.0, tick=0.0, strings=0.6, bright=0.25),
    'war':           dict(bpm=80, prog=[(0, MIN), (0, MIN), (8, MAJ), (7, MAJ)], pad=0.9, piano=0.15, pulse=1.0, tick=0.0, strings=0.7, bright=0.3),
    'revelation':    dict(bpm=72, prog=[(8, MAJ), (10, MAJ), (0, MIN), (0, MIN)], pad=1.1, piano=0.45, pulse=0.4, tick=0.0, strings=1.0, bright=0.55),
    'hopeful':       dict(bpm=78, prog=[(3, MAJ), (10, MAJ), (8, MAJ), (5, MIN)], pad=0.9, piano=0.7, pulse=0.0, tick=0.0, strings=0.6, bright=0.7),
    'nostalgia':     dict(bpm=70, prog=[(3, MAJ), (8, MAJ), (5, MIN), (10, MAJ)], pad=0.9, piano=0.75, pulse=0.0, tick=0.0, strings=0.3, bright=0.5),
    'neutral':       dict(bpm=72, prog=[(0, MIN), (8, MAJ), (3, MAJ), (10, MAJ)], pad=0.8, piano=0.4, pulse=0.0, tick=0.0, strings=0.25, bright=0.4),
}
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
def add(x, at, pan=0.0, g=1.0):
    i = int(at * SR); j = min(N, i + len(x))
    if j <= i or i < 0: return
    L[i:j] += x[:j - i] * g * (1 - max(0, pan)); R[i:j] += x[:j - i] * g * (1 + min(0, pan))
def lp(x, fc, order=2): return sosfilt(butter(order, min(fc, SR / 2 - 100) / (SR / 2), 'low', output='sos'), x).astype(np.float32)
def env_adsr(n, at, rel):
    e = np.ones(n, np.float32); A = min(n, int(at * SR)); Rl = min(n - A, int(rel * SR))
    if A: e[:A] = np.linspace(0, 1, A) ** 1.5
    if Rl: e[n - Rl:] *= np.linspace(1, 0, Rl) ** 1.5
    return e

def saw_pad(f, d, bright):
    n = int(d * SR); t = np.arange(n) / SR; x = np.zeros(n, np.float32)
    for det in (-0.12, 0.0, 0.11):
        ph = (f * (1 + det / 100) * t + rng.random()) % 1.0; x += (2 * ph - 1).astype(np.float32)
    return lp(x / 3, 300 + 1500 * bright) * env_adsr(n, min(1.2, d * 0.35), min(1.4, d * 0.4))
def piano(f, d=2.5):
    n = int(d * SR); t = np.arange(n) / SR
    x = sum((0.6 ** k) * np.sin(2 * np.pi * f * (k + 1) * t * (1 + 0.0004 * k * k)) * np.exp(-t * (1.6 + k * 0.9)) for k in range(6))
    ham = np.random.default_rng(int(f)).standard_normal(n) * np.exp(-t * 300) * 0.05
    return ((x + ham) * np.clip(t / 0.004, 0, 1)).astype(np.float32)
def strings(f, d, bright):
    n = int(d * SR); t = np.arange(n) / SR; vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * t) * np.clip(t / 0.8, 0, 1)
    ph = np.cumsum(f * vib) / SR; x = sum(np.sin(2 * np.pi * k * ph) / k for k in range(1, 7))
    return lp(x.astype(np.float32), 900 + 1800 * bright) * env_adsr(n, d * 0.5, d * 0.35)
def drum(d=0.6, f0=55):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + 70 * np.exp(-t * 30)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + 0.15 * rng.standard_normal(n) * np.exp(-t * 40)).astype(np.float32)
def tickk():
    n = int(0.04 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 160)).astype(np.float32)

sections = [s for s in plan['sections'] if s['end'] > s['start']]
for si, sec in enumerate(sections):
    mood = sec['mood']
    if mood == 'silence': continue
    M = MOODS.get(mood, MOODS['neutral']); E = float(sec.get('energy', 0.5))
    beat = 60.0 / M['bpm']; bar = beat * 4; t0, t1 = sec['start'], sec['end']
    k = 0; t = t0
    while t < t1 - 0.05:
        deg, ch = M['prog'][k % len(M['prog'])]; base = root + deg
        d = min(bar * 2, t1 - t) + 0.6  # akor 2 birama, ekor menyatu dengan bagian berikutnya
        # pad (cello/organ hangat): dasar + kuint + akor
        for m, pan in ((base - 12, 0.0), (base + ch[1], -0.35), (base + ch[2], 0.35)):
            add(saw_pad(hz(m), d, M['bright']), t, pan, 0.16 * M['pad'] * (0.6 + 0.6 * E))
        # string swell di bagian enerjik
        if M['strings'] * E > 0.15:
            for m, pan in ((base + 12 + ch[1], -0.5), (base + 12 + ch[2], 0.5)):
                add(strings(hz(m), d, M['bright']), t, pan, 0.07 * M['strings'] * E)
        # motif piano: arpeggio jarang
        if M['piano'] > 0:
            pat = [0, 2, 1, 2] if mood in ('investigative', 'tension') else [0, None, 2, None, 1, None, None, None]
            step = beat if len(pat) == 4 else beat / 2 * 1.0
            for i in range(int(bar * 2 / step)):
                n_ = pat[i % len(pat)]
                if n_ is None: continue
                if rng.random() > 0.35 + 0.6 * E: continue
                tt = t + i * step
                if tt >= t1: break
                add(piano(hz(base + 12 + ch[n_] + (12 if rng.random() < 0.2 else 0))), tt, rng.uniform(-0.4, 0.4), 0.09 * M['piano'])
        # denyut / drum rendah
        if M['pulse'] * E > 0.1:
            for i in range(int(bar * 2 / beat)):
                tt = t + i * beat
                if tt >= t1: break
                if mood == 'war' or i % 2 == 0: add(drum(0.7, 48 if i % 4 == 0 else 58), tt, 0, 0.22 * M['pulse'] * E)
        if M['tick'] > 0:
            for i in range(int(bar * 2 / (beat / 2))):
                tt = t + i * beat / 2
                if tt >= t1: break
                add(tickk(), tt, 0.3 if i % 2 else -0.3, 0.05 * M['tick'])
        t += bar * 2; k += 1
    # fade masuk/keluar bagian
    for arr in (L, R):
        i0, i1 = int(t0 * SR), min(N, int((t1 + 0.6) * SR))
        fi = min(int(0.5 * SR), i1 - i0)
        if si == 0 and fi > 0: arr[i0:i0 + fi] *= np.linspace(0, 1, fi)

for h in plan.get('hits', []):
    T0 = float(h['time']); ty = h.get('type', 'boom')
    if ty == 'boom': add(drum(2.2, 38) * 1.6 + lp(rng.standard_normal(int(2.2 * SR)).astype(np.float32), 400) * np.exp(-np.arange(int(2.2 * SR)) / SR * 3) * 0.6, T0, 0, 0.5)
    elif ty == 'riser':
        d = float(h.get('duration', 2.0)); n = int(d * SR); tt = np.arange(n) / SR
        x = lp(rng.standard_normal(n).astype(np.float32), 6000) * (tt / d) ** 2.5 + np.sin(2 * np.pi * np.cumsum(200 + 600 * (tt / d) ** 2) / SR) * (tt / d) ** 3 * 0.4
        add(x.astype(np.float32), T0 - d, 0, 0.25)
    elif ty == 'drop':  # musik jatuh hampir sunyi 0.6 s untuk momen besar
        i = int(T0 * SR); j = min(N, i + int(0.7 * SR)); g = np.linspace(0.08, 1, j - i) ** 2
        L[i:j] *= g; R[i:j] *= g

# reverb ruang (IR sintetis)
ir_n = int(2.4 * SR); ir_t = np.arange(ir_n) / SR
for arr_i, arr in enumerate((L, R)):
    ir = (np.random.default_rng(99 + arr_i).standard_normal(ir_n) * np.exp(-ir_t * 2.6)).astype(np.float32); ir[0] = 0
    wet = fftconvolve(arr, ir)[:N].astype(np.float32) * 0.035
    arr[:] = arr * 0.8 + wet
for s in sections:  # potong benar-benar pada bagian 'silence'
    if s['mood'] == 'silence':
        i, j = int(s['start'] * SR), int(s['end'] * SR); g = np.ones(j - i, np.float32); fd = min(int(0.25 * SR), (j - i) // 2)
        if fd: g[:fd] = np.linspace(1, 0, fd); g[-fd:] = np.linspace(0, 1, fd)
        g[fd:len(g) - fd] = 0; L[i:j] *= g; R[i:j] *= g

def rms(x): return float(np.sqrt(np.mean(x.astype(np.float64) ** 2)) + 1e-9)
mus = (L + R) / 2
vo_path = os.path.join('public', P['voice']) if P.get('voice') else None
if vo_path and os.path.exists(vo_path):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', vo_path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    v = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768; v = np.pad(v, (0, max(0, N - len(v))))[:N]
    hop = int(0.02 * SR); fr = v[: len(v) // hop * hop].reshape(-1, hop); e = np.sqrt((fr ** 2).mean(1))
    speech = e > max(1e-4, np.percentile(e, 60) * 0.25)
    vo_rms = float(np.sqrt((e[speech] ** 2).mean())) if speech.any() else rms(v)
    target = vo_rms * 10 ** (a.level / 20); act = np.abs(mus) > 1e-4; m_rms = rms(mus[act]) if act.any() else 1e-6
    gain = target / m_rms; L *= gain; R *= gain
    if not a.no_duck:  # ducking: -8 dB saat bicara, serangan 80 ms, lepas 450 ms
        g = np.where(speech, 10 ** (-8 / 20), 1.0).astype(np.float32); out = np.empty_like(g); cur = 1.0
        for i, x in enumerate(g):
            k = 0.22 if x < cur else 0.045; cur += k * (x - cur); out[i] = cur
        gg = np.interp(np.arange(N), np.arange(len(out)) * hop, out).astype(np.float32); L *= gg; R *= gg
else:
    pk = max(np.abs(L).max(), np.abs(R).max(), 1e-6); L *= 0.25 / pk; R *= 0.25 / pk

end = int(D * SR); L, R = L[:end], R[:end]; fo = int(1.2 * SR); L[-fo:] *= np.linspace(1, 0, fo) ** 2; R[-fo:] *= np.linspace(1, 0, fo) ** 2
pk = max(np.abs(L).max(), np.abs(R).max())
if pk > 0.95: L *= 0.95 / pk; R *= 0.95 / pk
os.makedirs(os.path.dirname(a.out), exist_ok=True)
import wave
w = wave.open(a.out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.stack([L, R], 1) * 32767).astype(np.int16).tobytes()); w.close()
rel = os.path.relpath(a.out, 'public').replace('\\', '/')
P['music'] = rel; json.dump(P, open('src/project.json', 'w', encoding='utf8'), indent=2, ensure_ascii=False)
print(f'musik orisinal -> {a.out} ({D:.1f} s, {len(sections)} bagian: ' + ', '.join(s["mood"] for s in sections) + ')' + ('' if a.no_duck else ', ducking di bawah VO'))
