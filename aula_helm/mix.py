# Mixagem da aula: narrações nas posições da timeline + fundo musical suave + transições → build/<cap>/mix.wav
import json, sys, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
cap = sys.argv[1]; B = f'build/{cap}'; TL = json.load(open(f'{B}/timeline.json')); SR = 48000; TOTAL = TL['total']; N = int(TOTAL * SR)
rng = np.random.default_rng(3)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def add(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x));
    if i < len(buf): buf[i:j] += (x[:j - i] * g).astype(np.float32)
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
voice = np.zeros(N, np.float32)
for s in TL['scenes']:
    v = load(f"{B}/{s['id']}.mp3"); vv = v[np.abs(v) > 2e-3]; v = v / (np.sqrt(np.mean(vv ** 2)) + 1e-9) * (.085 if s['voice'] == 'ms' else .095); add(voice, v, s['vstart'])
# fundo: acordes suaves (Am F C G), 70 BPM
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
music = np.zeros(N, np.float32); bar = 60 / 70 * 4; PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
for bi in range(int(TOTAL / bar) + 1):
    ch = PROG[bi % 4]; d = bar + 1.5; x = tt(d); env = np.minimum(1, x / 1.2) * np.minimum(1, (d - x) / 1.5)
    y = sum(np.sin(2 * np.pi * mtof(n) * x) + .3 * np.sin(4 * np.pi * mtof(n) * x) for n in ch) + .6 * np.sin(2 * np.pi * mtof(ch[0] - 12) * x)
    add(music, y * env * .05, bi * bar)
    for e in range(8):  # pluck leve
        f = mtof([ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12][e % 4]); xx = tt(.6); add(music, np.sin(2 * np.pi * f * xx) * np.exp(-xx * 7) * .02, bi * bar + e * bar / 8)
music = lp(music, 3500); music /= np.abs(music).max() + 1e-9
env = lp(np.abs(voice), 3); env /= env.max() + 1e-9; duck = lp(1 - .55 * np.clip(env * 5, 0, 1), 2)
sfx = np.zeros(N, np.float32)
for s in TL['scenes'][1:]:
    d = .5; x = tt(d); n = bp(rng.standard_normal(len(x)).astype(np.float32), 500, 4000) * np.sin(np.pi * x / d) ** 2; add(sfx, n, s['start'] - .2, .05)
for s in TL['scenes']:  # tique-taque na pausa para pensar (questões)
    if s['id'].endswith('_alt'):
        t1 = s['start'] + s['dur'] - .7
        for k in range(6): xx = tt(.08); add(sfx, np.sin(2 * np.pi * (1400 if k % 2 else 1000) * xx) * np.exp(-xx * 60), t1 - 6 + k + .3, .05)
mixd = voice + music * .045 * duck + sfx
fo = int(1.5 * SR); mixd[-fo:] *= np.linspace(1, 0, fo)
st = np.stack([mixd, mixd], 1); st /= np.abs(st).max() / .9
with wave.open(f'{B}/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', round(TOTAL, 1), 's')
