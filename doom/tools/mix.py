# Trilha procedural (pads orquestrais em ré menor + percussão) + efeitos sonoros + narração → build/mix.wav
import json, os, subprocess, numpy as np
D = os.path.dirname(os.path.abspath(__file__)) + '/..'
TL = json.load(open(D + '/build/timeline.json'))
SR = 44100; N = int((TL['total'] + 1) * SR)
rng = np.random.default_rng(7)
mus = np.zeros((N, 2), np.float32); sfx = np.zeros((N, 2), np.float32); voice = np.zeros((N, 2), np.float32)

def lp(x, a):  # filtro passa-baixa de 1 polo, aplicado em blocos (rápido o suficiente)
    y = np.empty_like(x); s = 0.0
    from itertools import accumulate
    # implementação vetorizada via scipy ausente: usa convolução exponencial truncada
    k = int(min(4000, max(8, 4 / max(a, 1e-4)))); h = a * (1 - a) ** np.arange(k); return np.convolve(x, h, mode='same').astype(np.float32)
def env(n, att, rel):
    e = np.ones(n, np.float32); a = int(att * SR); r = int(rel * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e
def add(buf, t, sig, gain=1.0, pan=0.0):
    i = int(t * SR);
    if i >= N: return
    sig = sig[:N - i]
    if sig.ndim == 1: sig = np.stack([sig * (1 - max(0, pan)), sig * (1 + min(0, pan))], 1)
    buf[i:i + len(sig)] += sig * gain
def saw_pad(freq, dur, bright=.3):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n, np.float32)
    for det in (-.12, 0, .11):
        f = freq * 2 ** (det / 12); ph = (t * f) % 1; out += (2 * ph - 1) * .33
    out += np.sin(2 * np.pi * freq / 2 * t) * .5
    return lp(out, bright * .08) * env(n, min(1.5, dur * .3), min(1.8, dur * .35))
def note(n): return 440 * 2 ** ((n - 69) / 12)

# acordes por clima (MIDI)
Dm, Bb, Gm, A, F, C, Eb, Cm = [50, 57, 62, 65], [46, 58, 62, 65], [43, 55, 62, 67], [45, 57, 61, 64], [41, 57, 60, 65], [48, 55, 60, 64], [51, 58, 63, 67], [48, 55, 63, 67]
MOODS = {
    'epic': [Dm, Bb, Gm, A], 'warm': [F, C, Dm, Bb], 'sad': [Dm, Gm, Bb, A], 'tense': [Dm, Eb, Dm, Cm], 'wonder': [Dm, F, Bb, C], 'light': [F, Bb, C, F],
}
SCENE_MOOD = {'s01': 'epic', 's02': 'epic', 's03': 'epic', 'TITLE': 'epic', 's04': 'light', 's05': 'light', 's06': 'light', 's07': 'light', 's08': 'warm', 's09': 'sad', 's10': 'tense', 's11': 'tense', 's12': 'sad', 's13': 'tense', 's14': 'sad', 's15': 'sad', 's16': 'sad', 's17': 'tense', 's18': 'wonder', 's19': 'wonder', 's20': 'light', 's21': 'light', 's22': 'light', 's23': 'light', 's24': 'light', 's25': 'wonder', 's26': 'tense', 's27': 'tense', 's28': 'tense', 's29': 'tense', 's30': 'sad', 's31': 'sad', 's32': 'wonder', 's33': 'tense', 's34': 'epic', 's35': 'epic', 's36': 'epic', 's37': 'epic', 's38': 'light', 's39': 'light', 's40': 'wonder', 's41': 'epic', 's42': 'epic', 's43': 'epic'}
# agrupa planos consecutivos de mesmo clima em blocos musicais
blocks = []
for it in TL['items']:
    m = SCENE_MOOD.get(it['id'])
    if it['kind'] == 'card' and it['id'] != 'TITLE': blocks.append(['card', it['start'], it['end']]); continue
    if blocks and blocks[-1][0] == m and abs(blocks[-1][2] - it['start']) < .01: blocks[-1][2] = it['end']
    else: blocks.append([m, it['start'], it['end']])
BAR = 2.6
for m, a, b in blocks:
    if m == 'card':
        n = int((b - a) * SR); t = np.arange(n) / SR
        boom = np.sin(2 * np.pi * 55 * t * (1 - t * .1)) * np.exp(-t * 2.5) * .9; add(mus, a + .05, boom, .55)
        continue
    chords = MOODS[m]; t = a; k = 0
    while t < b - .2:
        d = min(BAR + .9, b - t + .6); ch = chords[k % len(chords)]
        for j, nn in enumerate(ch): add(mus, t, saw_pad(note(nn), d, .25 if m in ('sad', 'tense') else .4), .055 if j else .08, pan=(j - 1.5) * .25)
        if m in ('epic', 'tense'):  # tímpanos/pulso
            for q in range(4 if m == 'tense' else 2):
                tt = t + q * BAR / (4 if m == 'tense' else 2); nb = int(.6 * SR); x = np.arange(nb) / SR
                hit = (np.sin(2 * np.pi * note(ch[0] - 12) * x) * np.exp(-x * 7) + rng.normal(0, .2, nb) * np.exp(-x * 30)) * (.35 if q == 0 else .2)
                add(mus, tt, hit.astype(np.float32), .5)
        if m in ('light', 'wonder', 'warm'):  # arpejo suave (celesta)
            for q in range(8):
                nn = ch[(q * 3) % 4] + 12 + (12 if m == 'wonder' and q % 2 else 0); nb = int(.7 * SR); x = np.arange(nb) / SR
                pl = (np.sin(2 * np.pi * note(nn) * x) + .3 * np.sin(4 * np.pi * note(nn) * x)) * np.exp(-x * 5)
                add(mus, t + q * BAR / 8, pl.astype(np.float32), .05, pan=.4 * np.sin(q))
        t += BAR; k += 1

