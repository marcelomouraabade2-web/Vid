# Mixagem cinematográfica: voz (chefe com filtro de telefone) + chuva/trovões + drone tenso + batimentos + virada com trilha calorosa + efeitos
import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; OFF = .5; rng = np.random.default_rng(7)
Q = json.load(open('build/cues.json')); SG = {s['id']: s for s in json.load(open('build/segs.json'))}; TOTAL = Q['total']; N = int(TOTAL * SR)
def flt(x, f, kind='low', o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def add(buf, x, t, g=1.0):
    i = int(t * SR); x = x.astype(np.float32)
    if i < 0: x = x[-i:]; i = 0
    j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i] * g
def env_between(a, b, fi=.5, fo=.5):
    e = np.zeros(N, np.float32); x = np.arange(N) / SR; return np.clip(np.minimum((x - a) / fi, (b - x) / fo), 0, 1).astype(np.float32)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
# voz
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'build/voz.wav', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
a, b = int(SG['chefe']['start'] * SR), int(SG['chefe']['end'] * SR) + 2000
ph = flt(v[a:b], [350, 3200], 'band', 4); ph = np.tanh(ph * 3) / 3; v[a:b] = ph * 1.9
v /= np.sqrt(np.mean(v[np.abs(v) > 2e-3] ** 2)) + 1e-9
voice = np.zeros(N, np.float32); add(voice, v * .1, OFF)
amb, mus, sfx = np.zeros(N, np.float32), np.zeros(N, np.float32), np.zeros(N, np.float32)
tCar, tPh = Q['car']; tD0, tVir = Q['dilema']
# chuva: quarto e estrada; abafada dentro do carro
r = flt(noise(TOTAL), 5000) * .5 + flt(noise(TOTAL), [1500, 8000], 'band') * .5; r = np.pad(r, (0, max(0, N - len(r))))[:N]
amb += r * env_between(0, tD0, .4, .3) * .06 * np.where(np.arange(N) / SR > tPh, .4, 1)
amb += flt(r, 600) * env_between(tPh, tD0, .1, .3) * .1
for L in Q['lightning']:
    x = tt(3.5); th = flt(noise(3.5), 180) * np.exp(-x * 1.3) * (1 - np.exp(-x * 12)) * 3 + flt(noise(3.5), [800, 5000], 'band') * np.exp(-x * 9) * .6; add(amb, th, L + .05, .35)
# motor do carro
x = np.arange(N) / SR; eng = (np.sin(2 * np.pi * 52 * x + 2 * np.sin(2 * np.pi * 3 * x)) * .5 + flt(np.random.default_rng(1).standard_normal(N).astype(np.float32), 300) * 2) * env_between(tCar, tD0, .3, .3); amb += eng * .03
# notificação e vibração
xx = tt(.5); add(sfx, (np.sin(2 * np.pi * 1318 * xx) * np.exp(-xx * 8) + np.sin(2 * np.pi * 1760 * xx) * np.exp(-xx * 8) * (xx > .12)) * .5, Q['ping'], .3)
xx = tt(.6); add(sfx, np.sign(np.sin(2 * np.pi * 150 * xx)) * flt(np.ones(len(xx), np.float32), 10) * (np.sin(np.pi * xx / .6)) * .3 * ((xx % .3) < .2), Q['ping'] + .45, .12)
# drone tenso (Ré menor) do início até a virada, crescendo
dr = np.zeros(N, np.float32)
for m, g in [(38, .5), (45, .3), (50, .25), (53, .18)]: dr += np.sin(2 * np.pi * mtof(m) * x + .3 * np.sin(2 * np.pi * .2 * x)) * g + np.sin(2 * np.pi * mtof(m) * 1.003 * x) * g * .6
dr = flt(dr, 900) * env_between(.2, tVir - .12, 2, .05) * (0.5 + 0.5 * np.clip((x - 0) / tVir, 0, 1)); mus += dr * .05
# pulso grave no áudio do chefe + golpe no "voltar"
for k in range(int((Q['chefe'][1] - Q['chefe'][0]) / .66) + 1): xx = tt(.5); add(mus, np.sin(2 * np.pi * (40 + 30 * np.exp(-xx * 20)) * xx) * np.exp(-xx * 7), Q['chefe'][0] + k * .66, .25)
xx = tt(2.5); add(sfx, np.sin(2 * np.pi * (35 + 60 * np.exp(-xx * 10)) * xx) * np.exp(-xx * 1.6) + flt(noise(2.5), 2000) * np.exp(-xx * 4) * .4, Q['voltar'] + .25, .55)
# batimentos no dilema (acelerando)
t0, bpm = tD0, 72
while t0 < tVir - .4:
    for d, g in [(0, 1), (.2, .7)]: xx = tt(.25); add(sfx, np.sin(2 * np.pi * 48 * xx) * np.exp(-xx * 18) * (1 - np.exp(-xx * 200)), t0 + d, .7 * g * (0.6 + 0.4 * (t0 - tD0) / (tVir - tD0)))
    t0 += 60 / bpm; bpm = min(110, bpm + 4)
