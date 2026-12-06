"""Clean one scene recording, extract the chosen take, shorten long pauses, align lines.
usage: build_scene.py raw.m4a seg.json take_index lines.json out.wav out_lines.json [break_times]
break_times (optional): comma-separated times (s, in raw.m4a) of the pauses between lines, e.g. mapped from an
earlier reading with map_times.py; the nearest pause to each is used as the line break instead of the estimate."""
import sys, json, re, subprocess, numpy as np
raw, segf, ti, linesf, outw, outj = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4], sys.argv[5], sys.argv[6]
SR = 48000
dec = lambda p, sr: np.frombuffer(subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", p, "-af", "highpass=f=70", "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"]), dtype=np.float32).astype(np.float64)
x = dec(raw, SR)
seg = json.load(open(segf)); take = seg["takes"][ti]
spoken = json.load(open(linesf))
# ---------- noise profile: quietest 1.2 s window outside speech ----------
hop = int(0.02 * SR)
e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) + 1e-12 for i in range(0, len(x) - hop, hop)])
w = 60
mov = np.convolve(e, np.ones(w) / w, "valid")
qi = int(np.argmin(mov)); n0, n1 = qi * hop, (qi + w) * hop
# ---------- spectral gating denoise ----------
N, H = 2048, 512; win = np.hanning(N)
pad = np.concatenate([np.zeros(N), x, np.zeros(N)])
fr = np.lib.stride_tricks.sliding_window_view(pad, N)[::H] * win
S = np.fft.rfft(fr, axis=1); mag = np.abs(S)
idx = np.arange(len(fr)) * H - N
nm = mag[(idx >= n0) & (idx + N <= n1)]
mu, sd = nm.mean(0), nm.std(0); thr = mu + 1.5 * sd
floor = 10 ** (-20 / 20)
mask = floor + (1 - floor) * np.clip(mag / (thr + 1e-12) - 1.0, 0, 1)
k = np.ones(5) / 5
mask = np.apply_along_axis(lambda v: np.convolve(v, k, "same"), 0, mask)
mask = np.apply_along_axis(lambda v: np.convolve(v, k, "same"), 1, mask)
Y = np.fft.irfft(S * mask, n=N, axis=1) * win
y = np.zeros(len(pad)); ws = np.zeros(len(pad))
for i, f in enumerate(Y): y[i * H:i * H + N] += f; ws[i * H:i * H + N] += win ** 2
y = (y / np.maximum(ws, 1e-8))[N:N + len(x)]
# hum peaks (< 500 Hz) in noise window -> notch list
nf = np.fft.rfftfreq(N, 1 / SR); nmu = 20 * np.log10(mu + 1e-12)
hums = []
for i in range(3, len(nf)):
    if nf[i] > 500: break
    if nmu[i] > np.median(nmu[max(0, i - 8):i + 9]) + 8 and nmu[i] == nmu[max(0, i - 2):i + 3].max(): hums.append(round(float(nf[i]), 1))
# ---------- chosen take: speech chunks, shorten pauses ----------
a, b = take["start"], take["end"]
s0, s1 = int(max(0, a - 0.15) * SR), int(min(len(y) / SR, b + 0.25) * SR)
t = y[s0:s1]
e = np.array([np.sqrt(np.mean(t[i:i + hop] ** 2)) + 1e-12 for i in range(0, len(t) - hop, hop)])
db = 20 * np.log10(e); thr_db = 20 * np.log10(np.percentile(e, 10)) + 14
sp = db > thr_db
runs, st = [], None
for i, v in enumerate(sp):
    if v and st is None: st = i
    if not v and st is not None: runs.append([st, i]); st = None
if st is not None: runs.append([st, len(sp)])
M = []
for r in runs:
    if M and r[0] - M[-1][1] < 9: M[-1][1] = r[1]
    else: M.append(list(r))
M = [r for r in M if r[1] - r[0] >= 4]
PRE, POST = 0.10, 0.18
chunks = [[max(0, r[0] * 0.02 - PRE), min(len(t) / SR, r[1] * 0.02 + POST)] for r in M]
# merge overlapping
C = []
for c in chunks:
    if C and c[0] <= C[-1][1]: C[-1][1] = max(C[-1][1], c[1])
    else: C.append(c)
