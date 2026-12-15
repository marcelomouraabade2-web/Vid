# Gera as falas "ms" de um capítulo (edge-tts) e monta timeline + mix. Uso: python3 voices.py cap1 [--mix]
import json, sys, os, asyncio, subprocess
cap = sys.argv[1]; B = f'build/{cap}'; os.makedirs(B, exist_ok=True)
S = json.load(open(f'{cap}.json'))
from tts_ms import gen
for s in S:
    out = f"{B}/{s['id']}"
    if s['voice'] == 'ms' and not os.path.exists(out + '.json'):
        asyncio.run(gen(s['text'], out)); print('ok', s['id'])
def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
import difflib, re, unicodedata
def _n(x): return unicodedata.normalize('NFD', re.sub(r'[^\w]', '', x.lower())).encode('ascii', 'ignore').decode()
def punct(W, text):
    toks = re.sub(r'\[[^\]]*\]', '', text).split(); A = [_n(w['text']) for w in W]; Bt = [_n(t) for t in toks]
    for b in difflib.SequenceMatcher(None, A, Bt, autojunk=False).get_matching_blocks():
        for k in range(b.size): W[b.a + k] = {**W[b.a + k], 'text': toks[b.b + k]}
    return W
if '--mix' in sys.argv or '--tl' in sys.argv:
    PRE, POST = .45, .7; t = 0; TL = []
    for s in S:
        out = f"{B}/{s['id']}"; d = dur(out + '.mp3'); W = json.load(open(out + '.json'))
        if s['voice'] == 'ms': W = punct(W, s['text'])
        TL.append({'id': s['id'], 'voice': s['voice'], 'start': round(t, 3), 'vstart': round(t + PRE, 3), 'dur': round(PRE + d + POST, 3), 'words': W})
        t += PRE + d + POST
    json.dump({'total': round(t + .8, 3), 'scenes': TL}, open(f'{B}/timeline.json', 'w'), ensure_ascii=False)
    print('total', round(t / 60, 2), 'min')