# riser + silêncio + impacto da virada
d = tVir - .15 - (tVir - 2.3); xx = tt(d); ri = flt(noise(d), 6000) * (xx / d) ** 2.5; add(sfx, ri * .25 + np.sin(2 * np.pi * (200 + 900 * (xx / d) ** 2) * xx) * (xx / d) ** 3 * .1, tVir - 2.3)
xx = tt(4); add(sfx, np.sin(2 * np.pi * (30 + 70 * np.exp(-xx * 8)) * xx) * np.exp(-xx * 1.2) * 1.2 + flt(noise(4), 7000) * np.exp(-xx * 2.5) * .25, tVir, .6)
# trilha calorosa (Fá maior) a partir da virada
BPM = 84; beat = 60 / BPM; bar = beat * 4; PROG = [[41, 53, 57, 60, 65], [48, 52, 55, 60, 64], [50, 53, 57, 62, 65], [46, 53, 58, 62, 65]]
warm = np.zeros(N, np.float32); t1 = tVir
for bi in range(int((TOTAL - t1) / bar) + 1):
    ch = PROG[bi % 4]; dd = bar + 1.2; xx = tt(dd); e = np.minimum(1, xx / .5) * np.minimum(1, (dd - xx) / 1.2)
    add(warm, sum(np.sin(2 * np.pi * mtof(n) * xx) + .4 * np.sin(2 * np.pi * mtof(n) * 2.003 * xx) for n in ch[1:]) * e * .045, t1 + bi * bar)
    add(warm, np.sin(2 * np.pi * mtof(ch[0] - 12) * xx) * e * .25, t1 + bi * bar)
    for k in range(8):
        xs = tt(1.2); n = ch[1 + [0, 2, 1, 3, 2, 1, 3, 2][k]] + 12; add(warm, (np.sin(2 * np.pi * mtof(n) * xs) + .3 * np.sin(4 * np.pi * mtof(n) * xs)) * np.exp(-xs * 3.5) * .06, t1 + bi * bar + k * beat / 2)
    if bi >= 1:
        for k in range(4): xs = tt(.3); add(warm, np.sin(2 * np.pi * (48 + 80 * np.exp(-xs * 30)) * xs) * np.exp(-xs * 12) * .35, t1 + bi * bar + k * beat)
mus += flt(warm, 7000) * .5 * env_between(tVir, TOTAL + 5, 1.5, 1)
# whooshes nos cortes após a virada + efeitos pontuais
for c in Q['cuts']:
    if c['at'] > tVir + .5: xx = tt(.6); add(sfx, flt(noise(.6), [500, 5000], 'band') * np.sin(np.pi * xx / .6) ** 2, c['at'] - .3, .12)
xx = tt(.35); add(sfx, flt(noise(.35), 1500) * np.exp(-xx * 20) + np.sin(2 * np.pi * 90 * xx) * np.exp(-xx * 25), Q['stamp'], .5)
for tk in Q['ticks']:
    for k in range(5): xs = tt(.15); add(sfx, np.sin(2 * np.pi * 1600 * xs) * np.exp(-xs * 40), tk - .15 + k * .08, .06)
xx = tt(2.2); add(sfx, np.sin(2 * np.pi * (40 + 50 * np.exp(-xx * 12)) * xx) * np.exp(-xx * 2) + sum(np.sin(2 * np.pi * f * xx) for f in [1046, 1318, 1568, 2093]) * np.exp(-xx * 2.5) * .15, Q['hit'], .6)
for c0 in Q['coins']:
    for k in range(6): xs = tt(.4); add(sfx, (np.sin(2 * np.pi * 2637 * xs) + np.sin(2 * np.pi * 3520 * xs)) * np.exp(-xs * 14), c0 + .7 + k * .13, .05)
xx = tt(1.0); add(sfx, flt(noise(1.0), 800) * np.exp(-xx * 4) * .6 + np.sin(2 * np.pi * 70 * xx) * np.exp(-xx * 8) * .4, Q['door'], .3)
xx = tt(.3); add(sfx, flt(noise(.3), [1000, 6000], 'band') * np.exp(-xx * 15), Q['flip'] - .2, .2)
xx = tt(.25); add(sfx, np.sin(2 * np.pi * 880 * xx) * np.exp(-xx * 25) + np.sin(2 * np.pi * 1320 * xx) * np.exp(-xx * 25) * (xx > .06), Q['tap'], .35)
# ducking e soma
e = flt(np.abs(voice), 4); e /= e.max() + 1e-9; duck = flt(1 - .55 * np.clip(e * 5, 0, 1), 2)
out = voice + mus * duck * 1.0 + amb * duck + sfx * .9
out[:int(.2 * SR)] *= np.linspace(0, 1, int(.2 * SR)); fo = int(1.8 * SR); out[-fo:] *= np.linspace(1, 0, fo) ** 1.5
st = np.stack([out, out], 1); st /= np.abs(st).max() / .9
with wave.open('build/mix.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL)
