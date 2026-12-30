# Monta a narração (ElevenLabs: narrador Brian + Júlia) → build/voz.wav + words.json + segs.json
import json, subprocess, wave, numpy as np
SR = 44100
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
def parse(s): return [(a, float(b), float(c)) for a, b, c in (l.rsplit(' ', 2) for l in s.strip().split('\n'))]
NARR = parse("""Espera! .142 .68
Vai .933 .96
financiar 1.04 1.36
pelo 1.44 1.6
Minha 1.64 1.76
Casa, 1.84 2.027
Minha 2.053 2.16
Vida? 2.24 2.68
Segunda-feira, 2.88 3.48
dia 3.52 3.76
4 3.8 4
de 4.08 4.16
janeiro, 4.24 4.68
as 4.72 4.88
regras 4.96 5.28
mudam. 5.36 5.94
Os 6.06 6.08
juros 6.12 6.48
caem. 6.56 7.093
Na 7.147 7.2
faixa 7.24 7.52
3, 7.6 7.88
de 7.92 8
8,16% 8.08 9.0
para 9.05 9.44
7,5% 9.52 10.32
ao 10.36 10.6
ano. 10.65 11.4
Na 11.44 11.52
faixa 11.56 11.76
4, 11.84 12.28
a 12.32 12.36
da 12.4 12.48
classe 12.52 12.72
média, 12.8 13.333
de 13.387 13.44
10% 13.52 13.76
para 13.92 14.08
9%. 14.12 15.209
Parece 15.271 15.6
pouco? 15.653 16.293
Num 16.347 16.4
financiamento 16.44 16.96
de 17 17.04
R$ 17.12 17.6
300 17.12 17.6
mil 17.68 18.08
em 18.16 18.32
30 18.36 18.64
anos, 18.72 19.2
um 19.28 19.36
ponto 19.4 19.6
a 19.68 19.76
menos 19.84 20
pode 20.08 20.16
economizar 20.24 20.72
mais 20.8 20.96
de 21.04 21.12
R$ 21.16 21.64
40 21.16 21.64
mil 21.68 22.16
em 22.24 22.32
juros. 22.36 22.97
E 23.03 23.04
nas 23.12 23.2
faixas 23.28 23.68
1 23.72 23.76
e 23.84 23.92
2, 24 24.347
o 24.373 24.4
valor 24.56 24.72
máximo 24.76 25.12
do 25.16 25.2
imóvel 25.32 25.68
sobe 25.72 25.92
de 25.96 26
R$ 26.08 26.48
275 26.08 26.48
para 26.56 27.6
R$ 27.68 28.56
290 27.68 28.56
mil 28.72 29.2
nas 29.28 29.36
grandes 29.44 29.68
cidades. 29.72 30.487
Antes 30.56 30.72
de 30.8 30.853
assinar, 30.907 31.44
confira 31.52 31.76
no 31.8 31.84
contrato 32 32.24
a 32.32 32.4
sua 32.44 32.64
faixa, 32.72 33.16
a 33.2 33.28
taxa 33.36 33.6
de 33.68 33.76
juros 33.8 34.16
e 34.187 34.213
o 34.24 34.4
custo 34.52 34.68
efetivo 34.72 35.12
total. 35.44 35.768
Salve, 35.84 36.36
mande 36.4 36.6
pra 36.64 36.72
quem 36.76 36.88
está 36.96 37.067
procurando 37.093 37.44
casa 37.52 37.84
e 37.92 38.08
siga 38.12 38.32
o 38.4 38.48
@marceloabade.adv. 38.56 40.4""")
JUL = parse("Onde .08 .24\neu .28 .32\nassino? .44 .92\nAinda 2.56 2.96\nbem 3.04 3.2\nque 3.28 3.36\neu 3.4 3.44\nesperei! 3.56 4.4")
# (id, quem, fonte, nº de palavras)
ORDER = [('julia1', 'julia', 'J', 3), ('hook', 'narr', 'N', 16), ('juros', 'narr', 'N', 23), ('conta', 'narr', 'N', 24), ('teto', 'narr', 'N', 22), ('dica', 'narr', 'N', 18), ('julia2', 'julia', 'J', 5), ('siga', 'narr', 'N', 11)]
GAP = {'julia1': .3, 'hook': .12, 'juros': .3, 'conta': .3, 'teto': .3, 'dica': .35, 'julia2': .45, 'siga': .35}
AUD = {'N': load('build/el/narr.mp3'), 'J': load('build/el/julia.mp3')}; SRCW = {'N': NARR, 'J': JUL}; K = {'N': 0, 'J': 0}
segs = []
for sid, who, src, n in ORDER: segs.append((sid, who, src, SRCW[src][K[src]:K[src] + n])); K[src] += n
assert K['N'] == len(NARR) and K['J'] == len(JUL), K
out, WORDS, SEGS, t = [], [], [], 0.0
for i, (sid, who, src, wd) in enumerate(segs):
    aud = AUD[src]; a0 = max(0, wd[0][1] - .05); a1 = wd[-1][2] + .2
    nxt = [s for s in segs[i + 1:] if s[2] == src]
    if nxt: a1 = min(a1, nxt[0][3][0][1] - .04)
    clip = aud[int(a0 * SR):int(a1 * SR)].copy(); f = int(.012 * SR); clip[:f] *= np.linspace(0, 1, f); clip[-f:] *= np.linspace(1, 0, f)
    t += GAP[sid]; out += [np.zeros(int(GAP[sid] * SR), np.float32), clip]
    for x, s, e in wd: WORDS.append({'text': x, 'start': round(t + s - a0, 3), 'end': round(t + e - a0, 3), 'who': who, 'seg': sid})
    SEGS.append({'id': sid, 'who': who, 'start': round(t, 3), 'end': round(t + len(clip) / SR, 3)}); t += len(clip) / SR
v = np.concatenate(out)
with wave.open('build/voz.wav', 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
json.dump(WORDS, open('build/words.json', 'w'), ensure_ascii=False); json.dump(SEGS, open('build/segs.json', 'w'), ensure_ascii=False)
for s in SEGS: print(s['id'], s['start'], s['end'], ' '.join(w['text'] for w in WORDS if w['seg'] == s['id']))
