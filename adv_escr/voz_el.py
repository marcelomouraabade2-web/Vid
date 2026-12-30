# Narração ElevenLabs (Brian narrador, Evelin = Júlia, Mauricio = gerente) → build/voz.wav + words.json + segs.json
import json, subprocess, wave, numpy as np
SR = 44100
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
def parse(s): return [(a, float(b), float(c)) for a, b, c in (l.rsplit(' ', 2) for l in s.strip().split('\n'))]
JUL = parse("""Achei .137 .4
a .44 .48
casa .56 .8
perfeita! .88 1.84
E 2 2.08
barata! 2.16 2.84
Mas... 4.027 4.28
eu 4.48 4.64
já 4.68 4.88
dei 4.92 5.04
o 5.08 5.12
sinal. 5.2 5.8
Agora 6.907 7.36
sim. 7.48 7.8
Casa 8 8.32
no 8.4 8.56
meu 8.64 8.8
nome! 8.88 9.52""")
GER = parse("""Cadê .08 .28
a .32 .36
matrícula .4 .84
do .88 .96
imóvel? 1.08 1.92
Sem 2.528 2.56
escritura 2.64 3.2
e 3.24 3.28
sem 3.36 3.44
registro, 3.52 4.32
o 4.36 4.4
banco 4.48 4.72
não 4.88 4.96
financia. 5.04 6""")
# narrador: tempos por palavra (whisper) com correções de grafia
N = [list(w) for w in json.load(open('build/el/narr_w.json'))]
def merge(i, n, txt): N[i:i + n] = [[txt, N[i][1], N[i + n - 1][2]]]
for i, w in enumerate(N):
    if w[0] == 'Para': w[0] = 'Pra'
    if w[0] == 'Cuidado!': w[0] = 'Cuidado.'
    if w[0] == 'notícia?': w[0] = 'notícia:'
    if w[0] == 'clara.': w[0] = 'clara:'
    if w[0] == 'ouro.': w[0] = 'ouro:'
    if w[0] == 'Salve!': w[0] = 'Salve,'
    if w[0] == 'Mande': w[0] = 'mande'
    if i and N[i - 1][0] in ('clara:', 'notícia:', 'ouro:'): w[0] = w[0].lower()
    if w[0] == 'para' and N[i + 1][0] == 'quem': w[0] = 'pra'
i = next(i for i, w in enumerate(N) if w[0] == 'Há'); N[i + 1][1] = N[i][1]; del N[i]; N[i][0] = 'Adjudicação'
i = next(i for i, w in enumerate(N) if w[0] == 'Use'); merge(i, 3, 'Usucapião,')
i = next(i for i, w in enumerate(N) if w[0] == 'arroba'); merge(i, len(N) - i, '@marceloabade.adv.')
NARR = [tuple(w) for w in N]
POS = [0]
def cut(src, first, last):  # palavras de src, a partir do fim do corte anterior, de `first` até `last`
    i = next(k for k in range(POS[0], len(src)) if src[k][0] == first); j = next(k for k in range(i, len(src)) if src[k][0] == last); POS[0] = j + 1; return src[i:j + 1]
SEGS_DEF = [('julia1', 'julia', 'J', JUL[:6]), ('gerente', 'chefe', 'G', GER), ('julia2', 'julia', 'J', JUL[6:12]),
  ('hook', 'narr', 'N', cut(NARR, 'Achou', 'Cuidado.')), ('matric', 'narr', 'N', cut(NARR, 'Pra', 'dono.')), ('boa', 'narr', 'N', cut(NARR, 'A', 'solução.')),
  ('gaveta', 'narr', 'N', cut(NARR, 'Comprou', 'cartório.')), ('usu', 'narr', 'N', cut(NARR, 'Mora', 'cartório.')), ('averb', 'narr', 'N', cut(NARR, 'E', 'construção.')),
  ('regra', 'narr', 'N', cut(NARR, 'Regra', 'atualizada.')), ('julia3', 'julia', 'J', JUL[12:]), ('siga', 'narr', 'N', cut(NARR, 'Salve,', '@marceloabade.adv.'))]
assert sum(len(s[3]) for s in SEGS_DEF if s[2] == 'N') == len(NARR), (sum(len(s[3]) for s in SEGS_DEF if s[2] == 'N'), len(NARR))
GAP = {'julia1': .25, 'gerente': .35, 'julia2': .3, 'hook': .25, 'matric': .3, 'boa': .3, 'gaveta': .3, 'usu': .25, 'averb': .25, 'regra': .3, 'julia3': .4, 'siga': .35}
AUD = {'N': load('build/el/narr.mp3'), 'J': load('build/el/julia.mp3'), 'G': load('build/el/gerente.mp3')}
out, WORDS, SEGS, t = [], [], [], 0.0
for k, (sid, who, src, wd) in enumerate(SEGS_DEF):
    aud = AUD[src]; a0 = max(0, wd[0][1] - .05); a1 = wd[-1][2] + .2
    nxt = [s for s in SEGS_DEF[k + 1:] if s[2] == src]
    if nxt: a1 = min(a1, nxt[0][3][0][1] - .04)
    a1 = min(a1, len(aud) / SR)
    clip = aud[int(a0 * SR):int(a1 * SR)].copy(); f = int(.012 * SR); clip[:f] *= np.linspace(0, 1, f); clip[-f:] *= np.linspace(1, 0, f)
    t += GAP[sid]; out += [np.zeros(int(GAP[sid] * SR), np.float32), clip]
    for x, s, e in wd: WORDS.append({'text': x, 'start': round(t + s - a0, 3), 'end': round(t + e - a0, 3), 'who': who, 'seg': sid})
    SEGS.append({'id': sid, 'who': who, 'start': round(t, 3), 'end': round(t + len(clip) / SR, 3)}); t += len(clip) / SR
v = np.concatenate(out)
with wave.open('build/voz.wav', 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
json.dump(WORDS, open('build/words.json', 'w'), ensure_ascii=False); json.dump(SEGS, open('build/segs.json', 'w'), ensure_ascii=False)
for s in SEGS: print(s['id'], s['start'], s['end'], ' '.join(w['text'] for w in WORDS if w['seg'] == s['id']))
