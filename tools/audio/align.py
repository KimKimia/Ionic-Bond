"""Speech alignment helpers (numpy only): MFCC features, speech-frame detection and DTW.
Used to find scenes/takes in a long recording by matching against the previous recording of the
same script, and to map word times from an old take onto a new take."""
import subprocess, numpy as np

SR = 16000
HOP = 160  # 10 ms
WIN = 400  # 25 ms


def load(path, sr=SR):
    raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", path, "-af", "highpass=f=70", "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"])
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def _mel(n_fft=512, n_mels=26, sr=SR, fmin=80, fmax=7600):
    hz2mel = lambda f: 2595 * np.log10(1 + f / 700)
    mel2hz = lambda m: 700 * (10 ** (m / 2595) - 1)
    pts = mel2hz(np.linspace(hz2mel(fmin), hz2mel(fmax), n_mels + 2))
    bins = np.floor((n_fft + 1) * pts / sr).astype(int)
    fb = np.zeros((n_mels, n_fft // 2 + 1))
    for m in range(1, n_mels + 1):
        a, b, c = bins[m - 1], bins[m], bins[m + 1]
        fb[m - 1, a:b] = (np.arange(a, b) - a) / max(b - a, 1)
        fb[m - 1, b:c] = (c - np.arange(b, c)) / max(c - b, 1)
    return fb


_FB = _mel()
_DCT = np.cos(np.pi / 26 * (np.arange(26)[None, :] + 0.5) * np.arange(1, 13)[:, None])  # c1..c12 (no energy term)


def features(x):
    """Returns (mfcc [frames x 12], frame energy in dB)."""
    x = np.append(x[0], x[1:] - 0.97 * x[:-1])
    n = 1 + (len(x) - WIN) // HOP
    fr = np.lib.stride_tricks.sliding_window_view(x, WIN)[::HOP][:n] * np.hamming(WIN)
    p = np.abs(np.fft.rfft(fr, 512)) ** 2
    mfcc = np.log(p @ _FB.T + 1e-10) @ _DCT.T
    db = 10 * np.log10(np.mean(fr ** 2, axis=1) + 1e-12)
    return mfcc, db


def speech_mask(db, above=14):
    floor = np.percentile(db, 10)
    m = db > floor + above
    # fill holes < 0.15 s, drop blips < 0.06 s
    out = m.copy()
    i = 0
    while i < len(m):
        j = i
        while j < len(m) and m[j] == m[i]:
            j += 1
        if not m[i] and j - i < 15 and i > 0 and j < len(m):
            out[i:j] = True
        if m[i] and j - i < 6:
            out[i:j] = False
        i = j
    return out


def norm(f):
    return (f - f.mean(0)) / (f.std(0) + 1e-8)


def cost(a, b):
    """Cosine distance between every frame of a and b."""
    an = a / (np.linalg.norm(a, axis=1, keepdims=True) + 1e-8)
    bn = b / (np.linalg.norm(b, axis=1, keepdims=True) + 1e-8)
    return 1 - an @ bn.T


def subseq_dtw(q, r):
    """Find q (query) anywhere inside r. Steps from the previous query frame: r+0, r+1, r+2
    (the reference may run at 0-2x the query speed). Returns per-end-position normalised cost and
    a backtrack function."""
    C = cost(q, r)
    n, m = C.shape
    D = np.full((n, m), np.inf)
    P = np.zeros((n, m), dtype=np.int8)
    D[0] = C[0]
    for i in range(1, n):
        prev = D[i - 1]
        c0 = prev
        c1 = np.concatenate([[np.inf], prev[:-1]])
        c2 = np.concatenate([[np.inf, np.inf], prev[:-2]])
        st = np.stack([c1, c0, c2])  # prefer the diagonal on ties
        k = np.argmin(st, axis=0)
        D[i] = C[i] + st[k, np.arange(m)]
        P[i] = np.array([1, 0, 2])[k]

    def path(end):
        j = end
        out = [(n - 1, j)]
        for i in range(n - 1, 0, -1):
            j -= int(P[i, j])
            out.append((i - 1, j))
        return out[::-1]

    return D[-1] / n, path


def dtw_path(a, b):
    """Full (start-to-end) DTW between two sequences; returns list of (i, j)."""
    C = cost(a, b)
    n, m = C.shape
    D = np.full((n + 1, m + 1), np.inf)
    D[0, 0] = 0
    for i in range(1, n + 1):
        row = D[i]
        prev = D[i - 1]
        ci = C[i - 1]
        # vertical + diagonal from previous row (vectorised), horizontal needs a running pass
        base = np.minimum(prev[1:], prev[:-1])
        row[1:] = ci + base
        for j in range(1, m + 1):
            h = row[j - 1] + ci[j - 1]
            if h < row[j]:
                row[j] = h
    i, j = n, m
    out = []
    while i > 0 and j > 0:
        out.append((i - 1, j - 1))
        k = np.argmin([D[i - 1, j - 1], D[i - 1, j], D[i, j - 1]])
        if k == 0:
            i, j = i - 1, j - 1
        elif k == 1:
            i -= 1
        else:
            j -= 1
    return out[::-1]
