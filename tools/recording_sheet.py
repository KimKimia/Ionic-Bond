"""Build the own-voice recording sheet from narration.json + delivery-cues.json.
Checks that every 'say' line contains exactly the approved spoken words."""
import json, re, sys
nar = json.load(open("01-scripts/narration.json"))
cues = json.load(open("05-audio/delivery-cues.json"))["lines"]
def words(s):
    s = s.replace("**", "").replace("…", " ")
    return re.sub(r"\s+", " ", s).strip()
out = ["# Own-voice recording sheet: Scenes 2–7", "",
       "Generated from `01-scripts/narration.json` and `05-audio/delivery-cues.json` by `tools/recording_sheet.py`. Do not edit by hand.", "",
       "Scene 1 is already recorded (test, Take 1 chosen).", "",
       "**Marks:** **bold** = a little extra stress · … = short pause.", ""]
errors = []
for sc in nar["scenes"]:
    if sc["id"] == 1:
        continue
    out += [f"## Scene {sc['id']}: {sc['titleBM']} ({sc['titleEN']}), about {sc['targetSeconds']} s", "",
            f"File name: **scene{sc['id']}**", ""]
    for ln in sc["lines"]:
        c = cues[ln["id"]]
        if words(c["say"]) != re.sub(r"\s+", " ", ln["spoken"]).strip():
            errors.append(ln["id"])
        out += [f"**{ln['id']}** {c['say']}", f"> {c['how']}", ""]
out += ["## Pronunciation reminders", ""]
for w, p in nar["pronunciation"]:
    out.append(f"- **{w}**: {p}")
open("05-audio/recording-sheets/scenes-2-7.md", "w").write("\n".join(out) + "\n")
if errors:
    sys.exit(f"Wording mismatch in lines: {errors}")
print("OK: sheet written, wording matches the approved script for all lines")
