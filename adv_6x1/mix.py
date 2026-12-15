# Mixagem do Reels: voz + trilha pulsante + whooshes nos cortes + impacto no "fim" → build/mix.wav
import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; OFF = .5; W = json.load(open('build/words.json')); TOTAL = float(open('build/total.txt').read()); N = int(TOTAL * SR)
CUTS = [5.72, 12.32, 19.42, 23.68, 30.64, 36.16]; rng = np.random.default_rng(5)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def add(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x))
    if 0 <= i < len(buf): buf[i:j] += (x[:j - i] * g).astype(np.float32)
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'build/voz.mp3', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
voice = np.zeros(N, np.float32); add(voice, v / (np.sqrt(np.mean(v[np.abs(v) > 2e-3] ** 2)) + 1e-9) * .1, OFF)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12); BPM = 100; beat = 60 / BPM; bar = beat * 4
PROG = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 53, 57], [48, 55, 60, 64]]  # Dm Bb F C
music = np.zeros(N, np.float32)
for bi in range(int(TOTAL / bar) + 1):
    ch = PROG[bi % 4]; d = bar + 1; x = tt(d); env = np.minimum(1, x / .4) * np.minimum(1, (d - x) / 1)
    add(music, sum(np.sin(2 * np.pi * mtof(n + 12) * x) for n in ch[1:]) * env * .035, bi * bar)
    for k in range(8):  # baixo em colcheias
        xx = tt(beat / 2); add(music, np.sin(2 * np.pi * mtof(ch[0] - 12) * xx) * np.exp(-xx * 6) * .22, bi * bar + k * beat / 2)
    for k in range(4):  # kick + hat
        xx = tt(.25); add(music, np.sin(2 * np.pi * (50 + 90 * np.exp(-xx * 30)) * xx) * np.exp(-xx * 14) * .5, bi * bar + k * beat)
        h = bp(rng.standard_normal(int(.05 * SR)).astype(np.float32), 6000, 12000) * np.exp(-tt(.05) * 80); add(music, h, bi * bar + k * beat + beat / 2, .12)
    for k in range(16):  # arpejo
        xx = tt(.3); n = ch[[1, 2, 3, 2][k % 4]] + 24; add(music, np.sin(2 * np.pi * mtof(n) * xx) * np.exp(-xx * 10) * .03, bi * bar + k * beat / 4)
music = lp(music, 6000); music /= np.abs(music).max() + 1e-9
env = lp(np.abs(voice), 3); env /= env.max() + 1e-9; duck = lp(1 - .5 * np.clip(env * 5, 0, 1), 2)
sfx = np.zeros(N, np.float32)
for c in CUTS:
    d = .55; x = tt(d); n = bp(rng.standard_normal(len(x)).astype(np.float32), 400, 5000) * np.sin(np.pi * x / d) ** 2; add(sfx, n, c - .3, .08)
tf = next(w['start'] for w in W if w['text'].startswith('fim')) + OFF - .1
x = tt(.8); add(sfx, (np.sin(2 * np.pi * (45 + 80 * np.exp(-x * 20)) * x) * np.exp(-x * 5) + .3 * bp(rng.standard_normal(len(x)).astype(np.float32), 100, 3000) * np.exp(-x * 12)), tf, .55)
mixd = voice + music * .09 * duck + sfx
mixd[:int(.3 * SR)] *= np.linspace(0, 1, int(.3 * SR)); fo = int(1.2 * SR); mixd[-fo:] *= np.linspace(1, 0, fo)
st = np.stack([mixd, mixd], 1); st /= np.abs(st).max() / .9
with wave.open('build/mix.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL)
