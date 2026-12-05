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
| 2026-12-04 | Stage 3 – Voice: own voice (Scene 1 test) | `5f380e4` sheet; test previews sent | Approved: **owner records the narration in their own voice**, replacing the "AI-generated voiceover" requirement. All 3 test takes acceptable; owner delegated the choice, so **Take 1** was chosen (most pitch variation, 14.7 s). **Voice files kept private**: not in the public repo (gitignored); raw files stay in the owner's Drive and the clean-up is reproducible with `tools/audio/`. End-card AI-voice notice to be replaced (pending owner's choice) |
| 2026-12-04 | Stage 3 – Narration recording + timing | script `v1.1` | Approved "OK for now" (owner may re-record lines later). Scene lengths approved: 16/27/27/34/17/25/15 s + 3 s end card = **164 s**. End card: **no voice credit** ("Kimia Tingkatan 4 KSSM · Ikatan Ion"). Housekeeping: Scene 7 notes said "line 7.4" (stale) → "line 7.2". **Stage 3 complete** |
| 2026-12-04 | Stage 4 – Storyboard v1 | (this commit) | Presented for approval: 7 boards + 27 key frames (16:9 and 9:16). Open decisions Z1, V1, K1, S1, L1 |
| 2026-12-04 | Stage 4 – Storyboard v1 + decisions Z1, V1, K1, S1, L1 | `edd660c` | Approved ("I trust you, so do approve"): all recommendations adopted. **Stage 4 complete.** Next: Scene 1 production brief (steps 1–5) |
| 2026-12-04 | Scene 1 – production brief (steps 1–5) + word equation + music | `36f4964` | Approved ("Agreed"). Music: owner replied "Agreed" to the recommendation, so option **(a) soft original background music generated in code** is used. It is easy to remove if the owner prefers (b). Preview v1 rendered (16:9 1080p; contains the owner's voice, so not committed) |
| 2026-12-04 | Scene 1 – preview v1 | `41985b3` | **Approved as is** ("Awww so cute, I approved"). Optional improvements 1–3 not applied |
| 2026-12-04 | Workflow change requested by owner | – | Owner: "can you just proceed until final scene? I will just check the last one for the refinement." Per-scene approval is **paused**: Scenes 2–7 + end card are produced from the approved storyboard and briefs, then the full assembled video is presented for one combined review. 9:16 version and final exports still need the owner's go-ahead |
| 2026-12-05 | Full film v1 (16:9, 164 s): Scenes 1–7 + end card | **Approved** | Owner: "I do love it, you may proceed". Go-ahead given for the 9:16 version, SRT files, final exports (1080p + 4K), science report and user guide |
| 2026-12-05 | Final exports delivered | – | 16:9 1080p + 4K, 9:16 1080p (164 s), SRT (BM, EN, bilingual), final science review, user guide. Videos kept private (owner's voice), not committed |
