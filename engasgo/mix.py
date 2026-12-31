import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(5)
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
tC, tR = Q['tense']; tF = Q['final']
def marimba(m, d=.9): s = tt(d); f = mtof(m); return (np.sin(2*np.pi*f*s) + .25*np.sin(2*np.pi*f*4*s)*np.exp(-s*20)) * np.exp(-s*5) * (1 - np.exp(-s*400))
def pad(ms, d): s = tt(d); y = sum(np.sin(2*np.pi*mtof(m)*s) + .5*np.sin(2*np.pi*mtof(m)*1.004*s) for m in ms); e = np.minimum(1, np.minimum(s/.5, (d-s)/.7)); return flt(y*e, 1500)
B = 60/100
# jantar: jazz leve (Dmaj7-Bm7) até o engasgo
for i, (r, ch) in enumerate([(50, [62, 66, 69, 73]), (47, [62, 66, 69, 71])] * 2):
    t0 = .2 + i * 4 * B
    if t0 > tC: break
    add(mus, pad(ch, 4 * B + .3), t0, .04)
    for k in range(8): add(mus, marimba(ch[k % 4] + 12, .6), t0 + k * B / 2, .035)
mus *= np.where(x < tC, 1, np.clip(1 - (x - tC) / .15, 0, 1)).astype(np.float32)
# tensão: drone grave + pulso cardíaco acelerando até o alívio
dr = np.zeros(N, np.float32)
for m, g in [(38, .5), (45, .3), (51, .18)]: dr += np.sin(2*np.pi*mtof(m)*x + .4*np.sin(2*np.pi*.3*x)) * g
mus += flt(dr, 700) * env(tC, tR + .2, .3, .15) * .06 * (0.6 + 0.4 * np.clip((x - tC) / (tR - tC), 0, 1))
t = tC + .1
while t < tR:
    bpm = 90 + 60 * (t - tC) / (tR - tC); s = tt(.25); hb = np.sin(2*np.pi*55*s) * np.exp(-s*25)
    add(mus, hb, t, .35); add(mus, hb, t + .22, .22); t += 60 / bpm
# alívio e final: acordes quentes
for i, ch in enumerate([[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]] * 4):
    t0 = tR + .3 + i * 4 * B
    if t0 > TOTAL - 1: break
    add(mus, pad(ch, 4 * B + .3), t0, .045)
    if t0 > tF - 1: [add(mus, marimba(ch[k % 4] + 12, .7), t0 + k * B / 2, .04) for k in range(8)]
e = flt(np.abs(voice), 4); duck = 1 - .55 * np.clip(e / (e.max() * .08 + 1e-9), 0, 1); mus *= flt(duck, 2)
mus *= np.clip(x / 1, 0, 1) * np.clip((TOTAL - x) / 1.2, 0, 1)
# efeitos
def clink(f): s = tt(.6); return (np.sin(2*np.pi*f*s) + .6*np.sin(2*np.pi*f*2.76*s)) * np.exp(-s*9)
for k, f in enumerate([2400, 3100, 2700]): add(sfx, clink(f), .5 + k * .45, .06)
add(sfx, flt(nz(.5), [300, 2500], 'band') * np.exp(-tt(.5)*6), tC, .25)               # garfo cai / gasp
s = tt(.35); add(sfx, clink(1800)[:len(s)] * np.exp(-s*4), tC + .05, .12)
add(sfx, flt(nz(.4), 400) * np.exp(-tt(.4)*10), tC + .55, .35)                    # cadeira arrasta
s = tt(.12); thump = lambda: np.sin(2*np.pi*(110 - 40*s/.12)*s) * np.exp(-s*30) + flt(nz(.12), 2500) * np.exp(-s*45) * .6
for a in Q['slaps']: add(sfx, thump(), a + .08, .55)
s2 = tt(.2); push = lambda: np.sin(2*np.pi*70*s2) * np.exp(-s2*14) + flt(rng.standard_normal(len(s2)).astype(np.float32), 600) * np.exp(-s2*20) * .5
for a in Q['thrusts']: add(sfx, push(), a, .5)
for k, f in enumerate([(697, 1209), (697, 1336), (852, 1209)]): s = tt(.14); add(sfx, (np.sin(2*np.pi*f[0]*s) + np.sin(2*np.pi*f[1]*s)) * .5, Q['phone'] - .1 + k * .2, .08)   # 1-9-2 (DTMF aproximado)
s = tt(.18); add(sfx, np.sin(2*np.pi*(500 + 1500*s/.18)*s) * np.exp(-s*12), tR, .25)   # pop do objeto
s = tt(.3); add(sfx, flt(nz(.3), 900) * np.exp(-s*20), tR + 1.05, .3)                    # cai no chão
def ding(m): return marimba(m + 12, 1.2)
for a in Q['cards']: add(sfx, ding(76), a - .1, .12)
add(sfx, flt(nz(.4), [200, 900], 'band') * np.exp(-tt(.4)*8), Q['grave'] - .05, .5)
add(sfx, flt(nz(.4), [200, 900], 'band') * np.exp(-tt(.4)*8), Q['cross'] - .05, .4)
for k, m in enumerate([72, 76, 79, 84]): add(sfx, ding(m), tR + .5 + k * .1, .12)
for c in Q['cuts'][1:]: s = tt(.45); add(sfx, flt(nz(.45), [400, 3000], 'band') * np.sin(np.pi*s/.45)**2, c - .2, .04)
out = voice + mus + sfx; out = np.tanh(out * 1.1) / 1.1; out *= .89 / (np.abs(out).max() + 1e-9)
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL)
