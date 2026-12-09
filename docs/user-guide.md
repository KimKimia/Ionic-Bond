# User guide: *Ikatan Ion* explainer video

A simple guide for using, sharing and (later) changing the video. No technical knowledge needed for sections 1–3.

## 1. Your finished files

| File | What it is | Use it for |
|---|---|---|
| `ionic-bond-16x9-1080p.mp4` | Main video, landscape, Full HD (1920×1080) | YouTube, Google Classroom, projector, WhatsApp |
| `ionic-bond-16x9-4k-v2.mp4` | **Latest version (v2, 6 Dec)** in 4K (3840×2160): new recording and review changes | YouTube in the highest quality, big screens |
| `ionic-bond-B-16x9-4k.mp4` | **Version B (6 Dec)** in 4K: same narration and science, new tabletop-model look | A second style of the same lesson: YouTube, big screens |
| `ionic-bond-16x9-360p-v2.mp4`, `ionic-bond-B-16x9-360p.mp4` | Small copies (640×360, about 6 MB) of Version A v2 and Version B | WhatsApp, slow internet, low phone data |
| `ionic-bond-16x9-240p-v2.mp4`, `ionic-bond-B-16x9-240p.mp4` | Smallest copies (426×240, about 4 MB) | Very slow internet only: small labels are hard to read |
| `ionic-bond-9x16-1080p-v2.mp4` | **Latest version (v2, 6 Dec)**, portrait (1080×1920) | TikTok, Instagram Reels, YouTube Shorts |
| `ionic-bond-9x16-1080p.mp4` | Portrait version v1 (old recording) | kept for reference |
| `ikatan-ion-tontonan1-v1.0.mp4` | **Research version 1.0, Viewing 1 (9 Dec)**, 1080p, 164 s: music and effects only, no narration, subtitles or written answers | First viewing with the VisChem and Integrated groups (see `docs/research/teacher-guide.md`) |
| `ikatan-ion-tontonan2-v1.0.mp4` | **Research version 1.0, Viewing 2 (9 Dec)**, 1080p, 179 s: narration, subtitles and three HENTI pause cards | Second viewing, with the module questions at each HENTI card |
| `06-subtitles/research-v1.0/viewing2-*.srt` | Subtitles timed for Viewing 2 (BM, EN, both) | Uploading captions for Viewing 2 |
| `06-subtitles/ionic-bond-bm.srt` | Malay subtitles (separate file) | Uploading captions that viewers can switch on/off |
| `06-subtitles/ionic-bond-en.srt` | English subtitles | Same as above, in English |
| `06-subtitles/ionic-bond-bm-en.srt` | Both languages together | Platforms that accept only one caption file |

> The 16:9 1080p file is still **v1** (old recording, "kisi ionik"). Ask Claude to render a v2 of it if you need it.

All videos already have **bilingual subtitles burned in** (BM in white, English in yellow), so they work even where captions cannot be uploaded.

> **Privacy:** the videos contain **your own voice**. They are not stored on GitHub. Keep your own copy (Google Drive, phone, laptop), because the cloud workspace used to make them is temporary.

## 2. Sharing the video

**YouTube (landscape):**
1. Upload `ionic-bond-16x9-4k-v2.mp4`.
2. In *Subtitles*, choose *Upload file → With timing*, then upload `ionic-bond-bm.srt` (language: Malay). Repeat with `ionic-bond-en.srt` (language: English).
3. Suggested title: *Ikatan Ion (Ionic Bonding) | Kimia Tingkatan 4 KSSM*.

**TikTok / Reels / Shorts:** upload `ionic-bond-9x16-1080p-v2.mp4`. The text is placed away from the app buttons (top, bottom and right edges). The video is 2:44 long, so check that your app allows videos of this length (YouTube Shorts allows up to 3 minutes).

**Google Classroom / WhatsApp:** share the 1080p file (about 30 MB).

**Research lessons (version 1.0):** play `ikatan-ion-tontonan1-v1.0.mp4` first, then `ikatan-ion-tontonan2-v1.0.mp4`. The HENTI cards in Viewing 2 already hold for 5 s; pause the player longer if students need more time. The Needham group does not use the animation. The reaction video is supplied and credited by the teacher. Full steps and answers: `docs/research/teacher-guide.md`.

## 3. What is in the video (for teachers)

