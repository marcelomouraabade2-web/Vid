# Narração neural offline (Kokoro, pt-BR). Mesma saída de tools/tts.py:
# build/<dir>/s_XXX_YY.wav por frase e build/durations.json
# Uso: python3 tools/tts_kokoro.py pm_alex 0.95 build/audio_kokoro
import json, sys, os, numpy as np, soundfile as sf, warnings
warnings.filterwarnings('ignore')
from kokoro_onnx import Kokoro
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'pm_alex'
SPEED = float(sys.argv[2]) if len(sys.argv) > 2 else 0.95
AD = sys.argv[3] if len(sys.argv) > 3 else 'build/audio_kokoro'
k = Kokoro('voices/kokoro/model.onnx', 'voices/kokoro/voices.bin')
segs = json.load(open('build/segments.json'))
os.makedirs(AD, exist_ok=True)
SR = 24000
dur = {}
for s in segs:
    out = []
    for j, x in enumerate(s['sents']):
        f = f"{AD}/s_{s['i']:03d}_{j:02d}.wav"
        if not os.path.exists(f):
            a, sr = k.create(x['say'], voice=VOICE, speed=SPEED, lang='pt-br')
            a = np.asarray(a, dtype=np.float32)
            nz = np.where(np.abs(a) > 0.01)[0]  # apara silêncio das bordas
            if len(nz): a = a[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.06 * sr)]
            sf.write(f, a, sr, subtype='PCM_16')
        out.append(sf.info(f).duration)
    dur[s['i']] = out
    print(s['i'], end=' ', flush=True)
json.dump({'sr': SR, 'dur': dur, 'dir': AD}, open('build/durations.json', 'w'))
print('\nok', sum(sum(x) for x in dur.values()) / 60, 'min')
