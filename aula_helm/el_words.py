# Transcreve uma fala ElevenLabs (whisper) e alinha ao texto do roteiro → <id>.json
import json, sys, re, subprocess, numpy as np
from faster_whisper import WhisperModel
cap, sid = sys.argv[1], sys.argv[2]; p = f'build/{cap}/{sid}'
txt = next(s['text'] for s in json.load(open(f'{cap}.json')) if s['id'] == sid); txt = re.sub(r'\[[^\]]*\]', '', txt).split()
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p + '.mp3', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout, np.float32).copy()
segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(a, language='pt', word_timestamps=True, initial_prompt=' '.join(txt))
R = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
import difflib, unicodedata
n = lambda x: unicodedata.normalize('NFD', re.sub(r'[^\w]', '', x.lower())).encode('ascii', 'ignore').decode()
A = [n(t) for t in txt]; Bw = [n(r[0]) for r in R]; M = [None] * len(txt)
for blk in difflib.SequenceMatcher(None, A, Bw, autojunk=False).get_matching_blocks():
    for k in range(blk.size): M[blk.a + k] = (R[blk.b + k][1], R[blk.b + k][2])
# interpola os não casados
idx = [i for i, m in enumerate(M) if m]
for i in range(len(M)):
    if M[i]: continue
    pv = max([j for j in idx if j < i], default=None); nx = min([j for j in idx if j > i], default=None)
    t0 = M[pv][1] if pv is not None else 0; t1 = M[nx][0] if nx is not None else (R[-1][2] if R else t0 + .3)
    k0 = pv if pv is not None else -1; k1 = nx if nx is not None else len(M)
    u = (i - k0) / (k1 - k0); M[i] = (t0 + (t1 - t0) * u - .05, t0 + (t1 - t0) * u + .15)
W = [{'text': t, 'start': round(max(0, M[i][0]), 3), 'end': round(M[i][1], 3)} for i, t in enumerate(txt)]
print('casadas', len(idx), '/', len(txt))
json.dump(W, open(p + '.json', 'w'), ensure_ascii=False); print(sid, len(txt), 'palavras;', len(R), 'whisper')
