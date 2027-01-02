# Mix do reel ABCDE: voz + trilha sintetizada + sons de monitor (tudo gerado aqui, sem samples de terceiros)
import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(3)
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
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'build/voz.wav', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
voice = np.zeros(N, np.float32); add(voice, v * 1.35, OFF)
mus = np.zeros(N, np.float32); sfx = np.zeros(N, np.float32)
def pad(ms, d): s = tt(d); y = sum(np.sin(2*np.pi*mtof(m)*s) + .5*np.sin(2*np.pi*mtof(m)*1.006*s) for m in ms); e = np.minimum(1, np.minimum(s/.5, (d-s)/.6)); return flt(y*e, 1200)
def kick(): s = tt(.35); return np.sin(2*np.pi*(48 + 110*np.exp(-s*28))*s) * np.exp(-s*8)
def hat(): return flt(nz(.05), 8000, 'high') * np.exp(-tt(.05)*90)
def pluck(m, d=.5): s = tt(d); f = mtof(m); return (np.sin(2*np.pi*f*s) + .25*np.sin(2*np.pi*f*2*s)) * np.exp(-s*8) * (1 - np.exp(-s*600))
# trilha tensa: pulso em semicolcheias + pad menor; vira resolução no final
B = 60/112; prog = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]]; bass = [33, 29, 31, 28]
t = .3; i = 0; cta = Q['cta']
while t < TOTAL - .5:
    calm = t >= cta - .2
    ch = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]][i % 4] if calm else prog[i % 4]
    add(mus, pad(ch, 4*B + .3), t, .022)
    for k in range(16):
        s = tt(.12); add(mus, np.sin(2*np.pi*mtof((bass[i % 4] if not calm else [36, 33, 29, 31][i % 4]) + 12)*s) * np.exp(-s*18), t + k*B/4, .05 if k % 2 == 0 else .025)
    for k in range(4): add(mus, kick(), t + k*B, .07 if not calm else .05)
    for k in range(8): add(mus, hat(), t + k*B/2 + B/4, .02)
    if calm:
        for k in range(8): add(mus, pluck(ch[[0, 1, 2, 3, 2, 1, 2, 3][k]] + 24), t + k*B/2, .025)
    t += 4*B; i += 1
mus *= np.clip(x / 1.2, 0, 1).astype(np.float32) * np.clip((TOTAL - x) / 1.5, 0, 1).astype(np.float32)
e = flt(np.abs(voice), 4); duck = 1 - .55 * np.clip(e / (e.max() * .08 + 1e-9), 0, 1); mus *= flt(duck, 2)
# bip do monitor a cada batimento (tom cai quando a saturação está baixa)
al = Q['alarm']
def inAl(t): return any(a <= t <= b for a, b in al)
for b in Q['beats']:
    if b > TOTAL - 2.5: break
    s = tt(.09); f = 880 if inAl(b) else 1046; add(sfx, np.sin(2*np.pi*f*s) * np.minimum(1, s/.004) * np.exp(-s*30), b, .045)
# alarme de monitor (tríade) nos períodos críticos
for a, b in al:
    t = a + .6
    while t < b:
        for k, f in enumerate([988, 784, 988]): s = tt(.13); add(sfx, np.sin(2*np.pi*f*s) * np.sin(np.pi*s/.13), t + k*.16, .028)
        t += 2.6
# impacto + glitch em cada letra
for c in Q['slams']:
    s = tt(1.2); add(sfx, np.sin(2*np.pi*(44 + 60*np.exp(-s*9))*s) * np.exp(-s*3.5), c - .02, .35)
    add(sfx, flt(nz(.16), 3000, 'high') * np.exp(-tt(.16)*25), c - .02, .12)
    s = tt(.6); add(sfx, flt(nz(.6), [400, 3500], 'band') * (s/.6)**2, c - .62, .05)
for g in Q['glitch']:
    s = tt(.25); add(sfx, np.sign(np.sin(2*np.pi*80*s)) * flt(nz(.25), 2000) * np.exp(-s*12), g, .05)
def pop(f=900, d=.1): s = tt(d); return np.sin(2*np.pi*(f + 900*s/d)*s) * np.exp(-s*45)
for k, c in enumerate(Q['chips']): add(sfx, pop(1200 + 90*(k % 4)), c + .02, .03)
for k, c in enumerate(Q['pop']): add(sfx, pop(700 + 100*(k % 3), .13), c, .06)
s = tt(1.5); add(sfx, flt(nz(1.5), 1500) * np.exp(-s*1.5) * np.minimum(1, s/.5), Q['o2'], .05)  # sopro do O2
for k, m in enumerate([72, 76, 79, 84]): add(sfx, pluck(m + 12, .9), cta - .2 + k*.09, .05)
out = voice + mus + sfx; out = np.tanh(out * 1.1) / 1.1; out *= .89 / (np.abs(out).max() + 1e-9)
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('mix ok', round(TOTAL, 2))
