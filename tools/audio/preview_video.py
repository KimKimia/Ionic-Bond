# Build a simple preview MP4: dark background, waveform, section labels and bilingual subtitles.
import json, subprocess, sys, os
spec = json.load(open(sys.argv[1]))
out = sys.argv[2]
FB = "/home/user/Ionic-Bond/public/fonts/Poppins-700.ttf"
FM = "/home/user/Ionic-Bond/public/fonts/Poppins-500.ttf"
os.makedirs("txt", exist_ok=True)
n = [0]
def tf(s):
    n[0] += 1; p = f"txt/t{n[0]}.txt"; open(p, "w").write(s); return p
W, H = 1280, 720
GAP = 1.2
# audio: sections separated by silence
inputs, alabels, t, draws = [], [], 0.0, []
fi = 0
for sec in spec["sections"]:
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", sec["audio"]]).decode())
    inputs += ["-i", sec["audio"]]
    alabels.append(f"[{fi}:a]"); fi += 1
    a, b = t, t + d
    draws.append(f"drawtext=fontfile={FB}:textfile={tf(sec['label'])}:fontsize=46:fontcolor={sec.get('colour','#ffc94d')}:x=(w-text_w)/2:y=70:enable='between(t,{a:.2f},{b:.2f})'")
    draws.append(f"drawtext=fontfile={FM}:textfile={tf(sec['sub'])}:fontsize=24:fontcolor=#a9b4d6:x=(w-text_w)/2:y=135:enable='between(t,{a:.2f},{b:.2f})'")
    for (s, e, bm, en) in sec.get("lines", []):
        s2, e2 = a + s, a + e
        draws.append(f"drawtext=fontfile={FB}:textfile={tf(bm)}:fontsize=34:fontcolor=white:box=1:boxcolor=black@0.55:boxborderw=12:x=(w-text_w)/2:y=545:enable='gte(t,{s2:.2f})*lt(t,{e2:.2f})'")
        draws.append(f"drawtext=fontfile={FM}:textfile={tf(en)}:fontsize=26:fontcolor=#ffe9a8:box=1:boxcolor=black@0.55:boxborderw=10:x=(w-text_w)/2:y=610:enable='gte(t,{s2:.2f})*lt(t,{e2:.2f})'")
    t = b + GAP
total = t - GAP
draws.append(f"drawtext=fontfile={FM}:textfile={tf(spec['footer'])}:fontsize=20:fontcolor=#a9b4d6:x=(w-text_w)/2:y=h-40")
# silence between sections
parts = []
fc = []
for i, l in enumerate(alabels):
    parts.append(l)
    if i < len(alabels) - 1:
        fc.append(f"anullsrc=r=48000:cl=mono,atrim=0:{GAP}[s{i}]"); parts.append(f"[s{i}]")
fc.append("".join(parts) + f"concat=n={len(parts)}:v=0:a=1,aformat=sample_rates=48000:channel_layouts=mono,asplit[aout][aw]")
fc.append(f"[aw]showwaves=s=1100x260:mode=cline:colors=0x5ee7ff:scale=sqrt:draw=full:rate=30[wv]")
fc.append(f"color=c=#070d1f:s={W}x{H}:r=30:d={total:.2f}[bg]")
fc.append(f"[bg][wv]overlay=(W-w)/2:220:shortest=1," + ",".join(draws) + "[vout]")
cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"] + inputs + ["-filter_complex", ";".join(fc), "-map", "[vout]", "-map", "[aout]",
       "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out]
subprocess.run(cmd, check=True)
print(out, total)
