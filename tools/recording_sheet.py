"""Build the own-voice recording sheet (all 7 scenes) from narration.json + delivery-cues.json.
Checks that every 'say' line contains exactly the approved spoken words."""
import json, re, sys
nar = json.load(open("01-scripts/narration.json"))
cues = json.load(open("05-audio/delivery-cues.json"))["lines"]
timing = {s["id"]: s for s in json.load(open("05-audio/narration-timing.json"))["scenes"]}
SCENE_SECONDS = {1: 16, 2: 27, 3: 27, 4: 34, 5: 17, 6: 25, 7: 15}  # picture length of each scene (src/scenes)
CHANGED = {"6.2", "6.3", "7.1"}  # wording changed in script v1.2
OUT = "05-audio/recording-sheets/full-retake-scenes-1-7.md"

def words(s):
    s = s.replace("**", "").replace("…", " ")
    return re.sub(r"\s+", " ", s).strip()

out = [f"# Recording sheet: full retake, Scenes 1–7 (script {nar['version']})", "",
       "Generated from `01-scripts/narration.json` and `05-audio/delivery-cues.json` by `tools/recording_sheet.py`. Do not edit by hand.", "",
       "Three lines have new words (marked **⟵ NEW**): 6.2 *seribu juta trilion*, 6.3 and 7.1 *kekisi ion*. Everything else is the same words as before.", "",
       "## Before you press record",
       "- Record **all scenes in one session** (same room, same day), so the voice sounds the same throughout.",
       "- Quiet room; fan/aircon off for a moment; **Do Not Disturb** on; **Bluetooth off** (so the phone's own microphone is used).",
       "- Phone recorder at highest quality, about **one hand-span (15–20 cm)** from your mouth, slightly to the side.",
       "- Drink some water; take a short break between scenes.", "",
       "## How to record",
       "- **One file per scene**, named **scene1** … **scene7**.",
       "- In each file: press record, stay **silent for 3 seconds**, then read the scene **twice** (two takes), with 1–2 s of silence between lines.",
       "- **Keep within the time limit** of each scene (one take, from the first word to the last). The animation is timed to fit the scene, so a much longer reading will not fit. A little shorter is fine.", "",
       "**Marks:** **bold** = a little extra stress · … = short pause.", ""]
errors = []
for sc in nar["scenes"]:
    sid = sc["id"]
    last = timing[sid]["narrationSeconds"]
    limit = SCENE_SECONDS[sid] - 1.0
    out += [f"## Scene {sid}: {sc['titleBM']} ({sc['titleEN']}) · file name **scene{sid}**", "",
            f"Time limit for one take: **{limit:.0f} s** (last time you took {last:.1f} s).", ""]
    for ln in sc["lines"]:
        c = cues[ln["id"]]
        if words(c["say"]) != re.sub(r"\s+", " ", ln["spoken"]).strip():
            errors.append(ln["id"])
        out += [f"**{ln['id']}** {c['say']}{'  **⟵ NEW**' if ln['id'] in CHANGED else ''}", f"> {c['how']}", ""]
out += ["## Pronunciation reminders", ""]
for w, p in nar["pronunciation"]:
    out.append(f"- **{w}**: {p}")
out += ["", "## Send it",
        "1. Upload the 7 files to the same Google Drive audio folder as before (any format: .m4a, .mp3, .wav).",
        "2. Tell Claude \"uploaded\".", "",
        "Your recordings stay private: they are never put in the GitHub repository."]
open(OUT, "w").write("\n".join(out) + "\n")
if errors:
    sys.exit(f"Wording mismatch in lines: {errors}")
print(f"OK: {OUT} written, wording matches the approved script for all lines")