def noise(n): return rng.normal(0, 1, n).astype(np.float32)
it_by = {i['id']: i for i in TL['items']}
def span(*ids): return it_by[ids[0]]['start'], it_by[ids[-1]]['end']
# vento (montanhas)
a, b = span('s13', 's14'); n = int((b - a) * SR); w = lp(noise(n), .02) * (1 + .5 * np.sin(np.arange(n) / SR * 1.3)) * env(n, 1, 1); add(sfx, a, w, .9)
a, b = span('s15', 's17'); n = int((b - a) * SR); add(sfx, a, lp(noise(n), .01) * env(n, 1, 1), .35)
a, b = span('s31', 's31'); n = int((b - a) * SR); add(sfx, a, lp(noise(n), .015) * env(n, 1, 1), .4)
# fogueira / fornalha / tochas
def crackle(a, b, g):
    n = int((b - a) * SR); x = lp(noise(n), .05) * .3
    for _ in range(int((b - a) * 9)): i = rng.integers(0, n - 400); x[i:i + 300] += noise(300) * np.exp(-np.arange(300) / 40) * rng.uniform(.3, 1)
    add(sfx, a, x * env(n, .5, .5), g)
crackle(*span('s08', 's09'), .35); crackle(*span('s20', 's21'), .2); crackle(*span('s32', 's34'), .4); crackle(*span('s01', 's03'), .12); crackle(*span('s41', 's43'), .12)
# zumbido da máquina e alarme
a, b = span('s25', 's29'); n = int((b - a) * SR); x = np.arange(n) / SR; hum = (np.sin(2 * np.pi * 60 * x) * .5 + np.sin(2 * np.pi * 120 * x) * .25) * env(n, .8, .2); add(sfx, a, hum.astype(np.float32), .12)
s29 = it_by['s29']; on = s29['start'] + 1.2; boom_t = s29['end'] - .35
n = int((boom_t - on) * SR); x = np.arange(n) / SR; rise = np.sin(2 * np.pi * np.cumsum(80 + 700 * (x / x[-1]) ** 2) / SR) * (x / x[-1]) * .5; add(sfx, on, rise.astype(np.float32), .35)
for k in range(int((boom_t - on) / .5)): nb = int(.25 * SR); xx = np.arange(nb) / SR; add(sfx, on + k * .5, (np.sign(np.sin(2 * np.pi * 880 * xx)) * .2 * env(nb, .01, .05)).astype(np.float32), .25)
add(sfx, s29['start'] + 1.0, (noise(int(.08 * SR)) * np.exp(-np.arange(int(.08 * SR)) / 300)).astype(np.float32), .5)  # clique da alavanca
# explosão
n = int(4 * SR); x = np.arange(n) / SR; ex = (lp(noise(n), .03) * 3 * np.exp(-x * 1.2) + np.sin(2 * np.pi * 40 * x * (1 - x * .15)) * np.exp(-x * 2) * 1.2 + noise(n) * np.exp(-x * 9) * .6)
add(sfx, boom_t, ex.astype(np.float32), .9); add(sfx, it_by['s30']['start'], lp(noise(int(6 * SR)), .01) * env(int(6 * SR), .2, 3) * .5, .5)
# transformação: impacto metálico
t34 = it_by['s34']['start']; n = int(3 * SR); x = np.arange(n) / SR
clang = sum(np.sin(2 * np.pi * f * x) * np.exp(-x * d) for f, d in [(180, 1.2), (412, 1.8), (733, 2.6), (1190, 3.5)]) * .4 + np.sin(2 * np.pi * 45 * x) * np.exp(-x * 1.5)
add(sfx, t34, clang.astype(np.float32), .6)
# baú mágico (brilho)
t18 = it_by['s18']['start'] + 3.2; n = int(3 * SR); x = np.arange(n) / SR; sh = sum(np.sin(2 * np.pi * f * x) * np.exp(-x * 1.5) for f in (1318, 1760, 2093, 2637)) * .12 * env(n, .3, 1); add(sfx, t18, sh.astype(np.float32), .6)
# whoosh nos cartões
for it in TL['items']:
    if it['kind'] == 'card': n = int(1.0 * SR); x = np.arange(n) / SR; wh = lp(noise(n), .05) * np.sin(np.pi * x / x[-1]) ** 2; add(sfx, it['start'] - .2, wh, .5)

# narração
for it in TL['items']:
    if it['kind'] != 'seg' or it.get('missing'): continue
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f"{D}/audio/{it['id']}.mp3", '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).copy()
    if it['spk'] != 'N':  # personagens: um leve eco de ambiente
        rev = np.zeros_like(v);
        for dl, g in ((.045, .25), (.09, .15), (.15, .08)): d = int(dl * SR); rev[d:] += v[:-d] * g
        v = v + rev
    pk = np.max(np.abs(v)) + 1e-6; v = v / pk * .85
    add(voice, it['a0'], v)
# ducking da música sob a voz
venv = lp(np.abs(voice[:, 0]), .0005) * 4; duck = 1 - np.clip(venv, 0, 1) * .55
mix = mus * duck[:, None] * .9 + sfx * .55 + voice
mix = np.tanh(mix * 1.1) * .92
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
import wave
with wave.open(D + '/build/mix.wav', 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(pcm.tobytes())
print('mix ok', TL['total'])
