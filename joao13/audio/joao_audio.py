# Trilha de "O 13º do João" (48 s): música, efeitos e ambiente sintetizados aqui (numpy/scipy) + narração ElevenLabs.
# Roteiro do som: piano triste em lá menor -> corte seco e "tum" grave no balão do gerente (15,6 s) -> chuva no ônibus ->
# a música volta e cresce (dó maior) na virada -> moedas na conta -> guizos e trilha alegre no Natal -> fim.
# Uso: python3 audio/joao_audio.py   (gera out/joao/mix.wav, 48 kHz, 48,000 s, -14 LUFS integrado)
import json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, fades, place, pan, widen, make_ir, convolve_st, integrated, true_peak, dbg, write_wav, read_wav, st
from instruments import m2f, pluck, pad, glock, triangle

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DUR = 48.0
N = ns(DUR)
R = rng(13)
NARR = json.load(open(os.path.join(ROOT, "src/videos/joao/narr.json")))
T_TUM, T_RAIN0, T_RAIN1, T_BACK, T_WHOOSH, T_CHECK, T_XMAS, T_CARD = 15.6, 20.5, 32.6, 23.7, 25.3, 26.4, 38.2, 41.6


def piano(f, vel=0.6, dur=2.5, r=R):
    """piano por parciais: inarmonicidade leve, duas fases de decaimento, martelo"""
    t = tt(dur)
    K = max(1, int(min(18, 6000 / f)))
    y = np.zeros_like(t)
    B = 1.2e-4
    for k in range(1, K + 1):
        fk = k * f * np.sqrt(1 + B * k * k)
        a = (1 / k ** 1.1) * (0.6 + 0.4 * vel) ** (k * 0.3)
        tau1 = 0.35 * (220 / f) ** 0.5 / (1 + 0.25 * k)
        tau2 = 2.6 * (220 / f) ** 0.4 / (1 + 0.12 * k)
        env = 0.55 * np.exp(-t / tau1) + 0.45 * np.exp(-t / tau2)
        y += a * env * (np.sin(TAU * fk * t + r.uniform(0, TAU)) + 0.5 * np.sin(TAU * fk * 1.0006 * t + r.uniform(0, TAU)))
    ham = lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.004) * 0.08
    return fades((y / 1.5 + ham) * vel * (1 - np.exp(-t / 0.002)), 0.0005, 0.15)


def bed():
    return np.zeros((2, N))


# ------------------------------------------------------------------ 1. piano triste (0 - 15,6 s), lá menor
def sad_music():
    b = bed()
    bpm = 72.0
    beat = 60 / bpm
    prog = [("A", [57, 60, 64], 45), ("F", [53, 57, 60], 41), ("C", [55, 60, 64], 48), ("E", [56, 59, 64], 40)]
    melody = [(0, 76), (1.5, 74), (2, 72), (3, 71), (4, 72), (5.5, 71), (6, 69), (8, 67), (9.5, 69), (10, 72), (12, 71), (13.5, 68)]
    t0 = 0.25
    for bar in range(5):
        name, ch, root = prog[bar % 4]
        ts = t0 + bar * 4 * beat
        place(b, pan(piano(m2f(root), 0.5, 3.6), -0.2), ts)
        arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]]
        for i, m in enumerate(arp):
            place(b, pan(piano(m2f(m), 0.32, 2.2), -0.1 + 0.08 * i), ts + i * beat * 2 / 3)
        place(b, pad([m2f(m) for m in ch], 4 * beat, 0.10, R, att=1.0, rel=1.0, warm=700), ts)
    for bt, m in melody:
        place(b, pan(piano(m2f(m), 0.42, 2.8), 0.15), t0 + bt * beat)
    # corte seco no balão
    i = ns(T_TUM)
    b[:, i:] *= 0
    b[:, i - ns(0.06): i] *= np.linspace(1, 0, ns(0.06))
    return b


def tum():
    t = tt(2.2)
    f = 62 * np.exp(-t / 0.5) + 38
    y = np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / 0.7)
    y += 0.4 * lp(R.standard_normal(len(t)), 180) * np.exp(-t / 0.08)
    return fades(np.tanh(y * 1.6), 0.001, 0.3)


