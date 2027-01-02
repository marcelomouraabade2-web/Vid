# junta as falas (edge-tts) numa linha do tempo → build/voz.wav, words.json, segs.json
import json, subprocess, numpy as np, wave
SR = 48000
ORDER = [('h1', .9), ('h2', .9), ('a', 1.3), ('b', 1.0), ('c', 1.0), ('d', 1.0), ('e', 1.0), ('r', 1.0), ('f', 1.1)]
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32)
t = 0; segs = []; words = []; parts = []
for sid, gap in ORDER:
    a = load(f'build/tts/{sid}.mp3'); idx = np.where(np.abs(a) > .01)[0]; a0 = idx[0] / SR
    a = a[max(0, idx[0] - int(.02 * SR)): idx[-1] + int(.1 * SR)]; sh = a0 - .02
    t += gap; d = len(a) / SR
    segs.append({'id': sid, 'start': round(t, 3), 'end': round(t + d, 3)})
    for w in json.load(open(f'build/tts/{sid}.json')): words.append({'text': w['text'], 'start': round(t + w['start'] - sh, 3), 'end': round(t + w['end'] - sh, 3), 'seg': sid})
    parts.append((t, a)); t += d
N = int((t + .2) * SR); v = np.zeros(N, np.float32)
for s, a in parts: i = int(s * SR); v[i:i + len(a)] += a
with wave.open('build/voz.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
json.dump(words, open('build/words.json', 'w'), ensure_ascii=False); json.dump(segs, open('build/segs.json', 'w'))
print(round(t, 2), [(s['id'], s['start']) for s in segs])
