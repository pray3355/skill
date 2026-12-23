#!/usr/bin/env python3
"""sfx.py <outdir> : sintesis seluruh SFX gaya TEKNIKA 3D (orisinal, tanpa unduhan, tanpa lisensi pihak ketiga).
48 kHz mono, puncak -3 dBFS. Nama file = nama yang dipanggil <Sfx name=...> (lihat src/kit/audio.tsx).
Suasana (water, wind, traffic, hum) dibuat 12 detik dan menyambung mulus untuk diputar berulang."""
import os, sys, wave
import numpy as np

SR = 48000
out = sys.argv[1] if len(sys.argv) > 1 else 'public/sfx'
os.makedirs(out, exist_ok=True)
rng = np.random.default_rng(23)
T = lambda d: np.arange(int(SR * d)) / SR
noise = lambda d: rng.standard_normal(int(SR * d))

def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))

def sweep_bp(x, lo0, lo1, hi0, hi1, n=24):
    """pita frekuensi yang bergeser sepanjang suara (whoosh)"""
    L = len(x); out = np.zeros(L); w = np.hanning(2 * (L // n) + 2)
    step = L // n
    for i in range(n):
        a = max(0, i * step - step // 2); b = min(L, a + 2 * step)
        u = i / max(1, n - 1)
        seg = bp(x[a:b], lo0 + (lo1 - lo0) * u, hi0 + (hi1 - hi0) * u) * w[: b - a]
        out[a:b] += seg
    return out

def env(x, a, r, shape=2.0):
    L = len(x); e = np.ones(L); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na) ** shape; e[-nr:] *= np.linspace(1, 0, nr) ** shape
    return x * e

def save(name, x, peak=0.708):
    x = np.asarray(x, np.float64); x = x - np.mean(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    w = wave.open(os.path.join(out, name + '.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()

def loopable(x, xf=1.0):
    """sambung ujung-ke-awal dengan crossfade supaya bisa diputar berulang tanpa klik"""
    n = int(xf * SR); a, b = x[:n], x[-n:]; f = np.linspace(0, 1, n)
    y = x[n:].copy(); y[-n:] = b * (1 - f) + a * f
    return y

def sine(f, d, ph=0): t = T(d); return np.sin(2 * np.pi * f * t + ph)

# ---------- kamera ----------
def whoosh(d, lo, hi, peak_at=0.55):
    t = T(d); x = sweep_bp(noise(d), lo, lo * 1.8, hi * 0.6, hi, 28)
    e = np.where(t < d * peak_at, (t / (d * peak_at)) ** 2.2, np.exp(-(t - d * peak_at) * 9 / d))
    return x * e
save('whoosh', whoosh(0.8, 180, 4200))
save('whoosh-low', whoosh(1.0, 90, 2200, 0.6) + 0.25 * sine(55, 1.0) * np.hanning(int(SR * 1.0)))
save('whip', whoosh(0.34, 500, 7500, 0.45))
t = T(0.6); z = whoosh(0.6, 300, 6000, 0.5) + 0.35 * np.sin(2 * np.pi * (180 + 900 * t ** 2) * t) * (t / 0.6) ** 2 * np.exp(-np.maximum(0, t - 0.3) * 18)
save('zoom', z)

# ---------- membelah & memindah blok ----------
t = T(1.1); laser = 0.5 * np.sin(2 * np.pi * (1400 + 600 * t) * t) * 0.3 + bp(noise(1.1), 3000, 9000) * 0.5
save('slice', env(laser * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * t)), 0.05, 0.4) + env(bp(noise(1.1), 600, 2500) * 0.4, 0.3, 0.6))
t = T(2.4); rum = bp(noise(2.4), 25, 180) * (0.7 + 0.3 * np.sin(2 * np.pi * 3.1 * t)) + 0.35 * bp(noise(2.4), 300, 2500) * np.abs(np.sin(2 * np.pi * 5.3 * t)) ** 8
save('rumble', env(rum, 0.25, 0.9, 1.5))
t = T(1.6); save('lift', env(0.5 * np.sin(2 * np.pi * (90 + 70 * t) * t) + 0.3 * bp(noise(1.6), 200, 1200) + 0.2 * np.sin(2 * np.pi * 230 * t) * np.sin(2 * np.pi * 7 * t), 0.2, 0.5))
t = T(1.0); save('slide', env(bp(noise(1.0), 300, 2600) * (0.7 + 0.3 * np.sin(2 * np.pi * 21 * t)) + 0.2 * bp(noise(1.0), 60, 220), 0.08, 0.35))
t = T(1.1); ph = 2 * np.pi * (48 * t - 18 * t ** 2); save('thud', np.sin(ph) * np.exp(-t * 7) + 0.5 * bp(noise(1.1), 60, 700) * np.exp(-t * 16) + 0.25 * bp(noise(1.1), 700, 4000) * np.exp(-t * 45))

# ---------- label, sorotan, angka ----------
t = T(0.09); save('tick', np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 80) + 0.6 * bp(noise(0.09), 3000, 10000) * np.exp(-t * 220))
t = T(0.22); save('pop', np.sin(2 * np.pi * (520 + 900 * t) * t) * np.exp(-t * 26) + 0.3 * bp(noise(0.22), 1000, 6000) * np.exp(-t * 90))
t = T(1.6); save('chime', (np.sin(2 * np.pi * 1318.5 * t) + 0.55 * np.sin(2 * np.pi * 1975.5 * t) + 0.3 * np.sin(2 * np.pi * 2637 * t) + 0.2 * np.sin(2 * np.pi * 659.25 * t)) * np.exp(-t * 3.2) * (1 - np.exp(-t * 200)))
buf = np.zeros(int(SR * 1.0))
for i in range(12):
    a = int(SR * (i * 0.07)); tt = T(0.05); buf[a:a + len(tt)] += np.sin(2 * np.pi * (1800 + i * 60) * tt) * np.exp(-tt * 90) * 0.7
save('count', buf)

# ---------- kejadian ----------
t = T(2.6); ph = 2 * np.pi * (52 * t - 9 * t ** 2); save('boom', np.sin(ph) * np.exp(-t * 2.2) + 0.8 * bp(noise(2.6), 30, 800) * np.exp(-t * 2.8) + 0.5 * bp(noise(2.6), 800, 5000) * np.exp(-t * 22))
t = T(2.0); save('riser', bp(noise(2.0), 400, 9000) * (t / 2.0) ** 3 * 0.8 + 0.4 * np.sin(2 * np.pi * (200 + 500 * (t / 2.0) ** 2) * t) * (t / 2.0) ** 2.5)
t = T(0.9); cr = np.zeros(len(t))
for k in range(26):
    a = int(len(t) * (k / 26) ** 1.4); L = int(SR * 0.012); cr[a:a + L] += bp(noise(0.012), 1500, 9000)[: len(cr[a:a + L])] * (1 - k / 30)
save('crack', cr + 0.4 * bp(noise(0.9), 80, 600) * np.exp(-t * 6))
t = T(1.2); save('clank', (np.sin(2 * np.pi * 410 * t) + 0.7 * np.sin(2 * np.pi * 1093 * t) + 0.5 * np.sin(2 * np.pi * 1780 * t) + 0.3 * np.sin(2 * np.pi * 2911 * t)) * np.exp(-t * 6) + 0.6 * bp(noise(1.2), 1000, 8000) * np.exp(-t * 60))
t = T(1.4); save('splash', bp(noise(1.4), 400, 7000) * (np.exp(-t * 5) * (1 - np.exp(-t * 60))) + 0.3 * bp(noise(1.4), 60, 400) * np.exp(-t * 4))

# ---------- suasana (12 s, menyambung) ----------
d = 13.0; t = T(d)
w = bp(noise(d), 200, 3800) * (0.55 + 0.25 * np.sin(2 * np.pi * 0.31 * t) + 0.2 * np.sin(2 * np.pi * 0.83 * t + 1))
drops = np.zeros(len(t))
for k in range(90):
    a = rng.integers(0, len(t) - 4000); tt = T(0.03); drops[a:a + len(tt)] += np.sin(2 * np.pi * rng.uniform(900, 2400) * tt) * np.exp(-tt * 140) * rng.uniform(0.1, 0.35)
save('water', loopable(w + drops))
save('wind', loopable(bp(noise(d), 80, 1600) * (0.5 + 0.35 * np.sin(2 * np.pi * 0.11 * t) + 0.15 * np.sin(2 * np.pi * 0.37 * t + 2))))
tr = bp(noise(d), 40, 900) * 0.8
for k in range(5):
    c = rng.uniform(1, d - 1); tr += bp(noise(d), 120, 2500) * np.exp(-((t - c) / 0.9) ** 2) * 1.4
save('traffic', loopable(tr))
save('hum', loopable(0.5 * np.sin(2 * np.pi * 60 * t) + 0.25 * np.sin(2 * np.pi * 120 * t) + 0.12 * np.sin(2 * np.pi * 180 * t) + 0.15 * bp(noise(d), 100, 600)))
print('SFX TEKNIKA 3D ->', out, '(' + str(len([f for f in os.listdir(out) if f.endswith('.wav')])) + ' file)')
