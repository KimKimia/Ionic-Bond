"""SRT files for the research Viewing 2 cut (Version B v1.0, 179 s), built by the SAME code as the burned-in subtitles
(src/components/cues.ts with the research line overrides), shifted for the three 5 s Henti cards.
A cue that runs across a Henti point is shown up to the pause and again after the card (as on screen).
Each card gets a cue with its question in square brackets.
Outputs 06-subtitles/research-v1.0/viewing2-bm.srt, -en.srt and -bm-en.srt.
(Viewing 1 has no narration, so it has no subtitle file.)"""
import json, os, subprocess, tempfile

FPS = 30
SCENE_LEN = {1: 16, 2: 27, 3: 27, 4: 34, 5: 17, 6: 25, 7: 15}
HENTI = {
    1: ("Ke manakah elektron bertanda emas pergi? Berapakah jumlah elektron sebelum dan selepas?",
        "Where did the gold-marked electron go? What is the total number of electrons before and after?"),
    2: ("Kira proton dan elektron, kemudian tentukan cas setiap ion. (Cas = proton − elektron)",
        "Count the protons and electrons, then work out the charge of each ion. (Charge = protons − electrons)"),
    3: ("Berapakah jiran bercas berlawanan bagi setiap ion? Adakah garam terdiri daripada pasangan ion yang berasingan?",
        "How many oppositely charged neighbours does each ion have? Is salt made of separate ion pairs?"),
}

with tempfile.TemporaryDirectory() as d:
    entry = os.path.join("tools", "_srt_research_entry.ts")
    with open(entry, "w") as f:
        f.write('import { sceneCues } from "../src/components/cues";\n'
                'import { realT } from "../src/scenes/timewarp";\n'
                'import { RESEARCH_LINES, HENTI1_DESIGN_T, HENTI3_DESIGN_T, HENTI_SECONDS } from "../src/versionB/research";\n'
                'console.log(JSON.stringify({ scenes: [1, 2, 3, 4, 5, 6, 7].map((s) => sceneCues(s, 52, RESEARCH_LINES)),\n'
                '  h1: Math.round(realT(3, HENTI1_DESIGN_T) * 30) / 30, h3: Math.round(realT(6, HENTI3_DESIGN_T) * 30) / 30, hs: HENTI_SECONDS }));\n')
    try:
        subprocess.run(["npx", "esbuild", entry, "--bundle", "--platform=node", "--log-level=error", f"--outfile={d}/srt.js"], check=True)
        data = json.loads(subprocess.check_output(["node", f"{d}/srt.js"]))
    finally:
        os.remove(entry)

h1, h3, HS = data["h1"], data["h3"], data["hs"]
# film time (164 s film) of each scene start, and the Henti points in film time
start, t = {}, 0
for s in range(1, 8):
    start[s] = t
    t += SCENE_LEN[s]
pauses = [(start[3] + h1, 1), (start[4], 2), (start[6] + h3, 3)]  # (film time, Henti number)

def out_time(x, after=False):
    """film time -> Viewing 2 time. At a pause point itself, `after` picks the side after the card."""
    shift = sum(HS for p, _ in pauses if x > p or (after and x == p))
    return x + shift

cues = []
for i, sc in enumerate(data["scenes"]):
    for c in sc:
        a, b = start[i + 1] + c["start"], start[i + 1] + c["end"]
        cut = [p for p, _ in pauses if a < p < b]
        pieces = [(a, cut[0]), (cut[0], b)] if cut else [(a, b)]
        for k, (x, y) in enumerate(pieces):
            cues.append([out_time(x, after=k > 0), out_time(y), c["bm"], c["en"]])
for p, n in pauses:
    o = out_time(p)
    cues.append([o + 0.15, o + HS - 0.15, f"[HENTI {n}] " + HENTI[n][0], f"[PAUSE {n}] " + HENTI[n][1]])
cues.sort(key=lambda c: c[0])
for i in range(len(cues) - 1):
    cues[i][1] = min(cues[i][1], cues[i + 1][0])
total = 164 + 3 * HS
assert cues[-1][1] < total and all(c[0] < c[1] for c in cues), "cue order"

def ts(x):
    ms = round(x * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
os.makedirs("06-subtitles/research-v1.0", exist_ok=True)
def write(path, fn):
    with open(path, "w", encoding="utf-8") as f:
        for n, c in enumerate(cues, 1):
            f.write(f"{n}\n{ts(c[0])} --> {ts(c[1])}\n{fn(c)}\n\n")
write("06-subtitles/research-v1.0/viewing2-bm.srt", lambda c: c[2])
write("06-subtitles/research-v1.0/viewing2-en.srt", lambda c: c[3])
write("06-subtitles/research-v1.0/viewing2-bm-en.srt", lambda c: c[2] + "\n" + c[3])
print(len(cues), "cues; Henti at", [ts(out_time(p)) for p, _ in pauses], "; last ends", ts(cues[-1][1]))
