# Áudio do Short: voz ElevenLabs + trilha procedural (128 BPM) + efeitos sincronizados → build/mix.wav
import json, subprocess, numpy as np
from scipy.signal import butter, sosfilt, oaconvolve
SR = 48000; OFF = 0.3; TOTAL = 57.1; N = int(TOTAL * SR)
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

# ───────── trilha: drone épico de deserto (D frígio) + tambores tribais
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def saw(f, d, nh=10, det=0):
    x = tt(d); y = np.zeros_like(x)
    for k in range(1, nh + 1):
        if f * k > 9000: break
        y += np.sin(2 * np.pi * f * k * x * (1 + det)) / k
    return y
T = dict(title=at('Duna'), p1=at('Na'), p2=at('Na', 16), mes=at('Mas'), agora=at('Agora'), contra=at('E', 32.5), rob=at('Robert'), frank=at('Frank'), pre=at('Pré-estreias'), cta=at('E', 53))
SEG = [(0, T['title'], .45), (T['title'], T['p1'], 1), (T['p1'], T['p2'], .7), (T['p2'], T['mes'], .85), (T['mes'], T['agora'], 1), (T['agora'], T['contra'], .75), (T['contra'], T['rob'], .6), (T['rob'], T['frank'], .8), (T['frank'], T['pre'], .55), (T['pre'], T['cta'], .9), (T['cta'], TOTAL, .8)]
I = np.full(N, .7, np.float32)
for a, b, k in SEG: I[int(a * SR):int(b * SR)] = k
I = lp(I, 1.2)
BPM = 96; beat = 60 / BPM; bar = beat * 4
music = np.zeros(N, np.float32); drums = np.zeros(N, np.float32)
# drone contínuo (ré grave + quinta), com leve batimento
x = tt(TOTAL)[:N]
drone = (saw(mtof(38), TOTAL, 8, -.002) + saw(mtof(38), TOTAL, 8, .002) + .6 * saw(mtof(45), TOTAL, 6)).astype(np.float32)[:N]
drone = lp(drone, 900) * (.7 + .3 * np.sin(2 * np.pi * .13 * x)).astype(np.float32)
music += drone * .18
PROG = [[50, 53, 57], [51, 55, 58], [50, 53, 57], [48, 51, 55]]  # Dm, Eb, Dm, Cm (frígio)
for bi in range(int(TOTAL / bar) + 2):
    t0 = bi * bar; ch = PROG[bi % 4]; inten = float(I[min(N - 1, int(t0 * SR))])
    d = bar + .8; xx = tt(d); env = np.minimum(1, xx / .6) * np.minimum(1, (d - xx) / .8)
    pad = sum(saw(mtof(n + 12), d, 5, dt) for n in ch for dt in (-.003, .003))
    add(music, lp(pad.astype(np.float32), 2500) * env * .05 * (.5 + inten * .5), t0)
    # melodia "vocal" (seno com vibrato) a cada 2 compassos
    if bi % 2 == 0 and inten > .6:
        for j, (n, dd) in enumerate([(ch[2] + 12, beat * 1.5), (ch[1] + 12, beat * .5), (ch[0] + 13, beat * 2)]):
            st = t0 + sum(v for _, v in [(ch[2], beat * 1.5), (ch[1], beat * .5)][:j]); xv = tt(dd + .3); f = mtof(n) * (1 + .006 * np.sin(2 * np.pi * 5.5 * xv))
            y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, xv / .08) * np.exp(-np.maximum(0, xv - dd) * 8)
            add(music, y * .045 * inten, st)
    for e in range(4):  # tambores
        tb = t0 + e * beat
        if inten > .5:
            xk = tt(.6); f = 38 + 70 * np.exp(-xk * 20); k = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-xk * 5); add(drums, k * .7 * inten, tb)
        if e in (1, 3) and inten > .75:
            xs = tt(.35); n = lp(rng.standard_normal(len(xs)).astype(np.float32), 1800) * np.exp(-xs * 9) + np.sin(2 * np.pi * 110 * xs) * np.exp(-xs * 12) * .6; add(drums, n * .35 * inten, tb)
        if inten > .8:
            for h in (.5, .75):
                xs = tt(.2); n = bp(rng.standard_normal(len(xs)), 300, 1200) * np.exp(-xs * 18); add(drums, n * .18 * inten, tb + h * beat)
music = music + drums
ir_t = tt(2.2); ir = (rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 2.6)).astype(np.float32); ir = lp(ir, 4000); ir /= np.abs(ir).sum() / 5
music = music + oaconvolve(music, ir)[:N].astype(np.float32) * .35
music /= np.abs(music).max() + 1e-9

