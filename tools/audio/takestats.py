import sys, json, subprocess, numpy as np
path, segf = sys.argv[1], sys.argv[2]
sr = 16000
x = np.frombuffer(subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"]), dtype=np.float32)
seg = json.load(open(segf))
hop, win = int(0.02 * sr), int(0.04 * sr)
for k, t in enumerate(seg["takes"]):
    s = x[int(t["start"] * sr):int(t["end"] * sr)]
    e = np.array([np.sqrt(np.mean(s[i:i + hop] ** 2)) + 1e-9 for i in range(0, len(s) - hop, hop)])
    db = 20 * np.log10(e); voiced_t = np.mean(db > seg["floor_db"] + 14) * t["dur"]
    f0 = []
    for i in range(0, len(s) - win, hop):
        fr = s[i:i + win]
        if np.sqrt(np.mean(fr ** 2)) < 0.01: continue
        fr = fr - fr.mean(); ac = np.correlate(fr, fr, "full")[win - 1:]
        lo, hi = int(sr / 400), int(sr / 75); lag = lo + np.argmax(ac[lo:hi])
        if ac[lag] / ac[0] > 0.45: f0.append(sr / lag)
    f0 = np.array(f0); st = 12 * np.log2(f0 / np.median(f0))
    pk = 20 * np.log10(np.max(np.abs(s)) + 1e-9)
    print(f"  T{k+1} dur {t['dur']:5.2f}  speech {voiced_t:5.2f}  pauses {t['dur']-voiced_t:5.2f}  pitch-range {np.percentile(st,95)-np.percentile(st,5):4.1f} st  peak {pk:5.1f}")
