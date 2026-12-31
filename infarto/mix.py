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
B = 60/92
calm = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
t = .2; i = 0
while t < t0 - .2: ch = calm[i % 4]; add(mus, pad(ch, 4*B + .3), t, .04); [add(mus, marimba(ch[k % 3] + 12, .6), t + k*B, .03) for k in range(4)]; t += 4*B; i += 1
mus *= np.clip((t0 + .3 - x) / .6, 0, 1).astype(np.float32)
# tensão: drone grave + coração
dr = np.zeros(N, np.float32)
for m, g in [(40, .5), (47, .3), (52, .2)]: dr += np.sin(2*np.pi*mtof(m)*x + .4*np.sin(2*np.pi*.25*x)) * g
mus += flt(dr, 700) * env(t0, t1, 1.5, 1.2) * .055
t = t0 + .5
while t < t1 - .5:
    if not (f0 < t < f1): s = tt(.25); hb = np.sin(2*np.pi*55*s) * np.exp(-s*25); add(mus, hb, t, .25); add(mus, hb, t + .22, .16)
    t += 60 / 84
# monitor: bipes durante a pausa do ECG
k = f0
while k < f1: s = tt(.12); add(sfx, np.sin(2*np.pi*1000*s) * np.exp(-s*20), k, .1); k += .75
# final caloroso
t = tH; i = 0
while t < TOTAL - 1: ch = calm[i % 4]; add(mus, pad(ch, 4*B + .3), t, .045); [add(mus, marimba(ch[j % 3] + 12, .7), t + j*B/2, .035) for j in range(8)]; t += 4*B; i += 1
e = flt(np.abs(voice), 4); duck = 1 - .55 * np.clip(e / (e.max() * .08 + 1e-9), 0, 1); mus *= flt(duck, 2)
mus *= np.clip(x, 0, 1) * np.clip((TOTAL - x) / 1.2, 0, 1)
def pop(f=900, d=.12): s = tt(d); return np.sin(2*np.pi*(f + 900*s/d)*s) * np.exp(-s*35)
def ding(m): return marimba(m + 12, 1.2)
for k in range(6): add(sfx, flt(nz(.08), 900) * np.exp(-tt(.08)*40), .3 + k * .36, .22)
for a in Q['symptoms'] + Q['risk'] + Q['atyp']: add(sfx, pop(900), a - .1, .1)
s = tt(1.2); add(sfx, np.sin(2*np.pi*55*s) * np.exp(-s*3) * .8, Q['heart'] - .2, .3)
a, b = Q['print']; s = tt(b - a); add(sfx, flt(nz(b - a), [1500, 5000], 'band') * (0.6 + .4*np.sign(np.sin(2*np.pi*14*s))), a, .04)
add(sfx, ding(76), f0, .14); add(sfx, ding(79), f1 - .05, .14)
for h in Q['hl']: add(sfx, pop(600, .2), h - .05, .12)
s = tt(.5); add(sfx, np.sin(2*np.pi*(90 - 40*s)*s) * np.exp(-s*12) * 1.5 + flt(nz(.5), 1500) * np.exp(-s*30), Q['stamp'] - .2, .35)
for c in Q['checks']: add(sfx, ding(84), c - .1, .1)
a, b = Q['siren']; s = tt(b - a); f = 700 + 250 * np.sign(np.sin(2*np.pi*1.3*s)); sir = np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*s/(b - a)); add(sfx, flt(sir, 2500), a, .07)
for c in Q['cuts'][1:]: s = tt(.45); add(sfx, flt(nz(.45), [400, 3000], 'band') * np.sin(np.pi*s/.45)**2, c - .2, .04)
for k, m in enumerate([72, 76, 79, 84]): add(sfx, ding(m), tF + k * .1, .1)
out = voice + mus + sfx; out = np.tanh(out * 1.1) / 1.1; out *= .89 / (np.abs(out).max() + 1e-9)
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL)
