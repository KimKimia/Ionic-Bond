"""SRT files for the full 16:9 film, built by the SAME code as the burned-in subtitles
(src/components/cues.ts, 16:9 rule: max 52 chars per BM cue), bundled with esbuild and run in Node.
Outputs 06-subtitles/ionic-bond-bm.srt, -en.srt and -bm-en.srt (bilingual, BM line then EN line)."""
import json, os, subprocess, tempfile
SCENE_START = {1: 0, 2: 16, 3: 43, 4: 70, 5: 104, 6: 121, 7: 146}

with tempfile.TemporaryDirectory() as d:
    entry = os.path.join("tools", "_srt_entry.ts")
    with open(entry, "w") as f:
        f.write('import { sceneCues } from "../src/components/cues";\n'
                'console.log(JSON.stringify([1, 2, 3, 4, 5, 6, 7].map((s) => sceneCues(s, 52))));\n')
    try:
        subprocess.run(["npx", "esbuild", entry, "--bundle", "--platform=node", "--log-level=error", f"--outfile={d}/srt.js"], check=True)
        scenes = json.loads(subprocess.check_output(["node", f"{d}/srt.js"]))
    finally:
        os.remove(entry)
cues = [[SCENE_START[i + 1] + c["start"], SCENE_START[i + 1] + c["end"], c["bm"], c["en"]] for i, sc in enumerate(scenes) for c in sc]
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
