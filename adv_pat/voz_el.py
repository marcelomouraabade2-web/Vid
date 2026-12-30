# Monta a narração a partir dos áudios da ElevenLabs (narrador, Ana, chefe) → build/voz.wav + words.json + segs.json
import json, subprocess, wave, numpy as np
SR = 44100
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
def parse(s): return [(a, float(b), float(c)) for a, b, c in (l.rsplit(' ', 2) for l in s.strip().split('\n'))]
NARR = parse("""Três .08 .32
da .36 .4
manhã. .48 1.12
O 1.44 1.52
Lucas 1.6 1.92
vai 1.973 2.08
ser 2.2 2.32
pai. 2.44 2.88
No 3.328 3.36
caminho 3.413 3.68
para 3.72 3.76
a 3.787 3.813
maternidade, 3.84 4.72
chega 4.8 4.96
um 5.04 5.12
áudio 5.16 5.36
do 5.44 5.52
chefe. 5.56 6.32
E 6.4 6.44
agora? 6.48 7.16
O 7.44 7.52
filho... 7.6 8.4
ou 8.44 8.48
o 8.52 8.56
emprego? 8.68 9.12
Ele 10.24 10.4
não 10.44 10.52
precisa 10.56 10.96
escolher. 11 11.56
A 11.831 11.84
partir 11.92 12.16
de 12.24 12.32
1º 12.48 12.72
de 12.8 12.88
janeiro 12.96 13.28
de 13.36 13.4
2027, 13.44 14.48
a 14.56 14.6
licença-paternidade 14.64 15.68
passa 15.76 15.92
de 16 16.16
5 16.24 16.4
para 16.56 16.8
10 16.92 17.04
dias, 17.2 17.64
sem 17.76 17.92
desconto 18.04 18.32
no 18.4 18.48
salário. 18.6 19
E 19.184 19.2
do 19.24 19.28
início 19.36 19.68
da 19.72 19.76
licença 19.84 20.32
até 20.4 20.6
um 20.64 20.8
mês 20.84 21.04
depois 21.12 21.28
da 21.36 21.44
volta, 21.52 21.96
ele 22 22.24
não 22.28 22.48
pode 22.52 22.72
ser 22.8 22.88
demitido 22.96 23.44
sem 23.52 23.68
justa 23.76 24
causa. 24.08 24.587
A 24.613 24.64
empresa 24.88 25.12
paga 25.16 25.36
o 25.4 25.44
salário 25.56 25.92
e 26 26.04
é 26.08 26.12
reembolsada 26.16 26.8
pelo 26.88 27.04
INSS. 27.12 28.107
Vale 28.133 28.32
também 28.4 28.64
para 28.72 28.8
adoção 28.96 29.36
e 29.44 29.52
guarda 29.6 29.92
para 30.04 30.16
fins 30.213 30.32
de 30.347 30.373
adoção. 30.4 30.971
E 31.04 31.08
em 31.12 31.2
2028, 31.24 32.267
sobe 32.293 32.48
para 32.56 32.8
15 32.88 33.2
dias. 33.28 33.931
O 33.989 34
Lucas 34.08 34.24
vai 34.32 34.4
estar 34.52 34.64
lá 34.68 34.72
nos 34.8 35.04
primeiros 35.2 35.6
dias. 35.68 36.331
Mande 36.389 36.48
este 36.56 36.72
vídeo 36.8 37.04
para 37.16 37.28
quem 37.32 37.44
vai 37.52 37.6
ser 37.68 37.84
pai. 38.08 38.335
E 38.465 38.48
siga 38.52 38.72
o 38.76 38.8
@marceloabade.adv, 38.92 40.773
pra 40.827 40.88
conhecer 40.92 41.36
seus 41.4 41.52
direitos 41.6 42.08
antes 42.24 42.48
de 42.56 42.64
precisar 42.76 43.12
deles. 43.2 43.84""")
ESP = parse("Amor... .08 .68\nacorda. .88 1.76\nA 2.08 2.16\nbolsa 2.24 2.56\nestourou. 2.64 3.28")
CHE = parse("Amanhã .08 .48\ntem .56 .64\nentrega. .76 1.36\nSe 1.6 1.76\nfaltar, 1.92 2.4\nnem 2.56 2.72\nprecisa 2.8 3.2\nvoltar. 3.36 3.92")
# (id, quem, arquivo, palavras, pausa antes, primeira palavra index, nº palavras)
NS = [('tres', 8), ('caminho', 10), ('dilema', 7), ('virada', 4), ('dias', 20), ('estab', 19), ('inss', 10), ('adocao', 10), ('futuro', 7), ('final', 16), ('siga', 12)]
GAP = {'esposa': 1.3, 'tres': .5, 'caminho': .6, 'chefe': 1.0, 'dilema': .7, 'virada': 1.6, 'dias': .45, 'estab': .45, 'inss': .4, 'adocao': .4, 'futuro': .35, 'final': .7, 'siga': .5}
narr, esp, che = load('build/el/narr.mp3'), load('build/el/esposa.mp3'), load('build/el/chefe.mp3')
segs = [('esposa', 'esposa', esp, ESP)]; k = 0
for sid, n in NS:
    segs.append((sid, 'narr', narr, NARR[k:k + n])); k += n
    if sid == 'caminho': segs.append(('chefe', 'chefe', che, CHE))
assert k == len(NARR), (k, len(NARR))
out, WORDS, SEGS, t = [], [], [], 0.0
for i, (sid, who, aud, wd) in enumerate(segs):
    a0 = max(0, wd[0][1] - .06); a1 = wd[-1][2] + .18
    nxt = [s for s in segs[i + 1:] if s[2] is aud]
    if nxt: a1 = min(a1, nxt[0][3][0][1] - .03)
    clip = aud[int(a0 * SR):int(a1 * SR)].copy(); f = int(.015 * SR); clip[:f] *= np.linspace(0, 1, f); clip[-f:] *= np.linspace(1, 0, f)
    t += GAP[sid]; out += [np.zeros(int(GAP[sid] * SR), np.float32), clip]
    for x, s, e in wd: WORDS.append({'text': x, 'start': round(t + s - a0, 3), 'end': round(t + e - a0, 3), 'who': who, 'seg': sid})
    SEGS.append({'id': sid, 'who': who, 'start': round(t, 3), 'end': round(t + len(clip) / SR, 3)}); t += len(clip) / SR
v = np.concatenate(out)
with wave.open('build/voz.wav', 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
json.dump(WORDS, open('build/words.json', 'w'), ensure_ascii=False); json.dump(SEGS, open('build/segs.json', 'w'), ensure_ascii=False)
for s in SEGS: print(s['id'], s['start'], s['end'], ' '.join(w['text'] for w in WORDS if w['seg'] == s['id']))
