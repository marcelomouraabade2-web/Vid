# Áudio do Short: voz ElevenLabs + trilha procedural (128 BPM) + efeitos sincronizados → build/mix.wav
import json, subprocess, numpy as np
from scipy.signal import butter, sosfilt, oaconvolve
SR = 48000; OFF = 0.3; TOTAL = 54.6; N = int(TOTAL * SR)
rng = np.random.default_rng(11)
W = json.load(open('build/words.json'))
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def add(buf, x, t, g=1.0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    if i >= len(buf): return
    j = min(len(buf), i + len(x)); buf[i:j] += (x[:j - i] * g).astype(np.float32)
def nrm(s): import re; return re.sub(r'[^0-9a-zà-ú-]', '', s.lower())
def at(word, after=0): return next(w['start'] for w in W if w['start'] >= after and nrm(w['text']).startswith(nrm(word))) + OFF

# ───────── voz
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'build/voz.mp3', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
v = np.frombuffer(raw, np.float32).copy()
voice = np.zeros(N, np.float32); add(voice, v, OFF)
voice = hp(voice, 70); voice = voice + .15 * bp(voice, 2500, 6000)
voice /= np.abs(voice).max() + 1e-9; voice *= .9
venv = lp(np.abs(voice), 4); venv /= venv.max() + 1e-9

# ───────── trilha
BPM = 128; beat = 60 / BPM; bar = beat * 4
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
PROG = [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]]
def saw(f, d, nh=10, det=0):
    x = tt(d); y = np.zeros_like(x)
    for k in range(1, nh + 1):
        if f * k > 9000: break
        y += np.sin(2 * np.pi * f * k * x * (1 + det)) / k
    return y
# intensidade por trecho (cenas calmas: Logan; picos: gancho, multiverso, Ciclope)
SEG = [(0, at('GTA'), 1), (at('GTA'), at('Com', 14), 1), (at('Com', 14), at('E', 20.3), .9), (at('E', 20.3), at('O', 25), .5), (at('O', 25), at('Mas', 27), .8), (at('Mas', 27), at('E', 42.6), 1), (at('E', 42.6), at('GTA', 49), .85), (at('GTA', 49), TOTAL, .7)]
I = np.full(N, .8, np.float32)
for a, b, k in SEG: I[int(a * SR):int(b * SR)] = k
I = lp(I, 1.5)
music = np.zeros(N, np.float32); drums = np.zeros(N, np.float32)
for bi in range(int(TOTAL / bar) + 2):
    t0 = bi * bar; ch = PROG[bi % 4]; inten = float(I[min(N - 1, int(t0 * SR))])
    d = bar + .6; x = tt(d); env = np.minimum(1, x / .3) * np.minimum(1, (d - x) / .6)
    add(music, sum(saw(mtof(n + 12), d, 6, dt) for n in ch for dt in (-.004, .004)) * env * .045, t0)
    for e in range(8):  # baixo pulsante
        f = mtof(ch[0] - 12); x = tt(beat / 2); y = (np.sin(2 * np.pi * f * x) + .5 * np.sin(4 * np.pi * f * x)) * np.exp(-x * 6)
        add(music, y * .2 * inten, t0 + e * beat / 2)
    seq = [ch[0] + 24, ch[2] + 24, ch[1] + 24, ch[2] + 24]
    for e in range(16):  # arpejo
        f = mtof(seq[e % 4] + (12 if e % 8 == 6 else 0)); x = tt(.2); y = (2 / np.pi * np.arcsin(np.sin(2 * np.pi * f * x))) * np.exp(-x * 18)
        add(music, y * .05 * inten, t0 + e * beat / 4)
    for e in range(4):  # bateria
        tb = t0 + e * beat
        if inten > .5:
            x = tt(.35); f = 45 + 100 * np.exp(-x * 32); k = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 9); add(drums, k * .6 * inten, tb)
        if e in (1, 3) and inten > .6:
            x = tt(.22); n = bp(rng.standard_normal(len(x)), 900, 7000) * np.exp(-x * 16) + np.sin(2 * np.pi * 200 * x) * np.exp(-x * 28) * .5; add(drums, n * .26 * inten, tb)
        for h in (0, 1):
            x = tt(.05); hh = hp(rng.standard_normal(len(x)), 7500) * np.exp(-x * 70); add(drums, hh * .06 * inten, tb + h * beat / 2 + beat / 4)
music = lp(music, 8000) + drums
ir_t = tt(1.4); ir = (rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 4)).astype(np.float32); ir = lp(ir, 5000); ir /= np.abs(ir).sum() / 5
music = music + oaconvolve(music, ir)[:N].astype(np.float32) * .2
music /= np.abs(music).max() + 1e-9

# ───────── efeitos
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def whoosh(d=.45, up=True):
    x = tt(d); n = noise(d); f = np.linspace(400, 5000, len(x)) if up else np.linspace(5000, 400, len(x)); out = np.zeros_like(x); seg = 2048
    for i in range(0, len(x), seg): fc = float(f[i]); out[i:i + seg] = bp(n[max(0, i - 4096):i + seg], fc * .5, min(fc * 1.8, 20000))[-len(out[i:i + seg]):]
    return out * np.sin(np.pi * x / d) ** 2 * .5
