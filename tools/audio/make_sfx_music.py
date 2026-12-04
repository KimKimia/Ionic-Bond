"""Original sound effects and background music, synthesised with numpy (no samples, no licences).
Outputs: public/audio/sfx/*.wav and public/audio/music/bed.ogg"""
import numpy as np, wave, subprocess, os
SR = 48000
rng = np.random.default_rng(7)
def save(path, x, sr=SR):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1: x = np.stack([x, x], 1)
    x = x / max(1e-9, np.abs(x).max()) * 0.89
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((x * 32767).astype("<i2").tobytes())
def t_(d): return np.arange(int(d * SR)) / SR
def onepole(x, fc):  # time-varying one-pole low-pass, fc array or scalar (Hz)
    fc = np.broadcast_to(fc, x.shape); a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = a[i] * s + (1 - a[i]) * x[i]; y[i] = s
    return y
def env(t, a, d):  # attack / exponential decay
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)

os.makedirs("public/audio/sfx", exist_ok=True); os.makedirs("public/audio/music", exist_ok=True)
# whoosh: noise through a sweeping low-pass, sin^2 envelope
t = t_(0.7); n = rng.standard_normal(len(t)); fc = 400 + 3200 * np.sin(np.pi * t / 0.7) ** 2
w = onepole(n, fc) - onepole(n, fc * 0.25); e = np.sin(np.pi * t / 0.7) ** 2
save("public/audio/sfx/whoosh.wav", np.stack([w * e, np.roll(w, 240) * e], 1))
# fwoomp: soft low thump + filtered noise burst
t = t_(1.0); thump = np.sin(2 * np.pi * (70 * t - 15 * t ** 2)) * env(t, 0.01, 0.25)
burst = onepole(rng.standard_normal(len(t)), 500) * env(t, 0.03, 0.3) * 3
save("public/audio/sfx/fwoomp.wav", thump + burst)
# sparkle: little high chimes
t = t_(1.4); x = np.zeros(len(t))
for k in range(9):
    s0 = rng.uniform(0, 0.9); f = rng.uniform(2200, 4800); tt = np.maximum(0, t - s0)
    x += (t >= s0) * np.sin(2 * np.pi * f * tt) * env(tt, 0.004, 0.12) * rng.uniform(0.4, 1)
save("public/audio/sfx/sparkle.wav", np.stack([x, np.roll(x, 300)], 1))
# blip: friendly two-note robot blip
t = t_(0.24); f = np.where(t < 0.1, 880, 1320)
save("public/audio/sfx/blip.wav", np.sin(2 * np.pi * np.cumsum(f) / SR) * env(t % 0.1 + (t >= 0.1) * 0, 0.005, 0.05))
# pop: short upward chirp (question mark)
t = t_(0.16); save("public/audio/sfx/pop.wav", np.sin(2 * np.pi * (500 * t + 1600 * t ** 2)) * env(t, 0.004, 0.05))
# rise: zoom whoosh rising
t = t_(2.0); n = rng.standard_normal(len(t)); fc = 300 * (12 ** (t / 2.0))
r = onepole(n, fc) * (t / 2.0) ** 1.6 + 0.25 * np.sin(2 * np.pi * np.cumsum(220 * (5 ** (t / 2.0))) / SR) * (t / 2.0) ** 2
r *= np.minimum(1, (2.0 - t) / 0.08)
save("public/audio/sfx/rise.wav", np.stack([r, np.roll(r, 200)], 1))

# ---------------- background music: calm, curious ambient bed (D major), 84 BPM ----------------
DUR = 170.0; BPM = 84; beat = 60 / BPM; bar = 4 * beat
t = t_(DUR); L = np.zeros(len(t)); R = np.zeros(len(t))
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
CHORDS = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 64], [43, 50, 54, 59, 62], [45, 52, 57, 59, 64]]  # Dmaj9, Bm9, Gmaj7, Asus
nbars = int(DUR / bar) + 1
for b in range(nbars):
    ch = CHORDS[(b // 2) % 4]; s0 = b * 2 * bar / 2 if False else b * bar
    if b % 2: continue  # each chord lasts 2 bars
    seg = (t >= s0) & (t < s0 + 2 * bar + 2.5)
    tt = t[seg] - s0
    e = np.minimum(1, tt / 1.6) * np.minimum(1, np.maximum(0, (2 * bar + 2.5 - tt)) / 2.5)
    for i, m in enumerate(ch[1:]):
        f = mid(m)
        L[seg] += 0.10 * e * (np.sin(2 * np.pi * f * 0.998 * tt) + 0.18 * np.sin(4 * np.pi * f * tt))
        R[seg] += 0.10 * e * (np.sin(2 * np.pi * f * 1.002 * tt + 0.7) + 0.18 * np.sin(4 * np.pi * f * tt + 0.3))
    f0 = mid(ch[0] - 12)
    bass = 0.16 * e * np.sin(2 * np.pi * f0 * tt)
    L[seg] += bass; R[seg] += bass
# gentle plucked arpeggio (8th notes) with echo, from bar 2
pl = np.zeros(len(t))
for k in range(int(DUR / (beat / 2))):
    s0 = k * beat / 2
    if s0 < bar * 2: continue
    ch = CHORDS[(int(s0 // bar) // 2) % 4]
    m = ch[1:][[0, 2, 1, 3, 2, 1, 3, 2][k % 8]] + 12
    i0 = int(s0 * SR); n = int(0.9 * SR); tt = np.arange(n) / SR
    if i0 + n > len(t): break
    pl[i0:i0 + n] += 0.07 * np.sin(2 * np.pi * mid(m) * tt) * env(tt, 0.004, 0.22) * (0.8 + 0.2 * np.sin(k))
d = int(beat * 0.75 * SR); echo = pl.copy()
for rep in range(1, 4): echo[d * rep:] += pl[:-d * rep] * (0.33 ** rep)
L += echo; R += np.roll(echo, int(0.012 * SR))
# soft low-pass and fades
L = onepole(L, 4500); R = onepole(R, 4500)
fade = np.minimum(1, t / 3) * np.minimum(1, (DUR - t) / 4)
mix = np.stack([L * fade, R * fade], 1)
save("public/audio/music/_bed.wav", mix)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "public/audio/music/_bed.wav", "-af", "loudnorm=I=-30:TP=-6:LRA=7", "-ar", "48000", "-c:a", "libvorbis", "-q:a", "5", "public/audio/music/bed.ogg"], check=True)
os.remove("public/audio/music/_bed.wav")
print("ok")
