# Monta build/timeline.js: ordem dos planos, tempos, legendas (marcação de palavras) e envelope labial.
import json, os, re, subprocess, numpy as np
D = os.path.dirname(os.path.abspath(__file__)) + '/..'
R = json.load(open(D + '/roteiro.json')); SEG = {s['id']: s for s in R['segs']}
W = json.load(open(D + '/audio/words.json')) if os.path.exists(D + '/audio/words.json') else {}
FPS = 24
ORDER = ['s01', 's02', 's03', 'TITLE', 'CH1', 's04', 's05', 's06', 's07', 'CH2'] + [f's{i:02d}' for i in range(8, 20)] + ['CH3'] + [f's{i:02d}' for i in range(20, 31)] + ['CH4'] + [f's{i:02d}' for i in range(31, 38)] + ['CH5', 's38', 's39', 's40', 's41', 's42', 's43']
PRE = {'s01': 1.6, 's15': 1.0, 's18': .6, 's31': .6, 's34': 1.0, 's41': .6, 's30': .4, 's08': .8}
POST = {'s03': .3, 's09': .8, 's12': .9, 's16': .5, 's17': 1.2, 's18': 1.0, 's24': .8, 's29': 2.6, 's30': .9, 's31': 1.4, 's33': 1.6, 's34': 1.4, 's37': .8, 's40': .9, 's42': 1.6, 's43': 4.0}
CARD = {'TITLE': 4.2, 'CH1': 2.4, 'CH2': 2.4, 'CH3': 2.4, 'CH4': 2.4, 'CH5': 2.4}
clean = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t).strip()

def dur_env(sid):
    f = f'{D}/audio/{sid}.mp3'
    if not os.path.exists(f): return None, None
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    n = len(a) / 16000; hop = 16000 // FPS
    e = np.array([np.sqrt(np.mean(a[i:i + hop * 2] ** 2) + 1e-9) for i in range(0, len(a), hop)])
    e = np.clip(e / (np.percentile(e, 92) + 1e-6), 0, 1.3)
    return n, [round(float(v), 2) for v in e]

def subs_for(sid, a0, dur):
    words, depth = [], 0
    for w in W.get(sid, []):
        if w.get('type', 'word') != 'word': continue
        tx = w['text']
        if '[' in tx: depth = 1
        if depth: 
            if ']' in tx:
                depth = 0; rest = tx.split(']', 1)[1].strip()
                if rest: words.append({**w, 'text': rest})
            continue
        words.append(w)
    if not words:  # proporcional ao texto
        txt = clean(SEG[sid]['text']); parts = re.split(r'(?<=[.!?:])\s+', txt); tot = sum(len(p) for p in parts); t = a0; out = []
        for p in parts: d = dur * len(p) / tot; out.append({'t0': round(t, 2), 't1': round(t + d, 2), 's': p}); t += d
        return out
    chunks, cur = [], []
    for w in words:
        cur.append(w); s = ' '.join(x['text'] for x in cur)
        if len(s) > 40 or (re.search(r'[.!?:;,]$', w['text']) and len(s) > 22): chunks.append(cur); cur = []
    if cur:
        if chunks and len(' '.join(x['text'] for x in cur)) < 12: chunks[-1] += cur
        else: chunks.append(cur)
    return [{'t0': round(a0 + c[0]['start'], 2), 't1': round(a0 + c[-1]['end'] + .25, 2), 's': ' '.join(x['text'] for x in c)} for c in chunks]

items, t = [], 0.0
for k in ORDER:
    if k in CARD:
        items.append({'kind': 'card', 'id': k, 'start': round(t, 3), 'end': round(t + CARD[k], 3)}); t += CARD[k]; continue
    s = SEG[k]; n, env = dur_env(k); missing = n is None
    if missing: n = len(clean(s['text'])) / 14.5; env = [round(.6 + .4 * np.sin(i * 1.7), 2) for i in range(int(n * FPS))]
    pre, post = PRE.get(k, .3), POST.get(k, .45)
    a0 = t + pre
    items.append({'kind': 'seg', 'id': k, 'spk': s['spk'], 'start': round(t, 3), 'a0': round(a0, 3), 'adur': round(n, 3), 'end': round(a0 + n + post, 3), 'text': clean(s['text']), 'subs': subs_for(k, a0, n), 'env': env, 'missing': missing})
    t = a0 + n + post
TL = {'fps': FPS, 'total': round(t, 3), 'items': items}
os.makedirs(D + '/build', exist_ok=True)
open(D + '/build/timeline.js', 'w').write('window.TL=' + json.dumps(TL, ensure_ascii=False) + ';')
json.dump(TL, open(D + '/build/timeline.json', 'w'), ensure_ascii=False)
print(f'total {t:.1f}s  itens {len(items)}  faltando: {[i["id"] for i in items if i.get("missing")]}')
