# Mixagem: vozes ElevenLabs + trilha leve sintetizada (marimba/pad) com ducking + efeitos
import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000; rng = np.random.default_rng(3)
Q = json.load(open('build/cues.json')); OFF = Q['off']; TOTAL = Q['total']; N = int(TOTAL * SR); x = np.arange(N) / SR
def flt(a, f, k='low', o=2): return sosfilt(butter(o, f, k, fs=SR, output='sos'), a).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def add(buf, s, t, g=1.0):
    i = int((t) * SR); s = s.astype(np.float32)
    if i < 0: s = s[-i:]; i = 0
    j = min(len(buf), i + len(s))
    if i < len(buf): buf[i:j] += s[:j - i] * g
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'build/voz.wav', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).copy()
voice = np.zeros(N, np.float32); add(voice, v * 1.6, OFF)
mus = np.zeros(N, np.float32); sfx = np.zeros(N, np.float32)
def marimba(m, d=.9): s = tt(d); f = mtof(m); return (np.sin(2*np.pi*f*s) + .25*np.sin(2*np.pi*f*4*s)*np.exp(-s*20)) * np.exp(-s*5) * (1 - np.exp(-s*400))
def pad(ms, d): s = tt(d); y = sum(np.sin(2*np.pi*mtof(m)*s) + .5*np.sin(2*np.pi*mtof(m)*1.004*s) for m in ms); env = np.minimum(1, np.minimum(s/.6, (d-s)/.8)); return flt(y*env, 1400)
# progressão C-Am-F-G (calma), 96 bpm; tensa (Am-F-Dm-E) entre o laudo e o diagnóstico; feliz no final
B = 60/96; prog_calm = [(48, [60,64,67]), (45, [57,60,64]), (41, [57,60,65]), (43, [59,62,67])]; prog_tense = [(45, [57,60,64]), (41, [57,60,65]), (38, [57,62,65]), (40, [56,59,64])]
cuts = Q['cuts']; t_lab = cuts[4] - 1.6 + OFF*0; t_diag = Q['stamp']; t_happy = Q['happy']
t = .3; bar = 0
while t < TOTAL - 1:
    tense = t_lab - 0 <= t < t_diag - .3; prog = prog_tense if tense else prog_calm; bass, ch = prog[bar % 4]
    add(mus, pad(ch, 4*B + .4), t, .05 if not tense else .07)
    add(mus, np.sin(2*np.pi*mtof(bass)*tt(4*B))*np.exp(-tt(4*B)*.6), t, .09)
    if not tense:
        pat = [0, 2, 1, 2, 0, 2, 1, 2] if t < t_happy else [0, 1, 2, 1, 2, 1, 0, 2]
        for k, n in enumerate(pat):
            if t >= t_happy or k % 2 == 0 or bar % 2: add(mus, marimba(ch[n] + 12), t + k*B/2, .05 if t < t_happy else .08)
    else:
        for k in range(4): add(mus, marimba(ch[0]+12, .5), t + k*B, .03)
    t += 4*B; bar += 1
# freeze: música some, só tique-taque
f0, f1 = Q['freeze']; gate = np.ones(N, np.float32); gate *= np.clip(1 - np.minimum((x - f0)/.3, (f1 + .2 - x)/.3).clip(0, 1), 0, 1)
mus *= gate
# ducking
e = np.abs(voice); e = flt(e, 4); duck = 1 - .6*np.clip(e/ (e.max()*.08 + 1e-9), 0, 1); mus *= flt(duck, 2)
mus *= np.clip(x/1.5, 0, 1) * np.clip((TOTAL - x)/1.2, 0, 1)
# efeitos
def pop(f=900, d=.12): s = tt(d); return np.sin(2*np.pi*(f + 900*s/d)*s) * np.exp(-s*35)
def whoosh(d=.5): s = tt(d); n = rng.standard_normal(len(s)).astype(np.float32); return flt(n, [400, 3000], 'band') * np.sin(np.pi*s/d)**2
def thump(): s = tt(.5); return (np.sin(2*np.pi*(90 - 40*s)*s) * np.exp(-s*12) * 1.5 + flt(rng.standard_normal(len(s)).astype(np.float32), 1500) * np.exp(-s*30))
def tick(): s = tt(.06); return flt(rng.standard_normal(len(s)).astype(np.float32), [2000, 6000], 'band') * np.exp(-s*90)
def squeak(d): s = tt(d); n = flt(rng.standard_normal(len(s)).astype(np.float32), [1800, 4500], 'band'); return n * (0.5 + 0.5*np.sin(2*np.pi*7*s)) * np.minimum(1, np.minimum(s/.05, (d-s)/.05))
def chime(ms, g=.5): out = np.zeros(int(1.6*SR), np.float32); [add(out, marimba(m+12, 1.4), i*.09, 1) for i, m in enumerate(ms)]; return out * g
for c in cuts[1:]: add(sfx, whoosh(), c - .25, .05)
s = tt(.35); add(sfx, flt(rng.standard_normal(len(s)).astype(np.float32), 500) * np.exp(-s*14), Q['door'], .25)  # porta
for k in range(7): add(sfx, flt(rng.standard_normal(int(.08*SR)).astype(np.float32), 900) * np.exp(-tt(.08)*40), Q['steps'][0] + k*.32, .25)
for i in range(6): add(sfx, pop(700 + i*80), Q['bottles'] + i*.09, .12)
add(sfx, pop(1300), Q['calc'] - .2, .12); add(sfx, whoosh(.6), Q['magnify'], .08)
for c in Q['chips']: add(sfx, pop(1000), c, .1)
add(sfx, flt(rng.standard_normal(int(.25*SR)).astype(np.float32), [1500, 5000], 'band') * np.exp(-tt(.25)*15), Q['calflip'], .15)
for c in Q['lab']: add(sfx, pop(600, .15), c - .1, .12)
add(sfx, chime([72, 76]), f0, .3)
k = f0 + .5
while k < f1: add(sfx, tick(), k, .5); k += .5
add(sfx, chime([79, 76, 72], .4), f1 - .05, .6)
add(sfx, pop(1200), Q['think'] - .2, .12)
for a, b in Q['marker']: add(sfx, squeak(b - a), a, .05)
add(sfx, thump(), Q['stamp'] - .2, .35)
for c in Q['why']: add(sfx, pop(900), c - .15, .1)
for a, b in Q['write']: add(sfx, squeak(b - a), a, .035)
add(sfx, pop(800), Q['cal2'] - .1, .12); add(sfx, chime([72, 76, 79, 84], .45), Q['happy'] + .3, .7); add(sfx, chime([67, 72, 76]), Q['final'], .5)
# risada leve? não — só um "sparkle" de alívio
add(sfx, chime([84, 88], .25), Q['relief'], .4)
out = voice + mus + sfx; out = np.tanh(out * 1.1) / 1.1; out *= .89 / (np.abs(out).max() + 1e-9)
with wave.open('build/mix.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
print('mix ok', TOTAL)