# ------------------------------------------------------------------ 2. chuva no ônibus + motor
def rain():
    n = ns(T_RAIN1 - T_RAIN0 + 1.0)
    t = np.arange(n) / SR
    y = np.stack([bp(R.standard_normal(n), 900, 9000, 1), bp(R.standard_normal(n), 900, 9000, 1)]) * 0.12
    for _ in range(int(25 * (T_RAIN1 - T_RAIN0))):
        k = R.integers(0, n - ns(0.02))
        d = hp(R.standard_normal(ns(0.02)), 2500) * np.exp(-np.arange(ns(0.02)) / SR / 0.003) * R.uniform(0.1, 0.4)
        y[R.integers(0, 2), k:k + len(d)] += d
    eng = lp(R.standard_normal(n), 120, 2) * 0.6 + 0.08 * np.sin(TAU * 42 * t)
    y += eng[None, :]
    env = np.minimum(1, t / 0.8) * np.minimum(1, (t[-1] - t) / 1.0)
    env *= np.where(t + T_RAIN0 > 26.0, 0.55, 1.0)  # baixa quando a música cresce
    return y * env[None, :]


def sad_single():
    """notas soltas no ônibus (21 - 23,7 s): ele quase acreditou"""
    b = bed()
    for tn, m in [(21.2, 69), (22.0, 67), (22.6, 64)]:
        place(b, pan(piano(m2f(m), 0.3, 2.4), 0.1), tn)
    return b


# ------------------------------------------------------------------ 3. a virada (23,7 - 38,2 s), dó maior crescendo
def rise_music():
    b = bed()
    bpm = 96.0
    beat = 60 / bpm
    t0 = 24.0
    prog = [([48, 55, 64, 67], [60, 64, 67]), ([43, 55, 62, 67], [59, 62, 67]), ([45, 57, 64, 69], [60, 64, 69]), ([41, 53, 65, 69], [60, 65, 69])]
    bars = int((T_XMAS - t0) / (4 * beat)) + 1
    for bar in range(bars):
        lo, ch = prog[bar % 4]
        ts = t0 + bar * 4 * beat
        g = min(1.0, 0.35 + 0.13 * bar)  # cresce
        place(b, pad([m2f(m) for m in lo[1:]], 4 * beat, 0.13 * g, R, att=0.4, rel=0.6, warm=1400), ts)
        place(b, pan(piano(m2f(lo[0]), 0.45 * g, 2.4), -0.2), ts)
        place(b, pan(piano(m2f(lo[0]), 0.35 * g, 1.6), -0.2), ts + 2 * beat)
        for i in range(8):
            m = ch[i % 3] + (12 if i in (3, 7) else 0)
            place(b, pan(pluck(m2f(m), 0.30 * g, R, 0.7, 0.6), 0.35 if i % 2 else -0.35), ts + i * beat / 2)
        if bar >= 2:
            for i, m in enumerate([ch[2] + 12, ch[1] + 12]):
                place(b, pan(glock(m2f(m), 0.22 * g, R), 0.2), ts + i * 2 * beat)
    i = ns(T_XMAS)
    b[:, i:] *= np.linspace(1, 0, b.shape[1] - i) ** 8  # deixa o natal entrar limpo
    return b


def riser(t_end, d=1.4):
    t = tt(d)
    y = bp(R.standard_normal(len(t)), 600, 7000, 1) * (t / d) ** 2.5
    f = 300 + 1500 * (t / d) ** 2
    y += 0.25 * np.sin(TAU * np.cumsum(f) / SR) * (t / d) ** 2
    return widen(fades(y, 0.05, 0.02), R, 9, 0.8), t_end - d


def whoosh(d=0.6, lo=400, hi=5000):
    t = tt(d)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    y = np.zeros_like(t)
    seg = ns(0.02)
    nz = R.standard_normal(len(t))
    for k in range(0, len(t), seg):
        u = k / len(t)
        fc = lo + (hi - lo) * np.sin(np.pi * u)
        y[k:k + seg] = bp(nz[max(0, k - 2048):k + seg], fc * 0.7, fc * 1.4, 1)[-len(y[k:k + seg]):]
    return widen(y * env, R, 12, 0.9)


