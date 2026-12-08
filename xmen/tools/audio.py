# Trilha procedural + efeitos sonoros + narração → build/mix.wav (48 kHz estéreo)
import json, wave, numpy as np
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000
TL = json.load(open('build/timeline.json'))
T = TL['total']; N = int(T * SR) + SR
rng = np.random.default_rng(7)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def add(buf, x, t, g=1.0):
    i = int(t * SR);
    if i < 0: x = x[-i:]; i = 0
    if i >= len(buf): return
    j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g

# ───────── narração
voice = np.zeros(N, np.float32)
for v in TL['voice']:
    with wave.open(v['f']) as w: a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; sr = w.getframerate()
    if sr != SR: from math import gcd; g = gcd(SR, sr); a = resample_poly(a, SR // g, sr // g).astype(np.float32)
    add(voice, a, v['t'])
# tratamento de voz: limpeza, presença, compressão suave
from scipy.signal import oaconvolve
voice = hp(voice, 80, 3)
voice = voice + .28 * bp(voice, 110, 260) - .18 * bp(voice, 320, 520) + .30 * bp(voice, 2500, 5000) + .12 * hp(voice, 8500)  # corpo, menos "caixa", presença, ar
# de-esser: abaixa sibilância (5–9 kHz) só quando ela passa do limite
sib = bp(voice, 5000, 9000); se = np.sqrt(np.maximum(lp(sib ** 2, 40), 0) + 1e-10); thr = np.percentile(se[se > 1e-4], 90) if np.any(se > 1e-4) else 1
voice = voice - sib * np.clip(1 - thr / np.maximum(se, 1e-9), 0, .6); del sib, se
# compressão suave (nivela o volume entre frases)
env = np.sqrt(np.maximum(lp(voice ** 2, 8), 0) + 1e-9); gain = np.minimum(1, (0.12 / np.maximum(env, 1e-4)) ** .4); voice = voice * gain; del env, gain
# ambiência curta (sala pequena), bem discreta, para a voz não soar "seca" de robô
ir_t = tt(.28); ir = (rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 22)).astype(np.float32); ir = lp(ir, 6000); ir /= np.sqrt((ir ** 2).sum())
voice = voice + .10 * oaconvolve(voice, ir)[:len(voice)].astype(np.float32); del ir
voice = voice / (np.abs(voice).max() + 1e-9) * .9
venv = lp(np.abs(voice), 3); venv = venv / (venv.max() + 1e-9)

# ───────── intensidade da trilha por bloco
I = np.full(N, .42, np.float32)
HI = {'intro': 1, 'title': 1, 'part': 1, 'montage': .95, 'outro': .9, 'film': .8, 'roster': .8}
FXI = {'doom': .9, 'collide': .9, 'sentinel': .75, 'phoenix': .7, 'timetravel': .75, 'tunnel': .7, 'grave': .2, 'road': .3, 'snow': .25, 'horror': .3, 'fourth': .6}
for b in TL['blocks']:
    v = HI.get(b['k'], FXI.get(b.get('fx'), .42) if b['k'] == 'fx' else .42)
    if b['k'] == 'status' and any('MORT' in s for _, s in b['items']): v = .3
    I[int(b['start'] * SR):int(b['end'] * SR)] = v
I = lp(I, .4)

# ───────── música
BPM = 92; beat = 60 / BPM; bar = beat * 4
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
PROG = [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]]  # Dm Bb F C Dm Bb Gm A
def saw(f, d, nh=10, det=0):
    x = tt(d); y = np.zeros_like(x)
    for k in range(1, nh + 1):
        if f * k > 9000: break
        y += np.sin(2 * np.pi * f * k * x * (1 + det)) / k
    return y
