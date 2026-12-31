# Mix do reel mpox dramatizado: voz + trilha sintetizada + efeitos (tudo gerado aqui, sem samples de terceiros)
import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(7)
Q = json.load(open('build/cues.json')); OFF = Q['off']; TOTAL = Q['total']; N = int(TOTAL * SR); x = np.arange(N) / SR
C = Q['cuts']; T1, T2, TR3, T3, tV = C[0], C[1], C[2], C[3], C[4]; T5 = C[-1]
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
voice = np.zeros(N, np.float32); add(voice, v * 1.5, OFF)
mus = np.zeros(N, np.float32); sfx = np.zeros(N, np.float32)
def pad(ms, d): s = tt(d); y = sum(np.sin(2*np.pi*mtof(m)*s) + .5*np.sin(2*np.pi*mtof(m)*1.005*s) for m in ms); e = np.minimum(1, np.minimum(s/.6, (d-s)/.8)); return flt(y*e, 1400)
def pluck(m, d=.7): s = tt(d); f = mtof(m); return (np.sin(2*np.pi*f*s) + .3*np.sin(2*np.pi*f*3*s)*np.exp(-s*25)) * np.exp(-s*6) * (1 - np.exp(-s*500))
def kick(): s = tt(.3); return np.sin(2*np.pi*(50 + 90*np.exp(-s*30))*s) * np.exp(-s*9)
def hat(): return flt(nz(.05), 7000, 'high') * np.exp(-tt(.05)*80)
def clap(): s = tt(.18); return flt(nz(.18), [900, 4000], 'band') * np.exp(-s*22)
# 1) noite: pad misterioso + grilos
B = 60/80; t = 0
while t < T1: add(mus, pad([57, 60, 64, 71] if int(t/(4*B)) % 2 == 0 else [53, 57, 60, 67], 4*B + .4), t, .03); t += 4*B
for k in range(int(T1 / .9)): s = tt(.06); add(sfx, np.sin(2*np.pi*4300*s) * np.sin(np.pi*s/.06), .4 + k*.9 + .03*np.sin(k), .012)
s = tt(.5); add(sfx, np.sin(2*np.pi*(70 - 30*s)*s) * np.exp(-s*10), Q['stamp'] - .05, .3)  # impacto "2 dias depois"
# 2) mal-estar: drone grave + batimento
dr = sum(np.sin(2*np.pi*mtof(m)*x + .5*np.sin(2*np.pi*.2*x)) * g for m, g in [(40, .5), (47, .3), (52, .2)])
mus += flt(dr, 600) * env(T1 + .9, T2 + .4, 1.0, .6) * .05
t = T1 + 1.2
while t < T2: s = tt(.25); hb = np.sin(2*np.pi*55*s) * np.exp(-s*25); add(mus, hb, t, .2); add(mus, hb, t + .22, .13); t += 60/84
# 3) consulta: pad suave que vira tensão
t = T2
while t < TR3: add(mus, pad([55, 58, 62, 69], 3.2), t, .03); t += 3
s = tt(2.0); rise = flt(nz(2.0), 2500) * (s / 2.0) ** 2; add(sfx, rise, Q['boom'] - 2.0, .05)
# 4) "MPOX?!": impacto + reverb grave
s = tt(1.6); add(sfx, (np.sin(2*np.pi*(45 + 40*np.exp(-s*8))*s) * np.exp(-s*3) + flt(nz(1.6), 900) * np.exp(-s*6)), Q['boom'] - .02, .45)
s = tt(.12); add(sfx, flt(nz(.12), 5000, 'high') * np.exp(-s*30), Q['boom'] - .02, .2)
# 5) info + final: groove leve (pop/lo-fi) em 100 bpm
B = 60/100; prog = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]]; bass = [36, 33, 29, 31]; mel = [72, 76, 79, 76, 74, 72, 71, 74]
t = T3 + .1; i = 0
while t < TOTAL - .6:
    ch = prog[i % 4]; add(mus, pad(ch, 4*B + .3), t, .022)
    for k in range(4):
        add(mus, kick(), t + k*B, .14 if k % 2 == 0 else .0); add(mus, clap(), t + k*B, .06 if k % 2 == 1 else 0)
        add(mus, hat(), t + k*B + B/2, .05); add(mus, hat(), t + k*B, .03)
        s = tt(B*.9); add(mus, np.sin(2*np.pi*mtof(bass[i % 4])*s) * np.exp(-s*3), t + k*B, .09)
    for k in range(8): add(mus, pluck(mel[(k + i*3) % 8] if k % 3 != 2 else ch[k % 4] + 12, .5), t + k*B/2, .022)
    t += 4*B; i += 1
mus *= np.clip((x - T3) / .3 + (x < T3 - .5), 0, 1).astype(np.float32) * np.clip((TOTAL - x) / 1.4, 0, 1).astype(np.float32)
# ducking pela voz
e = flt(np.abs(voice), 4); duck = 1 - .6 * np.clip(e / (e.max() * .08 + 1e-9), 0, 1); mus *= flt(duck, 2)
# whoosh nos cortes
for c in C:
    s = tt(.5); add(sfx, flt(nz(.5), [500, 4000], 'band') * np.sin(np.pi*s/.5)**2, c - .25, .05)
def pop(f=800, d=.11): s = tt(d); return np.sin(2*np.pi*(f + 1200*s/d)*s) * np.exp(-s*40)
for k, c in enumerate(C[4:-1]): add(sfx, pop(700 + 120*(k % 3)), c + .3, .08)
for k, m in enumerate([72, 76, 79, 84]): add(sfx, pluck(m + 12, .9), Q['cta'] - .3 + k*.09, .05)
out = voice + mus + sfx; out = np.tanh(out * 1.1) / 1.1; out *= .89 / (np.abs(out).max() + 1e-9)
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('mix ok', round(TOTAL, 2))