def chime():
    b = np.zeros(ns(2.5))
    for i, m in enumerate([84, 88, 91]):
        g = glock(m2f(m), 0.6, R, 2.0)
        b[ns(i * 0.07): ns(i * 0.07) + len(g)] += g
    return b


def keyclick():
    t = tt(0.06)
    return hp(R.standard_normal(len(t)), 1500) * np.exp(-t / 0.006) * 0.5 + 0.3 * np.sin(TAU * 1800 * t) * np.exp(-t / 0.02)


def coin(r):
    f = r.uniform(2400, 3400)
    t = tt(0.5)
    y = sum(a * np.sin(TAU * f * m * t) * np.exp(-t / d) for m, a, d in [(1, 1, 0.18), (1.48, 0.6, 0.12), (2.32, 0.4, 0.07), (3.1, 0.2, 0.04)])
    return fades(y * 0.4 + hp(r.standard_normal(len(t)), 4000) * np.exp(-t / 0.002) * 0.3, 0.0003, 0.05)


# ------------------------------------------------------------------ 4. Natal: guizos + trilha alegre (38,2 - 48 s)
def sleigh(t_start, t_end, rate=8.0):
    b = bed()
    tt_ = t_start
    i = 0
    while tt_ < t_end:
        for j in range(4):
            fb = R.uniform(4800, 7200)
            t = tt(0.25)
            y = sum(np.sin(TAU * fb * m * t + R.uniform(0, TAU)) * np.exp(-t / dd) for m, dd in [(1, 0.08), (1.37, 0.05), (2.1, 0.03)])
            y = y * 0.12 * (1 if i % 2 == 0 else 0.6)
            place(b, pan(y, R.uniform(-0.5, 0.5)), tt_ + R.uniform(0, 0.02))
        tt_ += 1 / rate
        i += 1
    return b


def xmas_music():
    b = bed()
    bpm = 120.0
    beat = 60 / bpm
    t0 = T_XMAS + 0.05
    prog = [([48, 60, 64, 67], 72), ([43, 59, 62, 67], 71), ([45, 60, 64, 69], 72), ([41, 60, 65, 69], 77)]
    mel = [76, 79, 81, 79, 76, 74, 72, 74, 76, 76, 79, 84, 83, 81, 79, 77]
    bars = int((DUR - t0) / (4 * beat)) + 1
    for bar in range(bars):
        ch, top = prog[bar % 4]
        ts = t0 + bar * 4 * beat
        place(b, pad([m2f(m) for m in ch[1:]], 4 * beat, 0.12, R, att=0.15, rel=0.5, warm=1800), ts)
        for k in range(4):
            place(b, pan(pluck(m2f(ch[0] if k % 2 == 0 else ch[0] + 7), 0.5, R, 0.5, 0.4), -0.15), ts + k * beat)
            place(b, pan(pluck(m2f(ch[1 + k % 3] + 12), 0.25, R, 0.35, 0.7), 0.3), ts + k * beat + beat / 2)
        for k in range(4):
            m = mel[(bar * 4 + k) % len(mel)]
            place(b, pan(glock(m2f(m), 0.45, R), 0.15), ts + k * beat)
            place(b, pan(piano(m2f(m - 12), 0.35, 1.4), 0.0), ts + k * beat)
    # final: acorde e fim
    place(b, pad([m2f(m) for m in [48, 55, 64, 67, 72]], 1.6, 0.18, R, att=0.05, rel=1.2), 46.0)
    place(b, pan(glock(m2f(84), 0.6, R, 2.5), 0.1), 46.0)
    return b


# ------------------------------------------------------------------ narração
def load_voice():
    v = bed()
    for L in NARR:
        src = os.path.join(ROOT, "build/eleven", L["file"])
        wav = os.path.join(os.environ.get("TMPDIR", "/tmp"), os.path.basename(src) + ".48k.wav")
        subprocess.run(["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", src, "-ar", str(SR), "-ac", "1", wav], check=True)
        x, _ = read_wav(wav)
        place(v, x[0], L["start"])
    return v