music = np.zeros(N, np.float32); drums = np.zeros(N, np.float32)
nb = int(T / bar) + 2
for bi in range(nb):
    t0 = bi * bar; ch = PROG[bi % len(PROG)]; i0 = int(t0 * SR); inten = float(I[min(N - 1, i0)])
    # pad
    d = bar + 1.2; x = tt(d); envp = np.minimum(1, x / .8) * np.minimum(1, (d - x) / 1.2)
    pad = sum(saw(mtof(n + 12), d, 6, dt) for n in ch for dt in (-.003, .004)) * envp * .05
    add(music, pad.astype(np.float32), t0)
    # baixo (colcheias)
    for e in range(8):
        tb = t0 + e * beat / 2; f = mtof(ch[0] - 12); x = tt(beat / 2 + .2)
        y = (np.sin(2 * np.pi * f * x) + .4 * np.sin(4 * np.pi * f * x)) * np.exp(-x * 7) * (1 if e % 2 == 0 else .6)
        add(music, (y * .16 * min(1, inten * 1.6)).astype(np.float32), tb)
    # ostinato (semicolcheias)
    if inten > .35:
        seq = [ch[0] + 24, ch[1] + 24, ch[2] + 24, ch[1] + 24]
        for e in range(16):
            tb = t0 + e * beat / 4; f = mtof(seq[e % 4] + (12 if e % 8 == 6 else 0)); x = tt(.25)
            y = (2 / np.pi * np.arcsin(np.sin(2 * np.pi * f * x))) * np.exp(-x * 16)
            add(music, (y * .045 * (inten - .3) * 1.6).astype(np.float32), tb)
    # bateria
    if inten > .55:
        for e in range(4):
            tb = t0 + e * beat
            if e in (0, 2) or inten > .85:
                x = tt(.4); f = 45 + 90 * np.exp(-x * 30); k = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 9)
                add(drums, (k * .55 * inten).astype(np.float32), tb)
            if e in (1, 3) and inten > .8:
                x = tt(.25); n = bp(rng.standard_normal(len(x)), 900, 6000) * np.exp(-x * 18) + np.sin(2 * np.pi * 190 * x) * np.exp(-x * 30) * .5
                add(drums, (n * .22 * inten).astype(np.float32), tb)
            # chimbal
            x = tt(.06); hh = hp(rng.standard_normal(len(x)), 7000) * np.exp(-x * 60)
            add(drums, (hh * .05 * inten).astype(np.float32), tb + beat / 2)
music = lp(music, 7000) + drums
# reverb simples (pré-delay + cauda)
ir_t = tt(2.2); ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 3.2); ir = lp(ir, 5000); ir /= np.abs(ir).sum() / 6
from scipy.signal import oaconvolve
wet = oaconvolve(music, ir.astype(np.float32))[:N].astype(np.float32) * .25
music = music + wet
music *= (0.35 + .65 * I)  # volume segue a intensidade
music /= np.abs(music).max() + 1e-9

# ───────── efeitos
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def whoosh(d=.45, up=True):
    x = tt(d); n = noise(d); f = np.linspace(400, 5000, len(x)) if up else np.linspace(5000, 400, len(x))
    out = np.zeros_like(x); seg = 2048
    for i in range(0, len(x), seg):
        fc = float(f[i]); out[i:i + seg] = bp(n[max(0, i - 4096):i + seg], fc * .5, min(fc * 1.8, 20000))[-len(out[i:i + seg]):]
    return out * np.sin(np.pi * x / d) ** 2 * .5
def boom(d=1.8, f0=70):
    x = tt(d); f = f0 * (1 + 1.2 * np.exp(-x * 12)); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 2.5)
    return s + lp(noise(d), 400) * np.exp(-x * 6) * .4
def impact(): x = tt(1.2); return boom(1.2, 55) * .9 + hp(noise(1.2), 2000) * np.exp(-x * 25) * .35
def click(f=2200, d=.05): x = tt(d); return np.sin(2 * np.pi * f * x) * np.exp(-x * 90)
def riser(d=1.0): x = tt(d); return whoosh(d, True) * (x / d) ** 2 * 1.4
def ding(): x = tt(1.6); return sum(np.sin(2 * np.pi * 1320 * k * x) / k ** 1.5 for k in (1, 2.76, 5.4)) * np.exp(-x * 3) * .35
def glitch():
    x = tt(.4); n = noise(.4); s = np.sign(np.sin(2 * np.pi * 180 * x)) * .3 + n * .3
    s = np.round(s * 6) / 6; g = (np.floor(x * 40) % 3 != 0); return s * g * np.exp(-x * 4)
