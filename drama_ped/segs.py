# Monta a linha do tempo das falas (build/segs.json, build/words.json absolutos) e a faixa build/voz.wav
import json, subprocess, numpy as np, wave
SR = 44100; W = json.load(open('build/words.json')) if False else json.load(open('build/words_rel.json'))
WHO = {'m': 'mae', 'd': 'dra', 'i': 'lucas', 'p': 'pedro'}
# (fala, pausa antes)
ORDER = [('m1', 2.7), ('d1', .4), ('m2', .3), ('p1', .2), ('i1', .35), ('d2', 1.3), ('d3', 2.1), ('i2', 4.2), ('d4', .35), ('m3', 1.1), ('d5', .35), ('d6', .55), ('d7', .55), ('p2', 3.6)]
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
t = 0; segs = []; words = []; clips = []
for sid, gap in ORDER:
    a = load(f'build/el/{sid}.mp3'); idx = np.where(np.abs(a) > .01)[0]; a0 = idx[0] / SR; a = a[max(0, idx[0] - int(.03 * SR)): idx[-1] + int(.12 * SR)]; sh = a0 - .03
    t += gap; d = len(a) / SR; who = WHO[sid[0]]
    segs.append({'id': sid, 'who': who, 'start': round(t, 3), 'end': round(t + d, 3)}); clips.append((t, a))
    for w in W[sid]: words.append({'text': w['text'], 'start': round(t + max(0, w['start'] - sh), 3), 'end': round(t + max(0, w['end'] - sh), 3), 'seg': sid, 'who': who})
    t += d
n = int((t + 1) * SR); v = np.zeros(n, np.float32)
for s, a in clips: i = int(s * SR); v[i:i + len(a)] += a / (np.sqrt(np.mean(a[np.abs(a) > .01] ** 2)) + 1e-9) * .1
with wave.open('build/voz.wav', 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
json.dump(segs, open('build/segs.json', 'w'), ensure_ascii=False); json.dump(words, open('build/words.json', 'w'), ensure_ascii=False)
print('fim da última fala', round(t, 2)); [print(s['id'], s['start'], s['end']) for s in segs]