# ───────── efeitos
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def whoosh(d=.45, up=True):
    x = tt(d); n = noise(d); f = np.linspace(400, 5000, len(x)) if up else np.linspace(5000, 400, len(x)); out = np.zeros_like(x); seg = 2048
    for i in range(0, len(x), seg): fc = float(f[i]); out[i:i + seg] = bp(n[max(0, i - 4096):i + seg], fc * .5, min(fc * 1.8, 20000))[-len(out[i:i + seg]):]
    return out * np.sin(np.pi * x / d) ** 2 * .5
def boom(d=1.8, f0=70): x = tt(d); f = f0 * (1 + 1.2 * np.exp(-x * 12)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 2.5) + lp(noise(d), 400) * np.exp(-x * 6) * .4
def impact(): x = tt(1.2); return boom(1.2, 55) * .9 + hp(noise(1.2), 2000) * np.exp(-x * 25) * .35
def riser(d=1.0): x = tt(d); return whoosh(d, True) * (x / d) ** 2 * 1.4
def braam(d=2.6):
    x = tt(d); y = sum(saw(mtof(m), d, 14, dt) for m in (26, 38, 45) for dt in (-.004, .004)); env = np.minimum(1, x / .05) * np.exp(-x * 1.1)
    return lp(y.astype(np.float32), 1400) * env * .25
def rumble(d=2.5): x = tt(d); return lp(noise(d), 160) * np.sin(np.pi * x / d) * 2.2
def ding(): x = tt(1.6); return sum(np.sin(2 * np.pi * 1320 * k * x) / k ** 1.5 for k in (1, 2.76, 5.4)) * np.exp(-x * 3) * .3
def slash(): x = tt(.5); f = 3000 + 5000 * x; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 8) * .25 + hp(noise(.5), 4000) * np.exp(-x * 14) * .35
def pop(): x = tt(.15); f = 300 + 900 * x / .15; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 25) * .5
sfx = np.zeros(N, np.float32)
wind = bp(noise(TOTAL)[:N], 250, 1800) * (.5 + .5 * np.sin(2 * np.pi * .17 * tt(TOTAL)[:N] + 1)).astype(np.float32); sfx += lp(wind, 3000) * .25
for c in [T['p1'], T['p2'], T['mes'], T['agora'], T['contra'], T['rob'], at('Jason'), at('E', 42.9), T['frank'], T['pre'], T['cta']]: add(sfx, whoosh(.5), c - .25, .55)
add(sfx, boom(2.2, 45), at('pior'), .7); add(sfx, riser(1.2), T['title'] - 1.1, .4)
add(sfx, rumble(2.4), T['title'], .9); add(sfx, braam(3.0), T['title'] + .05, 1.0); add(sfx, impact(), at('minuto!'), .4)
add(sfx, slash(), at('traída'), .8); add(sfx, impact(), at('traída'), .6); add(sfx, ding(), at('Arrakis,'), .4); add(sfx, boom(1.8, 50), at('morreu,'), .6)
for w in ('Fremen,',): add(sfx, ding(), at(w), .3)
add(sfx, rumble(1.6), at('montou'), .8); add(sfx, impact(), at('derrotou'), .5); add(sfx, braam(2.2), at('virou'), .6)
add(sfx, ding(), at('Messias,'), .4); add(sfx, braam(2.4), at('guerra'), .8); add(sfx, impact(), at('guerra'), .6)
add(sfx, riser(1.2), at('espalhou') - .8, .4); add(sfx, boom(2.2, 40), at('bilhões.'), .9)
add(sfx, slash(), at('conspiração.'), .5); add(sfx, impact(), at('conspiração.'), .5)
add(sfx, ding(), at('Scytale,'), .3); add(sfx, impact(), at('morrido.'), .6); add(sfx, slash(), at('Alia,'), .5)
add(sfx, slash(), at('herói.') + .2, .6)
for w in ('Pré-estreias', 'dias'): add(sfx, pop(), at(w), .5)
add(sfx, impact(), at('17.'), .6); add(sfx, pop(), at('herói', 54), .5); add(sfx, pop(), at('vilão?'), .5); add(sfx, pop(), at('Comenta') - .1, .6); add(sfx, boom(1.8, 50), at('Comenta') + .6, .5)
sfx = lp(sfx, 15000)

# ───────── mixagem
duck = lp(1 - .6 * np.clip(venv * 4, 0, 1), 5)
mus = music * .36 * duck * np.minimum(1, tt(TOTAL)[:N] / .3)
fxl = sfx * .5
L = voice + mus + fxl; R = voice + np.roll(mus, 240) + fxl * .92
fo = int(1.2 * SR); g = np.ones(N, np.float32); g[-fo:] = np.linspace(1, 0, fo)
st = np.stack([L * g, R * g], 1).astype(np.float32); st /= np.abs(st).max() / .95
import wave
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL, 's')
