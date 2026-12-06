"""Map times in an old narration clip onto a new reading of the same script (DTW on MFCCs).
usage: map_times.py old.wav new.wav t1 t2 ...   -> prints the new time for each old time"""
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0])
from align import load, features, norm, cost

def mapper(old, new):
    fo, _ = features(load(old)); fn, _ = features(load(new))
    a, b = norm(fo), norm(fn)
    C = cost(a, b)
    n, m = C.shape
    # DTW with steps (1,1),(1,2),(2,1) [slope 0.5-2] plus (1,0)/(0,1) at small extra cost, vectorised by anti-diagonals is
    # complex; a simple O(nm) pass in numpy per row with a running horizontal min is enough for <40 s clips.
    D = np.full((n + 1, m + 1), np.inf); D[0, 0] = 0
    for i in range(1, n + 1):
        diag = D[i - 1, :-1] + C[i - 1]
        up = D[i - 1, 1:] + C[i - 1] * 1.2
        row = np.minimum(diag, up)
        # horizontal steps: row[j] = min(row[j], row[j-1] + 1.2*C[i-1, j]) -> cumulative scan
        c = C[i - 1] * 1.2
        out = np.empty(m); best = np.inf
        for j in range(m):
            best = min(row[j], best + c[j]); out[j] = best
        D[i, 1:] = out
    i, j = n, m; path = []
    while i > 0 and j > 0:
        path.append((i - 1, j - 1))
        k = int(np.argmin([D[i - 1, j - 1], D[i - 1, j], D[i, j - 1]]))
        i, j = (i - 1, j - 1) if k == 0 else (i - 1, j) if k == 1 else (i, j - 1)
    path = np.array(path[::-1])
    oi, nj = path[:, 0] * 0.01, path[:, 1] * 0.01
    return lambda t: float(np.interp(t, oi, nj)), path

if __name__ == "__main__":
    f, _ = mapper(sys.argv[1], sys.argv[2])
    print(" ".join(f"{f(float(t)):.2f}" for t in sys.argv[3:]))
