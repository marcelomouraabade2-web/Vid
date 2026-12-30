# Narração (edge-tts, voz masculina) + timeline. Uso: python3 voices.py
import json, os, asyncio, subprocess, difflib, re, unicodedata
from tts_ms import gen
S = json.load(open('roteiro.json')); B = 'build'
for s in S:
    out = f"{B}/{s['id']}"
    if not os.path.exists(out + '.json'): asyncio.run(gen(s['text'], out, 'pt-BR-AntonioNeural', '+13%')); print('ok', s['id'])
def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
def _n(x): return unicodedata.normalize('NFD', re.sub(r'[^\w]', '', x.lower())).encode('ascii', 'ignore').decode()
def punct(W, text):
    toks = text.split(); A = [_n(w['text']) for w in W]; Bt = [_n(t) for t in toks]
    for b in difflib.SequenceMatcher(None, A, Bt, autojunk=False).get_matching_blocks():
        for k in range(b.size): W[b.a + k] = {**W[b.a + k], 'text': toks[b.b + k]}
    return W
PRE, POST = .22, .36; EXTRA = {'pergunta': 3.6, 'cta': 1.2}; t = 0; TL = []
for s in S:
    out = f"{B}/{s['id']}"; d = dur(out + '.mp3'); W = punct(json.load(open(out + '.json')), s['text'])
    dd = PRE + d + POST + EXTRA.get(s['id'], 0)
    TL.append({'id': s['id'], 'start': round(t, 3), 'vstart': round(t + PRE, 3), 'dur': round(dd, 3), 'words': W}); t += dd
json.dump({'total': round(t + .6, 3), 'scenes': TL}, open(f'{B}/timeline.json', 'w'), ensure_ascii=False)
print('total', round(t, 1), 's')
