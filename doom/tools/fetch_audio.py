# Lê respostas salvas do ElevenLabs (creative_get_flow_run_status), casa cada mídia com o trecho do roteiro
# pelo texto, baixa o mp3 e guarda as marcações de palavras. Uso: python3 tools/fetch_audio.py arquivo.txt [...]
import json, sys, re, os, subprocess, unicodedata
D = os.path.dirname(os.path.abspath(__file__)) + '/..'
R = json.load(open(D + '/roteiro.json'))
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
by_text = {norm(s['text']): s['id'] for s in R['segs']}
os.makedirs(D + '/audio', exist_ok=True)
wfile = D + '/audio/words.json'
W = json.load(open(wfile)) if os.path.exists(wfile) else {}
for f in sys.argv[1:]:
    j = json.load(open(f))
    for m in j.get('media', []):
        sid = by_text.get(norm(m['prompt']))
        if not sid: print('sem par:', m['prompt'][:50]); continue
        out = f'{D}/audio/{sid}.mp3'
        if not os.path.exists(out):
            subprocess.run(['curl', '-sS', '-o', out, m['url']], check=True)
        W[sid] = m.get('words', [])
        print(sid, m.get('duration_secs'))
json.dump(W, open(wfile, 'w'), ensure_ascii=False)
print('total', len(W))
