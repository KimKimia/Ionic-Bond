"""Build the human-readable script (01-scripts/script-<version>.md) from 01-scripts/narration.json.

Timing is an ESTIMATE from Malay syllable counts (about 5 syllables per second plus pauses).
Real timings are measured after the voice is generated.
Usage:  python3 tools/script_report.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((ROOT / "01-scripts" / "narration.json").read_text(encoding="utf-8"))

SYLL_PER_SEC = 5.0
PAUSE_COMMA, PAUSE_END = 0.25, 0.45

def syllables(text: str) -> int:
    words = re.findall(r"[a-zA-Z\-]+", text.lower())
    n = 0
    for w in words:
        for part in w.split("-"):
            n += max(1, len(re.findall(r"ai|au|oi|[aeiou]", part)))
    return n

def seconds(text: str) -> float:
    s = syllables(text) / SYLL_PER_SEC
    s += text.count(",") * PAUSE_COMMA + text.count(":") * PAUSE_COMMA
    s += len(re.findall(r"[.!?]", text)) * PAUSE_END
    return s

out = [f"# Skrip narasi – {data['title']} ({data['version']})", "",
       "Dijana daripada `01-scripts/narration.json` (sumber tunggal untuk suara, sari kata dan masa).",
       "Generated from `01-scripts/narration.json` (single source for voice, subtitles and timing).", "",
       "Anggaran masa berdasarkan suku kata (≈5 suku kata/saat). Masa sebenar diukur selepas suara dijana.", ""]
summary = ["| Babak / Scene | Sasaran / Target | Anggaran narasi / Est. narration | Perkataan / Words |", "|---|---|---|---|"]
total_t = total_n = total_w = 0
for sc in data["scenes"]:
    spoken = " ".join(l["spoken"] for l in sc["lines"])
    est = seconds(spoken)
    words = len(spoken.split())
    total_t += sc["targetSeconds"]; total_n += est; total_w += words
    flag = "" if est <= sc["targetSeconds"] - 2 else " ⚠️ ketat / tight"
    summary.append(f"| {sc['id']}. {sc['titleBM']} ({sc['titleEN']}) | {sc['targetSeconds']} s | {est:.1f} s{flag} | {words} |")
    out += [f"## Babak {sc['id']} – {sc['titleBM']} ({sc['titleEN']}) · {sc['targetSeconds']} s", "",
            "| # | Narasi BM (sari kata) | English subtitle |", "|---|---|---|"]
    for l in sc["lines"]:
        out.append(f"| {l['id']} | {l['bm']} | {l['en']} |")
    out += ["", "**Label pada skrin / On-screen labels:** " + " · ".join(sc["labels"]), "",
            f"**Visual:** {sc['visual']}", "", f"**Semakan sains / Science check:** {sc['science']}", ""]
    diffs = [l for l in sc["lines"] if l["spoken"] != l["bm"]]
    if diffs:
        out.append("**Sebutan suara (AI reads):** " + " · ".join(f"{l['id']}: “{l['spoken']}”" for l in diffs))
        out.append("")
ec = data["endCard"]; total_t += ec["seconds"]
summary.append(f"| Kad akhir (End card) | {ec['seconds']} s | – | – |")
summary.append(f"| **Jumlah / Total** | **{total_t} s** | **{total_n:.1f} s** | **{total_w}** |")
out[7:7] = ["## Ringkasan masa / Timing summary", ""] + summary + [""]
out += ["## Kad akhir (End card)", "", f"{ec['bm']} / {ec['en']}", ""]
if data.get("pronunciation"):
    out += ["## Panduan sebutan (Pronunciation guide)", "", "| Istilah / Term | Sebutan / Say it as |", "|---|---|"]
    out += [f"| {a} | {b} |" for a, b in data["pronunciation"]] + [""]
path = ROOT / "01-scripts" / f"script-{data['version']}.md"
path.write_text("\n".join(out), encoding="utf-8")
print("\n".join(summary)); print("written:", path.relative_to(ROOT))