def snikt(): x = tt(.7); f = 2500 + 4000 * x; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 5) * .35 + hp(noise(.7), 5000) * np.exp(-x * 20) * .3
def shot(): x = tt(1.5); s = (hp(noise(1.5), 300) * np.exp(-x * 30) + boom(1.5, 60) * .6); return s + np.roll(s, int(.25 * SR)) * .3
def warp(): x = tt(1.6); f = 200 + 1600 * (x / 1.6) ** 2; return (np.sin(2 * np.pi * np.cumsum(f) / SR) + np.sin(2 * np.pi * np.cumsum(f * 1.01) / SR)) * np.sin(np.pi * x / 1.6) * .18 + whoosh(1.6) * .5
def fire(): x = tt(1.6); return lp(noise(1.6), 3000) * np.sin(np.pi * x / 1.6) * .4 * (1 + (rng.random(len(x)) > .997) * 4)
def scan(): x = tt(1.2); return np.sin(2 * np.pi * (600 + 400 * np.sin(2 * np.pi * 3 * x)) * x) * np.exp(-x * 2) * .18
def pop(): x = tt(.15); f = 300 + 900 * x / .15; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 25) * .5
def stamp(): x = tt(.35); return boom(.35, 90) * .7 + bp(noise(.35), 300, 2000) * np.exp(-x * 30) * .5
def clockroll():
    o = np.zeros(int(1.8 * SR)); tt0 = 0.0; k = 0
    while tt0 < 1.65: add(o, click(3000 if k % 2 else 2200, .03) * .5, tt0); tt0 += max(.035, .16 * (1 - tt0 / 1.65)); k += 1
    return o
def swell(): return riser(1.2)[::1]
FX = {}
sfx = np.zeros(N, np.float32)
for c in TL['sfx']:
    k, t = c['k'], c['t']
    if k == 'intro':
        add(sfx, whoosh(.5), t); add(sfx, impact(), t + .6, .9); add(sfx, riser(1.6), t + 1.2, .6); add(sfx, impact(), t + 2.75, .7); add(sfx, stamp(), t + 3.0, .8); add(sfx, ding(), t + 3.6, .4); add(sfx, whoosh(.6), t + 5.7, .8)
    elif k == 'part': add(sfx, riser(1.0), t - 1.0, .6); add(sfx, impact(), t, 1.0); add(sfx, whoosh(.5, False), t + .2, .4)
    elif k == 'film': add(sfx, whoosh(.4), t - .2, .6); add(sfx, impact(), t + .05, .7); add(sfx, ding(), t + .5, .25)
    elif k == 'title': add(sfx, riser(1.0), t - .9, .5); add(sfx, impact(), t + .45, 1.0)
    elif k == 'whoosh': add(sfx, whoosh(.45), t - .15, .45)
    elif k == 'swoosh': add(sfx, whoosh(.35, False), t - .1, .3)
    elif k == 'hit': add(sfx, impact(), t + .05, .45)
    elif k == 'tick': add(sfx, click(1800), t, .35)
    elif k == 'stamp': add(sfx, stamp(), t, .55)
    elif k == 'clock': add(sfx, whoosh(.4), t - .1, .4); add(sfx, clockroll(), t + .6, .7)
    elif k == 'ding': add(sfx, ding(), t, .6)
    elif k == 'swell': add(sfx, swell(), t - 1.0, .5)
    elif k == 'glitch': add(sfx, glitch(), t, .5)
    elif k == 'boom': add(sfx, boom(), t, .8)
    elif k == 'warp': add(sfx, warp(), t, .7)
    elif k == 'shot': add(sfx, shot(), t + .2, .7)
    elif k == 'snikt': add(sfx, snikt(), t + .3, .8)
    elif k == 'scan': add(sfx, scan(), t, .7)
    elif k == 'fire': add(sfx, fire(), t, .6)
    elif k == 'pop': add(sfx, pop(), t + .9, .5); add(sfx, pop(), t + 1.2, .5); add(sfx, pop(), t + 1.5, .5)
sfx = lp(sfx, 14000)

# ───────── mixagem com ducking
duck = (1 - .72 * np.clip(venv * 4, 0, 1)).astype(np.float32)
duck = lp(duck, 4)
mus = music * .30 * duck
fxl = sfx * .55 * (1 - .35 * np.clip(venv * 4, 0, 1))
mixL = voice + mus + fxl * 1.0; mixR = voice + np.roll(mus, 240) + fxl * .9
# fade final
fo = int(3 * SR); end = int(T * SR); g = np.ones(N, np.float32); g[end - fo:end] = np.linspace(1, 0, fo); g[end:] = 0
g = g.astype(np.float32); st = np.stack([(mixL * g).astype(np.float32), (mixR * g).astype(np.float32)], 1); del mixL, mixR, mus, fxl, music, sfx; st /= np.abs(st).max() / .95
st = st[:end]
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', round(len(st) / SR / 60, 2), 'min')
