# Narração em falas separadas (narrador, esposa, chefe) → build/voz.wav + words.json + segs.json
import asyncio, json, re, ssl, os, subprocess, unicodedata, difflib
import numpy as np, edge_tts, edge_tts.communicate as _C
_C.SSL_CTX = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
SR = 44100
N, E, B = ('pt-BR-AntonioNeural', '+2%', '-4Hz'), ('pt-BR-FranciscaNeural', '+6%', '+0Hz'), ('pt-BR-AntonioNeural', '-6%', '-16Hz')
L = [  # (id, quem, voz, pausa antes, texto)
 ('esposa', 'esposa', E, 1.3, 'Amor... acorda. A bolsa estourou.'),
 ('tres', 'narr', N, .5, 'Três da manhã. O Lucas vai ser pai.'),
 ('caminho', 'narr', N, .7, 'No caminho para a maternidade, chega um áudio do chefe.'),
 ('chefe', 'chefe', B, 1.0, 'Amanhã tem entrega. Se faltar, nem precisa voltar.'),
 ('dilema', 'narr', N, .7, 'E agora? O filho ou o emprego?'),
 ('virada', 'narr', N, 1.6, 'Ele não precisa escolher.'),
 ('dias', 'narr', N, .5, 'A partir de 1º de janeiro de 2027, a licença-paternidade passa de 5 para 10 dias, sem desconto no salário.'),
 ('estab', 'narr', N, .5, 'E do início da licença até um mês depois da volta, ele não pode ser demitido sem justa causa.'),
 ('inss', 'narr', N, .45, 'A empresa paga o salário e é reembolsada pelo INSS.'),
 ('adocao', 'narr', N, .45, 'Vale também para adoção e guarda para fins de adoção.'),
 ('futuro', 'narr', N, .35, 'E em 2028, sobe para 15 dias.'),
 ('final', 'narr', N, .8, 'O Lucas vai estar lá nos primeiros dias. Mande este vídeo para quem vai ser pai.'),
 ('siga', 'narr', N, .5, 'E siga o arroba marcelo abade ponto a dê vê, pra conhecer seus direitos antes de precisar deles.'),
]
nr = lambda x: unicodedata.normalize('NFD', re.sub(r'[^\w]', '', x.lower())).encode('ascii', 'ignore').decode()
async def one(i, txt, v):
    c = edge_tts.Communicate(txt, v[0], rate=v[1], pitch=v[2], boundary='WordBoundary'); Wd = []; mp = f'build/vo/{i}.mp3'
    with open(mp, 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio': f.write(ch['data'])
            elif ch['type'] == 'WordBoundary': Wd.append((ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7))
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', mp, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
    return a, Wd
async def main():
    R = await asyncio.gather(*[one(i, l[4], l[2]) for i, l in enumerate(L)])
    out, WORDS, SEGS, t = [], [], [], 0.0
    for (sid, who, v, gap, txt), (a, Wd) in zip(L, R):
        nz = np.nonzero(np.abs(a) > .01)[0]; a0 = nz[0] / SR if len(nz) else 0; a = a[max(0, nz[0] - 800):nz[-1] + 2000] if len(nz) else a; sh = max(0, nz[0] - 800) / SR
        t += gap; out.append(np.zeros(int(gap * SR), np.float32)); out.append(a)
        P = []; [P.extend([(x, s + k * (e - s) / len(tx.split()), s + (k + 1) * (e - s) / len(tx.split())) for k, x in enumerate(tx.split())]) for tx, s, e in Wd]
        toks = txt.split(); A = [nr(p[0]) for p in P]; Bt = [nr(x) for x in toks]; lab = [p[0] for p in P]
        for b in difflib.SequenceMatcher(None, A, Bt, autojunk=False).get_matching_blocks():
            for k in range(b.size): lab[b.a + k] = toks[b.b + k]
        for (x, s, e), lb in zip(P, lab): WORDS.append({'text': lb, 'start': round(t + s - sh, 3), 'end': round(t + e - sh, 3), 'who': who, 'seg': sid})
        SEGS.append({'id': sid, 'who': who, 'start': round(t, 3), 'end': round(t + len(a) / SR, 3)}); t += len(a) / SR
    i = next(k for k, w in enumerate(WORDS) if w['seg'] == 'siga' and nr(w['text']) == 'arroba'); j = next(k for k, w in enumerate(WORDS) if k > i and w['seg'] == 'siga' and nr(w['text']).startswith('ve'))
    WORDS[i:j + 1] = [{**WORDS[i], 'text': '@marceloabade.adv' + (',' if WORDS[j]['text'].endswith(',') else ''), 'end': WORDS[j]['end']}]
    v = np.concatenate(out); import wave
    with wave.open('build/voz.wav', 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
    json.dump(WORDS, open('build/words.json', 'w'), ensure_ascii=False); json.dump(SEGS, open('build/segs.json', 'w'), ensure_ascii=False, indent=0)
    for s in SEGS: print(s['id'], s['who'], s['start'], s['end'], ' '.join(w['text'] for w in WORDS if w['seg'] == s['id']))
asyncio.run(main())
