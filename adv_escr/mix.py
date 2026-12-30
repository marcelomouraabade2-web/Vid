# Mixagem "casa sem escritura": trilha leve → tensão no banco (NEGADO) → batida a partir do gancho + efeitos por evento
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
v /= np.sqrt(np.mean(v[np.abs(v) > 2e-3] ** 2)) + 1e-9
voice = np.zeros(N, np.float32); add(voice, v * .1, OFF)
mus, sfx, amb = np.zeros(N, np.float32), np.zeros(N, np.float32), np.zeros(N, np.float32)
tE = Q['tense']; tN = Q['freeze']; tR = Q['restart']
# passarinhos/ambiente externo na abertura
amb += flt(noise(TOTAL), [2000, 6000], 'band') * .01 * env_between(0, tE, .2, .05)
for k in range(3): xs = tt(.5); add(amb, np.sin(2 * np.pi * 1200 * xs) * np.exp(-xs * 8) * .2, .6 + k * .9 if k else .9, .2 * (k == 0))
# trilha pop (Dó maior, 112 BPM): leve no banco, para no "Espera!", volta com batida
def track(t0, t1, full):
    BPM = 112; beat = 60 / BPM; bar = beat * 4; PROG = [[48, 60, 64, 67, 72], [45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [43, 55, 59, 62, 67]]
    buf = np.zeros(N, np.float32)
    for bi in range(int((t1 - t0) / bar) + 1):
        ch = PROG[bi % 4]; b0 = t0 + bi * bar; dd = bar + .4; xx = tt(dd); e = np.minimum(1, xx / .05) * np.exp(-xx * .6)
        add(buf, sum(np.sin(2 * np.pi * mtof(n) * xx) + .3 * np.sin(2 * np.pi * mtof(n) * 2.004 * xx) for n in ch[1:]) * e * .035, b0)
        for k in range(8):
            xs = tt(.25); n = ch[1 + [0, 1, 2, 3, 2, 1, 2, 3][k]] + 12; add(buf, np.sign(np.sin(2 * np.pi * mtof(n) * xs)) * np.exp(-xs * 18) * .018, b0 + k * beat / 2)
        if full:
            for k in range(4):
                xs = tt(.35); add(buf, np.sin(2 * np.pi * (45 + 90 * np.exp(-xs * 35)) * xs) * np.exp(-xs * 9) * .5, b0 + k * beat)
                xs = tt(.4); add(buf, np.sin(2 * np.pi * mtof(ch[0] - 12) * xs) * np.exp(-xs * 4) * .22, b0 + k * beat + beat / 2)
                if k % 2: xs = tt(.2); add(buf, flt(noise(.2), 1800, 'high') * np.exp(-xs * 22) * .25, b0 + k * beat)
                xs = tt(.06); add(buf, flt(noise(.06), 7000, 'high') * np.exp(-xs * 60) * .08, b0 + k * beat + beat / 2)
    return buf * env_between(t0, t1, .05, .05)
mus += flt(track(0, tE, False), 6000) * .7
mus += track(tR - .02, TOTAL + 1, True)
# "Espera!": scratch de disco + impacto + silêncio
xx = tt(.45); f = 300 + 1400 * np.abs(np.sin(xx * 14)); add(sfx, flt(noise(.45), [400, 4000], 'band') * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-xx * 3), tE - .1, .3)
xx = tt(1.6); add(sfx, np.sin(2 * np.pi * (38 + 70 * np.exp(-xx * 10)) * xx) * np.exp(-xx * 2.5) + flt(noise(1.6), 900) * np.exp(-xx * 6) * .5, tN, .8)
# tensão: drone grave (Ré menor) do banco até o gancho, com pulso
dd = tR - tE + 1; xx = tt(dd); dr = sum(np.sin(2 * np.pi * mtof(n) * xx) * g for n, g in ((38, .5), (45, .3), (50, .25), (53, .15))) * (.6 + .4 * np.sin(2 * np.pi * 1.6 * xx) ** 2)
add(mus, flt(dr.astype(np.float32), 900) * .25 * np.minimum(1, xx / .4) * np.minimum(1, (dd - xx) / .6), tE)
# punches/whooshes em cada corte
for c in Q['cuts'][1:]:
    xx = tt(.5); add(sfx, flt(noise(.5), [500, 6000], 'band') * np.sin(np.pi * xx / .5) ** 2, c['at'] - .3, .14)
    xx = tt(.3); add(sfx, np.sin(2 * np.pi * (50 + 60 * np.exp(-xx * 25)) * xx) * np.exp(-xx * 10), c['at'], .3)
