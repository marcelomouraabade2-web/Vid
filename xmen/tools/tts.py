# Narração neural offline (Piper, pt-BR). Gera build/audio/s_XXX_YY.wav por frase e build/durations.json
import json, sys, wave, os, numpy as np, warnings
warnings.filterwarnings('ignore')
from piper import PiperVoice, SynthesisConfig
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'faber'
LS = float(sys.argv[2]) if len(sys.argv) > 2 else 0.93
v = PiperVoice.load(f'voices/pt_BR-{VOICE}-medium.onnx')
cfg = SynthesisConfig(length_scale=LS, noise_scale=0.6, noise_w_scale=0.75)
segs = json.load(open('build/segments.json'))
AD = sys.argv[3] if len(sys.argv) > 3 else 'build/audio'
os.makedirs(AD, exist_ok=True)
SR = v.config.sample_rate
dur = {}
for s in segs:
    out = []
    for j, x in enumerate(s['sents']):
        f = f"{AD}/s_{s['i']:03d}_{j:02d}.wav"
        if not os.path.exists(f):
            a = np.concatenate([c.audio_int16_array for c in v.synthesize(x['say'], cfg)])
            # apara silêncio das bordas
            nz = np.where(np.abs(a) > 300)[0]
            if len(nz): a = a[max(0, nz[0] - int(.03 * SR)): nz[-1] + int(.06 * SR)]
            with wave.open(f, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.tobytes())
        with wave.open(f) as w: out.append(w.getnframes() / w.getframerate())
    dur[s['i']] = out
    print(s['i'], end=' ', flush=True)
json.dump({'sr': SR, 'dur': dur, 'dir': AD}, open('build/durations.json', 'w'))
print('\nok', sum(sum(x) for x in dur.values()) / 60, 'min')
