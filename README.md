# Ionic-Bond

3D educational animation explaining **ionic bonding** (Form 4 KSSM Chemistry), narrated in Bahasa Melayu.

Process shown: Atom → Electron transfer → Ion formation → Electrostatic attraction → Ionic lattice (NaCl).

## Status
**v2 complete (6 Dec 2026).** Review changes + full re-recording (script v1.2). Final exports: **16:9 4K v2** (`ionic-bond-16x9-4k-v2.mp4`) and **9:16 1080p v2** (`ionic-bond-9x16-1080p-v2.mp4`), 164 s, bilingual subtitles burned in, plus BM / EN / bilingual SRT files in `06-subtitles/`. The 16:9 1080p file is still v1; render v2 with `npm run render:16x9` if needed.
**Version B complete (6 Dec 2026).** Same narration, timings and science in a new "tabletop model" look (models on a wooden table, warm studio light, leader-line labels). Final export: **16:9 4K** (`ionic-bond-B-16x9-4k.mp4`, 164 s). Source: `src/versionB/` (compositions `B-Scene1` … `B-Full`).
**Research version 1.0 complete (9 Dec 2026).** Version B in two 1080p cuts for the student modules: **Viewing 1** (`ikatan-ion-tontonan1-v1.0.mp4`, 164 s, music and effects only, no answers on screen) and **Viewing 2** (`ikatan-ion-tontonan2-v1.0.mp4`, 179 s, narration, subtitles and three 5 s HENTI pause cards). Compositions `R1-Full` / `R2-Full`; teacher materials in `docs/research/` and SRT files in `06-subtitles/research-v1.0/`.
The MP4s contain the owner's voice and are kept **outside** this public repository.
See `docs/user-guide.md` (how to use and change the video) and `03-science/final-science-review.md` (science check).

## Folders
| Folder | Contents |
|---|---|
| `01-scripts/` | Narration scripts (BM) and translations |
| `02-storyboard/` | Storyboard frames and notes |
| `03-science/` | Scientific continuity sheet, source & verification log, review reports |
| `04-assets/` | Visual assets |
| `05-audio/` | Voiceover, music, sound effects |
| `06-subtitles/` | Malay and English SRT files |
| `src/` | Remotion + Three.js source code |
| `public/` | Files used during rendering (fonts) |
| `07-renders/previews/` | Small preview videos |
| `docs/` | User guide |

## Tools
Remotion (video timeline), Three.js via React Three Fiber (3D), FFmpeg (encoding/subtitles), Git/GitHub (backup).

Reference materials (textbook, module, inspiration videos) are kept outside this public repository for copyright reasons.
