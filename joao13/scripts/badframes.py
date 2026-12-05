# acha quadros corrompidos (mosaico do WebGL por software): pulo isolado em relação aos vizinhos ou padrão repetido
import sys, subprocess, numpy as np
src = sys.argv[1]
raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", src, "-vf", "scale=54:96,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, 96, 54).astype(float)
n = len(a)
d = np.abs(np.diff(a, axis=0)).mean(axis=(1, 2))
bad = set()
for i in range(1, n - 1):
    if d[i - 1] > 8 and d[i] > 8 and np.abs(a[i - 1] - a[i + 1]).mean() < 0.7 * min(d[i - 1], d[i]):
        bad.add(i)
def rep(x):
    return max(1 / (np.abs(x[s:] - x[:-s]).mean() + 1) for s in range(8, 40))
t = np.array([rep(x) for x in a])
med = np.median(t)
for i in range(n):
    if t[i] > 3 * med:
        bad.add(i)
bad = sorted(bad)
print(len(bad), file=sys.stderr)
print(",".join(map(str, bad)))
