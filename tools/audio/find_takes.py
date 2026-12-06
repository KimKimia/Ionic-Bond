"""Find every take of each scene in one long recording, by matching the previous recording of
each scene (same speaker, same script).
usage: find_takes.py long.m4a old_scene1.wav ... old_scene7.wav > takes.json"""
import sys, json, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0])
from align import load, features, speech_mask, norm, subseq_dtw

def speech_feats(path, step=2):
    f, db = features(load(path))
    m = speech_mask(db)
    idx = np.where(m)[0]
    idx = idx[: len(idx) // step * step]
    g = f[idx].reshape(-1, step, f.shape[1]).mean(1)  # 20 ms
    return g, idx[::step] * 0.01  # time (s) of each kept frame

long_path, olds = sys.argv[1], sys.argv[2:]
L, Lt = speech_feats(long_path)
mu, sd = L.mean(0), L.std(0) + 1e-8
Ln = (L - mu) / sd
res = []
for si, op in enumerate(olds, 1):
    Q, _ = speech_feats(op)
    Qn = (Q - Q.mean(0)) / (Q.std(0) + 1e-8)
    score, path = subseq_dtw(Qn.astype(np.float32), Ln.astype(np.float32))
    found = []
    s = score.copy()
    for _ in range(6):  # every good non-overlapping match (cost < 0.48)
        e = int(np.argmin(s))
        if not np.isfinite(s[e]) or s[e] > 0.48:
            break
        p = path(e)
        b = p[0][1]
        found.append({"start": round(float(Lt[b]), 2), "end": round(float(Lt[e]), 2), "cost": round(float(s[e]), 3)})
        lo, hi = max(0, b - len(Q) // 4), min(len(s), e + len(Q) // 4)
        s[lo:hi] = np.inf
    res.append({"scene": si, "matches": sorted(found, key=lambda d: d["start"])})
    print(f"scene {si}: " + "  ".join(f"{d['start']:.1f}-{d['end']:.1f} ({d['cost']})" for d in res[-1]["matches"]), file=sys.stderr)
print(json.dumps(res, indent=1))
