# Segment a scene recording into takes and lines using energy + gap ranking.
import sys, json, re, subprocess, numpy as np
path, nlines, ntakes = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
sr = 16000
raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"])
x = np.frombuffer(raw, dtype=np.float32)
hop = int(0.02 * sr)
e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) + 1e-9 for i in range(0, len(x) - hop, hop)])
db = 20 * np.log10(e)
floor = np.percentile(db, 10)
thr = floor + 14
sp = db > thr
# fill tiny holes (< 0.18 s) and drop blips (< 0.08 s)
def runs(m):
    r, s = [], None
    for i, v in enumerate(m):
        if v and s is None: s = i
        if not v and s is not None: r.append([s, i]); s = None
    if s is not None: r.append([s, len(m)])
    return r
R = runs(sp)
M = []
for a, b in R:
    if M and a - M[-1][1] < 9: M[-1][1] = b
    else: M.append([a, b])
M = [[a, b] for a, b in M if b - a >= 4]
T = lambda f: round(f * 0.02, 2)
gaps = [(M[i + 1][0] - M[i][1], i) for i in range(len(M) - 1)]
# take boundaries: ntakes-1 largest gaps
tb = sorted(i for _, i in sorted(gaps, reverse=True)[:ntakes - 1])
groups, start = [], 0
for i in tb: groups.append(M[start:i + 1]); start = i + 1
groups.append(M[start:])
out = {"floor_db": round(float(floor), 1), "takes": []}
for g in groups:
    gg = [(g[i + 1][0] - g[i][1], i) for i in range(len(g) - 1)]
    lb = sorted(i for _, i in sorted(gg, reverse=True)[:nlines - 1])
    lines, s = [], 0
    for i in lb: lines.append(g[s:i + 1]); s = i + 1
    lines.append(g[s:])
    L = [[T(l[0][0]), T(l[-1][1])] for l in lines if l]
    out["takes"].append({"start": T(g[0][0]), "end": T(g[-1][1]), "dur": round(T(g[-1][1]) - T(g[0][0]), 2), "lines": L,
                         "min_line_gap": T(min([v for v, _ in gg] or [0]) if False else sorted([v for v, _ in gg], reverse=True)[nlines - 2] if len(gg) >= nlines - 1 else 0)})
print(json.dumps(out))
