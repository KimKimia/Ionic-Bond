# Approval log

Every stage, script, visual, audio and export is approved by the project owner before work moves on.
Each entry names the git commit that was approved. (Git tags cannot be pushed from the cloud session,
so this file is the official record.)

| Date | Stage / item | Approved commit | Notes |
|---|---|---|---|
| 2026-12-04 | Stage 0 – Planning report and technology stack | – (no files) | Remotion + Three.js + FFmpeg + Git/GitHub; Blender not used |
| 2026-12-04 | Stage 0 – Tool installation list | – | npm packages installed in project only |
| 2026-12-04 | Stage 1 – Project setup and technical render test | `d8045ee` | 1080p: 150 frames in 14 s; 4K feasible |
| 2026-12-04 | Stage 2 – Source log, continuity sheet, mascot proposals, voice report | `b032400` | Approved. Recommended options adopted (teacher may still change): D1 module dot-and-cross (Na = ×, Cl = ●); D2 "kisi ionik" (teacher's brief); D3 half-equations shown; D4 mascot KANTA; D5 compressed display scale with note. Subtitles: bilingual on screen (BM top, EN below) + separate SRT files |
| 2026-12-04 | Stage 3 – Narration script v1 (BM + EN, timed) | `01d93c7` | Approved. NaCl read letter by letter in Malay ("en, a, si, el"). Voice platform still being decided |
| 2026-12-04 | Stage 3 – Voice platform | `voice-options-report.md` UPDATE 3 | Owner delegated the choice to Claude ("I choose the best option from you"). Chosen: **Azure Speech S0 on the free-account US$200 credit** (US$0, licensed for commercial publishing, safe if the project is commercialised later). No paid spending approved. Owner creates the account (guide: `docs/azure-voice-setup-guide.md`); key passed only via secure form. Voice samples still need approval |
