# Spectral gating denoiser (noise profile from a silent region), numpy only.
import sys, numpy as np
inp, out, n0, n1 = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
red_db = float(sys.argv[5]) if len(sys.argv) > 5 else 18.0
sr = 48000
x = np.fromfile(inp, dtype=np.float32).astype(np.float64)
N, H = 2048, 512
win = np.hanning(N)
pad = np.concatenate([np.zeros(N), x, np.zeros(N)])
frames = np.lib.stride_tricks.sliding_window_view(pad, N)[::H] * win
S = np.fft.rfft(frames, axis=1)
mag = np.abs(S)
t = (np.arange(len(frames)) * H - N) / sr
nm = mag[(t >= n0) & (t <= n1)]
mu, sd = nm.mean(0), nm.std(0)
thr = mu + 1.5 * sd
# soft mask: 1 where clearly above noise threshold, floor elsewhere
floor = 10 ** (-red_db / 20)
ratio = mag / (thr + 1e-12)
mask = np.clip((ratio - 1.0) / 1.0, 0, 1)
mask = floor + (1 - floor) * mask
# smooth mask over time (5 frames) and frequency (5 bins)
k = np.ones(5) / 5
mask = np.apply_along_axis(lambda v: np.convolve(v, k, 'same'), 0, mask)
mask = np.apply_along_axis(lambda v: np.convolve(v, k, 'same'), 1, mask)
Y = np.fft.irfft(S * mask, n=N, axis=1) * win
y = np.zeros(len(pad))
wsum = np.zeros(len(pad))
for i, fr in enumerate(Y):
    y[i * H:i * H + N] += fr
    wsum[i * H:i * H + N] += win ** 2
y = y / np.maximum(wsum, 1e-8)
y = y[N:N + len(x)]
y.astype(np.float32).tofile(out)