| Time | Scene | Key idea |
|---|---|---|
| 0:00 | 1 Pembuka (opening) | Sodium + chlorine → table salt (lab demonstration only) |
| 0:16 | 2 Kenali atom (meet the atoms) | Na 2.8.1 and Cl 2.8.7; valence electrons; shells are a model |
| 0:43 | 3 Pemindahan elektron (electron transfer) | The same electron moves from Na to Cl: transferred, not shared |
| 1:10 | 4 Pembentukan ion (ion formation) | Na⁺ (2.8, +1) smaller; Cl⁻ (2.8.8, −1) larger; protons unchanged; half-equations |
| 1:44 | 5 Tarikan elektrostatik (electrostatic attraction) | Electrostatic attraction = ionic bond, in all directions |
| 2:01 | 6 Kekisi ion (ionic lattice) | Giant lattice, 6 neighbours, ratio 1 : 1 → NaCl (not a molecule) |
| 2:26 | 7 Rumusan (recap) | Summary of the five steps; new compound, new properties |

Version B uses exactly the same times and key ideas; only the look is different. Version B extras: a gold marker on the moving electron, the note "10 + 18 = 28" (the electron total stays 28) and dashed rings showing each atom's old size.

The science check for every scene is in `03-science/final-science-review.md`.

## 4. Changing the video later (ask Claude to do these)

The video is built from code, so changes are made by editing files and rendering again. The easiest way is to open a new Claude Code session on this repository and ask, for example:
- *"Change the label at 1:20 to …"*: text and timing changes.
- *"I re-recorded Scene 4, the file is in my Google Drive folder"*: Claude cleans the audio (same steps as before), re-times the subtitles and re-renders. Re-record with Bluetooth **off** and the phone about one hand-span from your mouth.
- *"Render the final videos again"*: rebuilds all three MP4s.

Things to know:
- Your voice files are **not** in the repository (kept private on purpose). To re-render, Claude needs them again: they are in your Google Drive audio folder, or you can upload the cleaned files.
- Scientific numbers live in one file, `src/science/constants.ts`. The video refuses to render if they break a science rule.

## 5. For technical helpers

Requirements: Node.js 22, the npm packages in `package.json` (`npm install`), Chromium, and FFmpeg.

```
npm run studio          # preview and edit in the browser
npm run render:16x9     # out/final/ionic-bond-16x9-1080p.mp4
npm run render:4k       # out/final/ionic-bond-16x9-4k.mp4 (slow: 25–60 min on 4 CPU cores)
npm run render:B4k      # out/final/ionic-bond-B-16x9-4k.mp4 (Version B; slow)
npm run render:9x16     # out/final/ionic-bond-9x16-1080p.mp4
npm run srt             # rebuild the SRT files from the script + timings
npm run render:R1       # out/final/ikatan-ion-tontonan1-v1.0.mp4 (research Viewing 1)
npm run render:R2       # out/final/ikatan-ion-tontonan2-v1.0.mp4 (research Viewing 2)
python3 tools/make_srt_research.py      # rebuild the Viewing 2 SRT files
node tools/render_recap.mjs R1          # recap pictures for Viewing 1 (R2 for Viewing 2)
node tools/render_recap.mjs              # rebuild the Scene 7 recap pictures (after scene changes)
node tools/render_recap.mjs B            # same for Version B (public/recapB)
```

Place the cleaned narration files at `public/audio/voice/scene1.wav` … `scene7.wav` before rendering (this folder is ignored by git). The research cuts also need the trimmed files `public/audio/voice/research/scene6.wav` and `scene7.wav`.

Main folders: `01-scripts` (narration text), `02-storyboard` (storyboard and scene notes), `03-science` (science sheet and reviews), `05-audio` (timings, recording sheets), `06-subtitles` (SRT files), `src/scenes` (one file per scene), `src/versionB` (Version B scenes), `tools` (helper scripts), `docs` (this guide and the approval log).

## 6. Credits and licences
- Narration: the owner's own voice (no voice credit, owner's choice).
- Music and sound effects: original, generated in code for this project (`tools/audio/`). No licence needed.
- Font: Poppins, SIL Open Font License 1.1 (`public/fonts/OFL.txt`).
- 3D and animation: Remotion, Three.js and React Three Fiber (open-source libraries).