def duck_curve(depth_db=-9.0):
    g = np.zeros(N)
    for L in NARR:
        for w, a, bb in L["words"]:
            g[max(0, ns(a - 0.08)):ns(bb + 0.15)] = 1
    # suaviza (ataque ~70 ms, retorno ~450 ms)
    out = np.zeros(N)
    s = 0.0
    ka, kr = 1 - np.exp(-1 / (0.07 * SR)), 1 - np.exp(-1 / (0.45 * SR))
    for i in range(0, N, 32):
        tgt = g[i]
        s += (tgt - s) * (1 - (1 - (ka if tgt > s else kr)) ** 32)
        out[i:i + 32] = s
    return dbg(depth_db * out)


def main():
    voice = load_voice()
    files = {f for f in os.listdir(os.path.join(ROOT, "build/eleven")) if f.endswith(".mp3")}
    print("narração:", sorted(files))

    music = bed()
    music += sad_music() * 0.9
    music += sad_single() * 0.8
    music += rise_music() * 1.35
    music += xmas_music() * 0.85
    ir = make_ir(1.6, 3, hf=1.3)
    music += 0.22 * convolve_st(music, ir)
    music *= duck_curve(-9.0)[None, :]

    sfx = bed()
    place(sfx, tum(), T_TUM, 0.4)
    place(sfx, rain(), T_RAIN0, 0.35)
    x, t_r = riser(T_WHOOSH)
    place(sfx, x, t_r, 0.25)
    place(sfx, whoosh(0.7, 500, 6000), T_WHOOSH - 0.2, 0.5)
    place(sfx, pan(chime(), 0.0), T_CHECK - 0.02, 0.35)
    for tf in (4.9, 9.8, 38.2):
        place(sfx, whoosh(0.45, 800, 7000), tf - 0.25, 0.25)
    for tk in (33.4, 33.65, 33.9, 35.0, 35.3, 36.1):
        place(sfx, pan(keyclick(), 0.2), tk, 0.25)
    for i in range(46):
        tl = 36.24 - 0.35 + i * 0.03 + 0.55
        if i % 2 == 0 or i < 10:
            place(sfx, pan(coin(R), R.uniform(-0.6, 0.6)), tl + R.uniform(-0.01, 0.01), 0.22 * (1 - i / 70))
    place(sfx, sleigh(38.25, 46.5), 0.0, 0.8)
    sfx += 0.15 * convolve_st(sfx, make_ir(0.9, 5))
    sfx *= np.maximum(duck_curve(-4.0), 0)[None, :]

    mix = voice * 1.0 + music * dbg(-11) + sfx * dbg(-6)
    # fim: fade nos últimos 0,6 s
    k = ns(0.6)
    mix[:, -k:] *= np.linspace(1, 0, k) ** 2
    # normaliza para -14 LUFS e limita pico em -1 dBTP
    L = integrated(mix)
    mix *= dbg(-14 - L)
    pk = np.max(np.abs(mix))
    if pk > dbg(-1.2):
        # limitador suave só nos picos
        th = dbg(-3)
        a = np.abs(mix)
        over = a > th
        mix[over] = np.sign(mix[over]) * (th + (dbg(-1.2) - th) * np.tanh((a[over] - th) / (dbg(-1.2) - th)))
    print("LUFS", round(integrated(mix), 2), "pico", round(20 * np.log10(np.max(np.abs(mix))), 2), "dB", "dur", mix.shape[1] / SR)
    os.makedirs(os.path.join(ROOT, "out/joao"), exist_ok=True)
    write_wav(os.path.join(ROOT, "out/joao/mix.wav"), mix)
    write_wav(os.path.join(ROOT, "out/joao/stem_voice.wav"), voice)
    write_wav(os.path.join(ROOT, "out/joao/stem_music.wav"), music * dbg(-11))
    write_wav(os.path.join(ROOT, "out/joao/stem_sfx.wav"), sfx * dbg(-6))


if __name__ == "__main__":
    main()