gaps = [C[i + 1][0] - C[i][1] for i in range(len(C) - 1)]
nl = len(spoken)
# ---------- align lines: choose nl-1 line breaks among gaps (DP on expected durations) ----------
def syl(s): return len(re.findall(r"[aeiou]+", s.lower())) + 2 * s.count(":") + s.count(",")
exp = np.array([syl(l) for l in spoken], float)
dur = np.array([c[1] - c[0] for c in C]); G = np.array(gaps)
best = None
import itertools
from functools import lru_cache
total_sp = dur.sum(); e_frac = exp / exp.sum()
@lru_cache(None)
def dp(ci, li):
    # assign chunks ci.. to lines li..; returns (cost, breaks)
    if li == nl - 1:
        d = dur[ci:].sum(); return ((d / total_sp - e_frac[li]) ** 2 * 100, ())
    res = (1e18, ())
    for cj in range(ci + 1, len(C) - (nl - 1 - li) + 1):
        d = dur[ci:cj].sum()
        c0 = (d / total_sp - e_frac[li]) ** 2 * 100 - 0.6 * G[cj - 1]
        sub = dp(cj, li + 1)
        if c0 + sub[0] < res[0]: res = (c0 + sub[0], (cj - 1,) + sub[1])
    return res
cost, breaks = dp(0, 0)
if len(sys.argv) > 7:  # forced line breaks: pause nearest to each given time
    bt = [float(v) - max(0, a - 0.15) for v in sys.argv[7].split(",")]
    for tb in bt:  # no real pause within 0.25 s: split the chunk at its quietest point near the given time
        mids = [(C[i][1] + C[i + 1][0]) / 2 for i in range(len(C) - 1)]
        if mids and min(abs(m - tb) for m in mids) < 0.25:
            continue
        ci = next(i for i, c in enumerate(C) if c[0] < tb < c[1])
        lo, hi = int((tb - 0.3) / 0.02), int((tb + 0.3) / 0.02)
        sp = (lo + int(np.argmin(e[lo:hi]))) * 0.02
        C[ci:ci + 1] = [[C[ci][0], sp], [sp, C[ci][1]]]
    gaps = [C[i + 1][0] - C[i][1] for i in range(len(C) - 1)]
    mids = [(C[i][1] + C[i + 1][0]) / 2 for i in range(len(C) - 1)]
    breaks = tuple(sorted(int(np.argmin([abs(m - t) for m in mids])) for t in bt))
    assert len(set(breaks)) == nl - 1, "forced breaks must fall in different pauses"
LINE_GAP, IN_GAP = 0.75, 0.42
newgap = [min(g, LINE_GAP if i in breaks else IN_GAP) for i, g in enumerate(gaps)]
# ---------- reassemble with short crossfades (keep natural room tone in gaps) ----------
XF = int(0.02 * SR)
out = np.zeros(0); lines = []; cur = [0.0]
def append(seg):
    global out
    if len(out) and len(seg) > XF:
        r = np.linspace(0, 1, XF); out[-XF:] = out[-XF:] * (1 - r) + seg[:XF] * r; out = np.concatenate([out, seg[XF:]])
    else: out = np.concatenate([out, seg])
line_starts, line_ends = [], []
li = 0; line_starts.append(0.0)
for i, c in enumerate(C):
    piece = t[int(c[0] * SR):int(c[1] * SR)]
    append(piece)
    if i < len(C) - 1:
        g = newgap[i]; ga, gb = C[i][1], C[i + 1][0]
        if gaps[i] <= g + 1e-6: gp = t[int(ga * SR):int(gb * SR)]
        else:
            h = g / 2; gp = np.concatenate([t[int(ga * SR):int((ga + h) * SR)], t[int((gb - h) * SR):int(gb * SR)]])
        if i in breaks:
            line_ends.append(len(out) / SR + 0.05)
            append(gp); line_starts.append(len(out) / SR - 0.05)
        else: append(gp)
line_ends.append(len(out) / SR)
fi = int(0.05 * SR); out[:fi] *= np.linspace(0, 1, fi); fo = int(0.12 * SR); out[-fo:] *= np.linspace(1, 0, fo)
out.astype(np.float32).tofile(outw + ".f32")
json.dump({"hums": hums, "orig_dur": round(b - a, 2), "new_dur": round(len(out) / SR, 2),
           "lines": [[round(s, 2), round(e, 2)] for s, e in zip(line_starts, line_ends)], "noise_window": [round(n0 / SR, 2), round(n1 / SR, 2)]}, open(outj, "w"))
print(outj, "dur %.2f -> %.2f" % (b - a, len(out) / SR), "lines", " ".join("%.1f" % (e - s) for s, e in zip(line_starts, line_ends)), "hums", hums[:6])