def boom(d=1.8, f0=70): x = tt(d); f = f0 * (1 + 1.2 * np.exp(-x * 12)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 2.5) + lp(noise(d), 400) * np.exp(-x * 6) * .4
def impact(): x = tt(1.2); return boom(1.2, 55) * .9 + hp(noise(1.2), 2000) * np.exp(-x * 25) * .35
def click(f=2200, d=.05): x = tt(d); return np.sin(2 * np.pi * f * x) * np.exp(-x * 90)
def riser(d=1.0): x = tt(d); return whoosh(d, True) * (x / d) ** 2 * 1.4
def ding(): x = tt(1.6); return sum(np.sin(2 * np.pi * 1320 * k * x) / k ** 1.5 for k in (1, 2.76, 5.4)) * np.exp(-x * 3) * .35
def snikt(): x = tt(.7); f = 2500 + 4000 * x; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 5) * .35 + hp(noise(.7), 5000) * np.exp(-x * 20) * .3
def pop(): x = tt(.15); f = 300 + 900 * x / .15; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 25) * .5
def glass(): x = tt(1.0); s = hp(noise(1.0), 3000) * np.exp(-x * 7) * .5; return s + sum(np.sin(2 * np.pi * f * x) * np.exp(-x * (8 + i)) * .08 for i, f in enumerate((3100, 4370, 5230, 6650, 7900)))
def warp(): x = tt(1.6); f = 200 + 1600 * (x / 1.6) ** 2; return (np.sin(2 * np.pi * np.cumsum(f) / SR) + np.sin(2 * np.pi * np.cumsum(f * 1.01) / SR)) * np.sin(np.pi * x / 1.6) * .18 + whoosh(1.6) * .5
def zap(d=1.4): x = tt(d); f = 140 + 30 * np.sin(2 * np.pi * 7 * x); s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .25 + hp(noise(d), 1500) * .25; return lp(s, 6000) * np.minimum(1, x / .05) * np.exp(-x * 1.2)
def clock(d=2.4):
    o = np.zeros(int(d * SR), np.float32); t = 0.0; k = 0
    while t < d - .05: add(o, click(3000 if k % 2 else 2200, .03) * .5, t); t += max(.04, .22 * (1 - t / d)); k += 1
    return o
sfx = np.zeros(N, np.float32)
cuts = [at('GTA'), at('Com', 14), at('E', 20.3), at('O', 25), at('Mas', 27), at('The', 33.5), at('Teve'), at('E', 42.6), at('GTA', 49)]
for c in cuts: add(sfx, whoosh(.4), c - .2, .5)
for x in (0, .85, 1.7, 2.55): add(sfx, impact(), x + .02, .45)
add(sfx, riser(1.2), at('vencedor') - .9, .5); add(sfx, boom(2.2, 45), at('vencedor'), .7); add(sfx, ding(), at('imagina'), .4)
add(sfx, impact(), at('GTA'), 1.0); add(sfx, boom(2.0, 40), at('GTA'), .8); add(sfx, impact(), at('Jogo'), .6); add(sfx, ding(), at('Jogo'), .4)
add(sfx, pop(), at('oito'), .6); add(sfx, pop(), at('nove'), .6); add(sfx, impact(), at('Direção') - .05, .4)
for i in range(10): add(sfx, click(1600 + i * 90, .04), at('dez') - .1 + i * .09, .5)
add(sfx, ding(), at('dez') + .9, .5); add(sfx, impact(), at('recorde!', 19), .8)
add(sfx, ding(), at('Melhor', 22), .4); add(sfx, lp(noise(2.2), 3000) * np.sin(np.pi * tt(2.2) / 2.2) * .35, at('aplaudida'), .7)
add(sfx, impact(), at('Indie'), .6); add(sfx, pop(), at('Mina'), .5)
add(sfx, impact(), at('anúncios'), .8)
for x in (at('Mas', 27), at('Mas', 27) + .7, at('Mas', 27) + 1.4): add(sfx, impact(), x, .35)
add(sfx, boom(2.0, 45), at('BioShock', 29), .7); add(sfx, pop(), at('dobro'), .5); add(sfx, impact(), at('remake'), .5); add(sfx, impact(), at('Memento'), .5)
add(sfx, boom(2.4, 40), at('The', 33.5), .7); add(sfx, riser(1.0), at('Lady') - 1.0, .5); add(sfx, impact(), at('Lady'), .9); add(sfx, glass(), at('Lady'), .5)
add(sfx, impact(), at('Injustice'), .7); add(sfx, zap(1.0), at('Injustice'), .3); add(sfx, impact(), at('Armored'), .7)
add(sfx, riser(1.6), at('Pico') - .2, .45); add(sfx, impact(), at('Pico') + 1.4, .7); add(sfx, ding(), at('maior'), .5)
add(sfx, impact(), at('GTA', 49), .7); add(sfx, pop(), at('Comenta') - .1, .6); add(sfx, impact(), at('Comenta') + .6, .5)
sfx = lp(sfx, 15000)

# ───────── mixagem
duck = lp(1 - .65 * np.clip(venv * 4, 0, 1), 5)
mus = music * .32 * duck * np.minimum(1, tt(TOTAL)[:N] / .3)
fxl = sfx * .5
L = voice + mus + fxl; R = voice + np.roll(mus, 200) + fxl * .92
fo = int(1.2 * SR); g = np.ones(N, np.float32); g[-fo:] = np.linspace(1, 0, fo)
st = np.stack([L * g, R * g], 1).astype(np.float32); st /= np.abs(st).max() / .95
import wave
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL, 's')
