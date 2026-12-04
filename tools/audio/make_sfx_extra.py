"""Extra original SFX for Scenes 2-7 (numpy only). Separate seed so the approved music/SFX are unchanged.
Outputs: public/audio/sfx/{tick,chime,snap,hum}.wav"""
import numpy as np, wave
SR = 48000
rng = np.random.default_rng(11)
def save(path, x):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1: x = np.stack([x, x], 1)
    x = x / max(1e-9, np.abs(x).max()) * 0.89
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())
def t_(d): return np.arange(int(d * SR)) / SR
def env(t, a, d): return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
# tick: tiny soft glassy tick (an electron appearing)
t = t_(0.12); save("public/audio/sfx/tick.wav", np.sin(2*np.pi*2600*t) * env(t, 0.002, 0.018) + 0.4*np.sin(2*np.pi*5200*t)*env(t,0.001,0.008))
# chime: warm two-note bell (title cards)
t = t_(1.6); x = np.zeros(len(t))
for s0, f in [(0, 784), (0.12, 1175)]:
    tt = np.maximum(0, t - s0); g = (t >= s0)
    x += g * (np.sin(2*np.pi*f*tt) + 0.3*np.sin(2*np.pi*2.01*f*tt) + 0.12*np.sin(2*np.pi*3.02*f*tt)) * env(tt, 0.004, 0.45)
save("public/audio/sfx/chime.wav", np.stack([x, np.roll(x, 260)], 1))
# snap: soft magnetic "clunk" (ions settling)
t = t_(0.35); save("public/audio/sfx/snap.wav", np.sin(2*np.pi*(180*t - 120*t**2)) * env(t, 0.003, 0.06) + 0.25*rng.standard_normal(len(t))*env(t, 0.001, 0.01))
# hum: gentle swelling pad (attraction field), 2.5 s
t = t_(2.5); e = np.sin(np.pi * t / 2.5) ** 2
x = sum(np.sin(2*np.pi*f*t + p) for f, p in [(220, 0), (277.2, 1), (329.6, 2), (440, 0.5)]) * e
save("public/audio/sfx/hum.wav", np.stack([x, np.roll(x, 400)], 1))
print("ok")
