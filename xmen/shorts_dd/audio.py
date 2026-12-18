# Áudio do Short (final de Doutor Destino): voz + trilha épica procedural + impactos → build/mix.wav
import json, re, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; OFF = .35; TOTAL = 58.6; N = int(TOTAL * SR); rng = np.random.default_rng(7)
W = json.load(open('build/words.json'))
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def add(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x))
    if 0 <= i < len(buf): buf[i:j] += (x[:j - i] * g).astype(np.float32)
nrm = lambda s: re.sub(r'[^0-9a-zà-ú]', '', s.lower())
def at(w, after=0): return next(x['start'] for x in W if x['start'] >= after and nrm(x['text']).startswith(nrm(w))) + OFF
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'build/voz.mp3', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
voice = np.zeros(N, np.float32); add(voice, v, OFF); voice = hp(voice, 70); voice /= np.abs(voice).max() + 1e-9
mtof = lambda m: 440 * 2 ** ((m - 69) / 12); BPM = 120; beat = 60 / BPM; bar = 4 * beat
PROG = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]]  # Am F G E
music = np.zeros(N, np.float32)
calm = [(at('Para'), at('Scott')), (at('E', 35.5), at('Na', 39))]
for bi in range(int(TOTAL / bar) + 1):
    t0 = bi * bar; ch = PROG[bi % 4]; soft = any(a <= t0 < b for a, b in calm) or t0 < 1.5
    d = bar + 1; x = tt(d); env = np.minimum(1, x / .3) * np.minimum(1, (d - x) / 1)
    add(music, sum(np.sin(2 * np.pi * mtof(n + 12) * x * (1 + dt)) for n in ch[1:] for dt in (-.003, .003)) * env * .03, t0)
    add(music, np.sin(2 * np.pi * mtof(ch[0] - 12) * x) * env * .25, t0)
    if soft: continue
    for k in range(8):
        xx = tt(beat / 2); add(music, np.sin(2 * np.pi * mtof(ch[0]) * xx) * np.exp(-xx * 8) * .12, t0 + k * beat / 2)
    for k in range(4):
        xx = tt(.35); add(music, np.sin(2 * np.pi * np.cumsum(45 + 100 * np.exp(-xx * 30)) / SR) * np.exp(-xx * 9) * .7, t0 + k * beat)
        if k % 2: n = bp(rng.standard_normal(int(.25 * SR)), 800, 6000) * np.exp(-tt(.25) * 14); add(music, n, t0 + k * beat, .3)
    for k in range(16):
        xx = tt(.18); add(music, np.sin(2 * np.pi * mtof(ch[[1, 2, 3, 2][k % 4]] + 12) * xx) * np.exp(-xx * 20) * .05, t0 + k * beat / 4)
music = lp(music, 7000); music /= np.abs(music).max() + 1e-9
env = lp(np.abs(voice), 3); env /= env.max() + 1e-9; duck = lp(1 - .55 * np.clip(env * 5, 0, 1), 2)
sfx = np.zeros(N, np.float32)
def boom(t, g=.8): x = tt(1.4); add(sfx, (np.sin(2 * np.pi * np.cumsum(35 + 90 * np.exp(-x * 15)) / SR) * np.exp(-x * 3) + .4 * lp(rng.standard_normal(len(x)).astype(np.float32), 900) * np.exp(-x * 5)), t, g)
def whoosh(t, g=.12): d = .5; x = tt(d); add(sfx, bp(rng.standard_normal(len(x)).astype(np.float32), 400, 5000) * np.sin(np.pi * x / d) ** 2, t - .3, g)
def zap(t, g=.25): x = tt(.6); add(sfx, np.sin(2 * np.pi * (1800 * np.exp(-x * 6) + 200) * x) * np.exp(-x * 5) * (1 + .5 * np.sign(np.sin(2 * np.pi * 60 * x))), t, g)
for w, a in [('Pronto?', 0), ('Os', 9.5), ('Na', 15), ('Para', 22), ('Scott', 26), ('Com', 29), ('E', 35.5), ('Na', 39), ('E', 44.2), ('Tudo', 0)]: whoosh(at(w, a))
x = tt(1.5); add(sfx, np.sign(np.sin(2 * np.pi * 880 * x)) * (np.sin(2 * np.pi * 3 * x) > 0) * np.exp(-x * .8), .1, .05)  # sirene do alerta
boom(at('vence.') - .05, .6); boom(at('desaba.') - .05, .9); zap(at('mata.') - .1, .35); boom(at('mata.'), .5); boom(at('canhão.') - .1, .8); boom(at('Bélico.', 40) + .15, .7); boom(at('coroa'), .4)
mixd = voice * .95 + music * .16 * duck + sfx * .9
mixd[:int(.05 * SR)] *= np.linspace(0, 1, int(.05 * SR)); fo = int(1.2 * SR); mixd[-fo:] *= np.linspace(1, 0, fo)
st = np.stack([mixd, mixd], 1); st /= np.abs(st).max() / .9
with wave.open('build/mix.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok')
