"""SRT files for the full 16:9 film, built with the SAME rules as src/components/Subtitles.tsx
(split at punctuation, max 52 chars per BM cue, time shared by character length, +0.6 s narration offset).
Outputs 06-subtitles/ionic-bond-bm.srt, -en.srt and -bm-en.srt (bilingual, BM line then EN line)."""
import json, re
narr = json.load(open("01-scripts/narration.json"))
tim = json.load(open("05-audio/narration-timing.json"))
OFFSET, MAXC = 0.6, 52
SCENE_START = {1: 0, 2: 16, 3: 43, 4: 70, 5: 104, 6: 121, 7: 146}

def split(text, parts):
    if parts == 1: return [text]
    out, rest = [], text
    for p in range(parts, 1, -1):
        target = len(rest) / p
        cands = [m.start() + 2 for m in re.finditer(r"[,:;.?!] ", rest)]
        pool = cands or [m.start() + 1 for m in re.finditer(r" ", rest)]
        cut = pool[0]
        for b in pool:
            if abs(b - target) < abs(cut - target): cut = b
        out.append(rest[:cut].strip()); rest = rest[cut:].strip()
    out.append(rest)
    return out

cues = []
for sc in narr["scenes"]:
    tm = next(s for s in tim["scenes"] if s["id"] == sc["id"])
    base = SCENE_START[sc["id"]]
    for i, ln in enumerate(sc["lines"]):
        a, b = tm["lines"][i]
        parts = -(-len(ln["bm"]) // MAXC)
        B, E = split(ln["bm"], parts), split(ln["en"], parts)
        total = sum(len(x) for x in B); t = a
        for k, bm in enumerate(B):
            dt = (b - a) * len(bm) / total
            end = t + dt + OFFSET + (0.25 if k == len(B) - 1 else 0)
            cues.append([base + t + OFFSET, base + end, bm, E[k] if k < len(E) else ""])
            t += dt
# no overlaps: a cue ends where the next one starts
for i in range(len(cues) - 1):
    cues[i][1] = min(cues[i][1], cues[i + 1][0])
assert cues[-1][1] < 164 and all(c[0] < c[1] for c in cues)

def ts(x):
    ms = round(x * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
def write(path, fn):
    with open(path, "w", encoding="utf-8") as f:
        for n, c in enumerate(cues, 1): f.write(f"{n}\n{ts(c[0])} --> {ts(c[1])}\n{fn(c)}\n\n")
write("06-subtitles/ionic-bond-bm.srt", lambda c: c[2])
write("06-subtitles/ionic-bond-en.srt", lambda c: c[3])
write("06-subtitles/ionic-bond-bm-en.srt", lambda c: c[2] + "\n" + c[3])
print(len(cues), "cues; last ends", ts(cues[-1][1]))
