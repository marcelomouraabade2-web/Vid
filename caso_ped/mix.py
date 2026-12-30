# Mixagem: narração + fundo leve + efeitos de transição/pop + tique-taque na pausa → build/mix.wav
import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
B = 'build'; TL = json.load(open(f'{B}/timeline.json')); SR = 48000; TOTAL = TL['total']; N = int(TOTAL * SR); rng = np.random.default_rng(5)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def add(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x))
    if 0 <= i < len(buf): buf[i:j] += (x[:j - i] * g).astype(np.float32)
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
voice = np.zeros(N, np.float32)
for s in TL['scenes']:
    v = load(f"{B}/{s['id']}.mp3"); vv = v[np.abs(v) > 2e-3]; add(voice, v / (np.sqrt(np.mean(vv ** 2)) + 1e-9) * .09, s['vstart'])
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
music = np.zeros(N, np.float32); bpm = 96; beat = 60 / bpm; bar = beat * 4; PROG = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]]
for bi in range(int(TOTAL / bar) + 1):
    ch = PROG[bi % 4]; d = bar + .8; x = tt(d); env = np.minimum(1, x / .5) * np.minimum(1, (d - x) / .8)
    add(music, sum(np.sin(2 * np.pi * mtof(n) * x) for n in ch) * env * .03 + np.sin(2 * np.pi * mtof(ch[0] - 24) * x) * env * .05, bi * bar)
    for e in range(8):
        f = mtof([ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[3] + 12][e % 4]); xx = tt(.35); add(music, np.sin(2 * np.pi * f * xx) * np.exp(-xx * 11) * .03, bi * bar + e * beat / 2)
    for k in range(4):  # batida leve
        xx = tt(.18); add(music, np.sin(2 * np.pi * (70 * np.exp(-xx * 20) + 45) * xx) * np.exp(-xx * 18) * .12, bi * bar + k * beat)
        add(music, bp(rng.standard_normal(len(tt(.05))).astype(np.float32), 6000, 12000) * np.exp(-tt(.05) * 80) * .05, bi * bar + k * beat + beat / 2)
music = lp(music, 5000); music /= np.abs(music).max() + 1e-9
env = lp(np.abs(voice), 3); env /= env.max() + 1e-9; duck = lp(1 - .6 * np.clip(env * 5, 0, 1), 2)
sfx = np.zeros(N, np.float32)
for s in TL['scenes'][1:]:
    x = tt(.4); add(sfx, bp(rng.standard_normal(len(x)).astype(np.float32), 800, 6000) * np.sin(np.pi * x / .4) ** 2, s['start'] - .15, .045)
    xx = tt(.12); add(sfx, np.sin(2 * np.pi * (500 + 900 * xx / .12) * xx) * np.exp(-xx * 25), s['start'] + .25, .05)
for s in TL['scenes']:
    if s['id'] == 'pergunta':
        ve = s['vstart'] + s['words'][-1]['end']
        for k in range(int(s['start'] + s['dur'] - ve)): xx = tt(.07); add(sfx, np.sin(2 * np.pi * (1500 if k % 2 else 1100) * xx) * np.exp(-xx * 60), ve + .2 + k, .08)
    if s['id'] == 'diag':
        xx = tt(.9); add(sfx, sum(np.sin(2 * np.pi * mtof(n) * xx) for n in (72, 76, 79, 84)) * np.exp(-xx * 4), s['vstart'] + .3, .05)
mixd = voice + music * .06 * duck + sfx
fo = int(1.2 * SR); mixd[-fo:] *= np.linspace(1, 0, fo)
st = np.stack([mixd, mixd], 1); st /= np.abs(st).max() / .9
with wave.open(f'{B}/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', round(TOTAL, 1))
