import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(9)
Q = json.load(open('build/cues.json')); OFF = Q['off']; TOTAL = Q['total']; N = int(TOTAL * SR); x = np.arange(N) / SR
def flt(a, f, k='low', o=2): return sosfilt(butter(o, f, k, fs=SR, output='sos'), np.asarray(a, np.float32)).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def nz(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def add(buf, s, t, g=1.0):
    i = int(t * SR); s = np.asarray(s, np.float32)
    if i < 0: s = s[-i:]; i = 0
    j = min(len(buf), i + len(s))
    if i < len(buf): buf[i:j] += s[:j - i] * g
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(a, b, fi=.4, fo=.4): return np.clip(np.minimum((x - a) / fi, (b - x) / fo), 0, 1).astype(np.float32)
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'build/voz.wav', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
voice = np.zeros(N, np.float32); add(voice, v * 1.6, OFF)
mus = np.zeros(N, np.float32); sfx = np.zeros(N, np.float32)
t0, t1 = Q['tense']; tH = Q['happy']; tF = Q['final']; f0, f1 = Q['freeze']
def marimba(m, d=.9): s = tt(d); f = mtof(m); return (np.sin(2*np.pi*f*s) + .25*np.sin(2*np.pi*f*4*s)*np.exp(-s*20)) * np.exp(-s*5) * (1 - np.exp(-s*400))
def pad(ms, d): s = tt(d); y = sum(np.sin(2*np.pi*mtof(m)*s) + .5*np.sin(2*np.pi*mtof(m)*1.004*s) for m in ms); e = np.minimum(1, np.minimum(s/.5, (d-s)/.7)); return flt(y*e, 1500)
B = 60/96
calm = [[62, 65, 69], [58, 62, 65], [60, 64, 67], [57, 60, 64]]
t = .2; i = 0
while t < t0 - .2: ch = calm[i % 4]; add(mus, pad(ch, 4*B + .3), t, .035); [add(mus, marimba(ch[k % 3] + 12, .6), t + k*B, .03) for k in range(4)]; t += 4*B; i += 1
mus *= np.clip((t0 + .3 - x) / .6, 0, 1).astype(np.float32)
# trânsito ao fundo (rua)
traf = flt(rng.standard_normal(N).astype(np.float32), 400) * (0.6 + 0.4*np.sin(2*np.pi*.07*x)).astype(np.float32)
street_env = np.clip(np.minimum(x / 1.0, (Q['cuts'][3] - x) / .5), 0, 1) + np.clip(np.minimum((x - Q['cuts'][4]) / .5, (tH - .2 - x) / .5), 0, 1) + np.clip((x - tH - .5) / .8, 0, 1) * np.clip((tF - x) / .8, 0, 1)
mus += traf * street_env.astype(np.float32) * .05
for k in range(4): s = tt(.5); add(sfx, flt(nz(.5), [300, 1200], 'band') * np.sin(np.pi*s/.5), 4 + k * 13.3, .03)
dr = np.zeros(N, np.float32)
for m, g in [(38, .5), (45, .3), (50, .2)]: dr += np.sin(2*np.pi*mtof(m)*x + .4*np.sin(2*np.pi*.25*x)) * g
mus += flt(dr, 700) * env(t0, t1, 1.5, 1.2) * .05
t = t0 + .5
while t < t1 - .5:
    if not (f0 < t < f1): s = tt(.25); hb = np.sin(2*np.pi*55*s) * np.exp(-s*25); add(mus, hb, t, .22); add(mus, hb, t + .22, .14)
    t += 60 / 92
k = f0
while k < f1: s = tt(.12); add(sfx, np.sin(2*np.pi*1000*s) * np.exp(-s*20), k, .1); k += .75
t = tH; i = 0
while t < TOTAL - 1: ch = calm[i % 4]; add(mus, pad(ch, 4*B + .3), t, .045); [add(mus, marimba(ch[j % 3] + 12, .7), t + j*B/2, .035) for j in range(8)]; t += 4*B; i += 1
e = flt(np.abs(voice), 4); duck = 1 - .55 * np.clip(e / (e.max() * .08 + 1e-9), 0, 1); mus *= flt(duck, 2)
mus *= np.clip(x, 0, 1) * np.clip((TOTAL - x) / 1.2, 0, 1)
def pop(f=900, d=.12): s = tt(d); return np.sin(2*np.pi*(f + 900*s/d)*s) * np.exp(-s*35)
def ding(m): return marimba(m + 12, 1.2)
for k in range(6): add(sfx, flt(nz(.08), 900) * np.exp(-tt(.08)*40), .3 + k * .36, .2)
for a in Q['pops']: add(sfx, pop(900), a - .1, .1)
s = tt(.35); add(sfx, flt(nz(.35), 3000, 'high') * np.exp(-s*8), Q['cross'], .08)
s = tt(1.2); add(sfx, np.sin(2*np.pi*55*s) * np.exp(-s*3) * .8, Q['q'] - .2, .3)
add(sfx, ding(76), f0, .14); add(sfx, ding(79), f1 - .05, .14)
s = tt(.5); add(sfx, np.sin(2*np.pi*(90 - 40*s)*s) * np.exp(-s*12) * 1.5 + flt(nz(.5), 1500) * np.exp(-s*30), Q['stamp'] - .2, .35)
for j, f in enumerate([1336, 1209, 1477]): s = tt(.12); add(sfx, (np.sin(2*np.pi*f*s) + np.sin(2*np.pi*697*s)) * .5, Q['dial'] + j * .18, .05)
for c in Q['checks']: add(sfx, ding(84), c - .1, .1)
a, b = Q['siren']; s = tt(b - a); f = 700 + 250 * np.sign(np.sin(2*np.pi*1.3*s)); sir = np.sin(2*np.pi*np.cumsum(f)/SR) * np.minimum(1, np.minimum(s/.6, (b - a - s)/.8)); add(sfx, flt(sir, 2500), a, .06)
for c in Q['cuts'][1:]: s = tt(.45); add(sfx, flt(nz(.45), [400, 3000], 'band') * np.sin(np.pi*s/.45)**2, c - .2, .04)
for k, m in enumerate([72, 76, 79, 84]): add(sfx, ding(m), tF + k * .1, .1)
out = voice + mus + sfx; out = np.tanh(out * 1.1) / 1.1; out *= .89 / (np.abs(out).max() + 1e-9)
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL)