# carimbo "as regras mudam", calendário
xx = tt(.35); add(sfx, flt(noise(.35), 1500) * np.exp(-xx * 20) + np.sin(2 * np.pi * 90 * xx) * np.exp(-xx * 25), Q['regras'], .5)
xx = tt(.3); add(sfx, flt(noise(.3), [1000, 6000], 'band') * np.exp(-xx * 15), Q['cal'] - .15, .2)
# números caindo: blip descendente
for tq in (Q['t3'], Q['t4']):
    xx = tt(.5); add(sfx, np.sin(2 * np.pi * np.cumsum(1200 - 900 * xx / .5) / SR) * np.exp(-xx * 5), tq - .3, .12)
    xs = tt(.4); add(sfx, (np.sin(2 * np.pi * 1568 * xs) + np.sin(2 * np.pi * 2093 * xs)) * np.exp(-xs * 9), tq + .3, .07)
# economia: chuva de moedas
for k in range(10): xs = tt(.4); add(sfx, (np.sin(2 * np.pi * 2637 * xs) + np.sin(2 * np.pi * 3520 * xs)) * np.exp(-xs * 14), Q['e40'] + k * .09, .05)
xx = tt(.8); add(sfx, np.sin(2 * np.pi * (40 + 50 * np.exp(-xx * 12)) * xx) * np.exp(-xx * 3), Q['e40'] - .25, .4)
# teto sobe: riser curto + pop
xx = tt(.6); add(sfx, flt(noise(.6), [800, 6000], 'band') * (xx / .6) ** 2, Q['t290'] - .6, .15)
xx = tt(.25); add(sfx, np.sin(2 * np.pi * (300 + 600 * xx) * xx) * np.exp(-xx * 14), Q['t290'], .25)
# checklist
for tk in Q['checks']:
    xs = tt(.25); add(sfx, (np.sin(2 * np.pi * 1318 * xs) + .6 * np.sin(2 * np.pi * 1976 * xs) * (xs > .07)) * np.exp(-xs * 16), tk - .1, .12)
# casa própria: confete/fanfarra
xx = tt(1.8); add(sfx, sum(np.sin(2 * np.pi * mtof(n) * xx) for n in (72, 76, 79, 84)) * np.minimum(1, xx / .02) * np.exp(-xx * 2) * .25, Q['happy'] - .2, .3)
for k in range(12): xs = tt(.08); add(sfx, flt(noise(.08), 3000, 'high') * np.exp(-xs * 50), Q['happy'] - .2 + k * .06 + rng.random() * .04, .1)
# toque no seguir
xx = tt(.25); add(sfx, np.sin(2 * np.pi * 880 * xx) * np.exp(-xx * 25) + np.sin(2 * np.pi * 1320 * xx) * np.exp(-xx * 25) * (xx > .06), Q['tap'], .35)
# ducking e soma
e = flt(np.abs(voice), 4); e /= e.max() + 1e-9; duck = flt(1 - .6 * np.clip(e * 5, 0, 1), 2)
out = voice + mus * duck * .8 + amb + sfx * .9
fo = int(1.8 * SR); out[-fo:] *= np.linspace(1, 0, fo) ** 1.5
st = np.stack([out, out], 1); st /= np.abs(st).max() / .9
with wave.open('build/mix.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL)
