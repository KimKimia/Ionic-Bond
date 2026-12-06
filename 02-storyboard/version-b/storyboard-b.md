# Version B: character film – pre-production pack (SUPERSEDED)

> **Superseded on 6 Dec 2026.** The owner stopped the character direction ("do not use what I just gave to you"). Version B now uses the tabletop model look (`src/versionB/`). Kept as a record only.

**Status:** presented for approval, 6 Dec 2026. No Version B scene is produced until the owner approves this pack. After that, one scene at a time, each with a preview and the owner's explicit approval.

**What Version B is:** the *same* explainer as Version A (same v2 narration audio, same script v1.2, same subtitles, same order, same timings, same science). Only the pictures change: the owner's three cartoon characters replace the scientific diagrams as the main visuals.

**What does not change:** every narration line, word and timing; all numbers (protons, electrons, arrangements, charges); the size rules; the lattice; the subtitles (`cues.ts`, both languages); music and sound effects.

Contents
1. What was inspected
2. Character consistency sheet
3. Narration → scene map and visual adaptation storyboard
4. Scientific risk register
5. Decisions for the owner
6. Production plan

---

## 1. What was inspected

### Original explainer (Version A v2)
- Script `01-scripts/narration.json` v1.2: 7 scenes, 26 lines. Audio: the owner's v2 recording (164 s with the end card), `05-audio/narration-timing.json`.
- Scene code `src/scenes/Scene1–7.tsx`, science constants `src/science/constants.ts`, storyboard v1, final science review v2.
- **Science check of the narration: no scientific error found.** Every line was checked against the KSSM Form 4 content and the sources in `03-science/source-verification-log.md` (including the 10²¹ figure in line 6.2, checked in `03-science/final-science-review.md`). Nothing needs flagging.
- One old *planning* document is out of date, though the film is not: `02-storyboard/storyboard-v1.md` frame 6B still says "more than 10¹⁸ ions". That was the figure before review item 1, and the film and narration now say 10²¹. Left unchanged as a historical record; I'll correct it only if you ask.

### The owner's reference sheets (3 images, not committed to the public repo)

| Sheet | Character | What I took from it |
|---|---|---|
| Green | Chlorine | Glossy green sphere; dark gunmetal ball joints; segmented arms and legs; rounded boots. Face: large white eyes, thin brows, wide smile. Seams: a curved line below the mouth, a top-to-bottom line on the sides, a panel with a small port on the back. Views: front, left side, "Left Coke" (read as **left ¾ view**), right side, back. Expressions: happy, surprised, curious, excited (jump), talking, **reaching out eagerly**. |
| Gold | Sodium | Same body plan in satin gold with silver joints. A small glowing blue electron floats beside it in most poses. Expressions: happy, surprised, curious, excited, talking, **pointing**. |
| Blue | Electron | Glowing blue sphere with a soft swirl aura. Floating hands, no arms. Feet appear only when jumping (excited). Same face style and back panel. Expressions: happy, **surprised / nervous**, curious, excited, **moving rapidly through space**, **glowing transfer**. |

Two differences from the science, both handled in section 2:
- The sheets draw sodium and chlorine the **same size**. The science needs Na atom > Cl atom, and Na⁺ < Cl⁻.
- The sheets include **"reaching out eagerly"** (chlorine), **"pointing"** (sodium) and **"surprised / nervous"** (electron). Section 4 says where each may and may not be used.

---

## 2. Character consistency sheet

Rendered sheets (made in code, so every frame of the film uses exactly these models):
- **Sheet 1 – turnaround:** front, ¾, side and back for all three characters.
- **Sheet 2 – expressions and poses:** six per character.
- **Sheet 3 – science view:** sizes, shells, electron counts and charges.

Regenerate them with `node tools/render_still.mjs B-Sheet1-Turnaround out.jpg` (and `B-Sheet2-Expressions`, `B-Sheet3-Science`).

### Names (working names – owner to confirm)

| Working name | Represents | Colour | Size rule (display scale, same as Version A) |
|---|---|---|---|
| **NATRI** | Sodium atom → sodium ion Na⁺ | Satin gold, silver joints | Atom 1.00 → ion 0.73 |
| **KLORO** | Chlorine atom → chloride ion Cl⁻ | Glossy green, gunmetal joints | Atom 0.72 → ion 1.00 |
| **ELEK** | The one electron we follow | Glowing blue | Drawn ~0.2 of NATRI (far larger than true scale – stated on screen as "model") |

### Fixed proportions (do not vary between scenes)
- Body: sphere, radius 1 (× display scale). Eyes at height 0.24 and ±0.29 across. Brows above the eyes. Mouth at −0.16.
- Seams: a ring below the mouth, a side line from top to bottom, a back panel with a port.
- Arms: shoulders at the sides (height −0.22); two segments with ball joints; three-finger hands with a thumb.
- Legs: hips under the body; thigh, knee and shin; rounded boot.
- ELEK: sphere with a glow halo. Two floating hands at about 1.35 body-radii to the sides. Feet only in the "excited" pose, which is not used in the film.
- **Limbs tuck away** (shrink to nothing) when the characters become lattice spheres in Scene 6, so the rock-salt geometry stays exact.

### Expressions allowed (presets in `src/characters/Toon.tsx`)
neutral · happy · surprised · curious · excited · talking (gesture only) · calm. Eyes blink on an idle timer. Gaze can follow another character or the camera.

**No lip-sync.** The narrator is off-screen (the owner's voice). The characters never speak and their mouths do not move with the narration, so no character "says" anything that could differ from the script.

### Science overlays carried by the characters
- **Shell rings** (Bohr model): flat rings behind the character facing the camera, with electron dots, so every electron can be counted. ELEK stands in one of the outer-shell slots: it *is* one of the outer electrons, not an extra one (Sheet 3: Na 2.8.1 = 2 + 8 + ELEK; Cl⁻ 2.8.8 = 2 + 8 + 7 + ELEK).
- **Labels:** the same text labels as Version A (p⁺, e⁻, arrangement), placed beside each character.
- **Charge badge** (+ or −): appears only when the ion forms (Scene 4) and stays from then on.
- **Gold marker** (narration 3.4 "penanda emas"): a glowing yellow ring around ELEK from the moment it leaves sodium to the end of Scene 4, as in Version A.

---

## 3. Narration → scene map and visual adaptation storyboard

Times are the **real** times of the v2 recording, in m:ss from the start of the film. Version B is designed directly on these times, so it needs no time-warp. The audio, subtitles and music are reused unchanged from Version A.

**Setting:** Scene 1 is the real world: a bench with the sodium, the chlorine flask and the salt, as in Version A. From the zoom at 1.4 onwards it is the **particle stage**: a deep-blue space with soft light beams, floating sparkles and a faint "Model zarah (particle model)" tag in a corner. The characters **float** with a slow bob and relaxed legs; they never walk or run. Camera moves stay within about ±35° of front-on, so the shell rings stay readable.

### Scene 1 · Cangkuk pembuka (Opening hook) · 0:00–0:16

| Frame | Time | Line (unchanged) | Visual (Version B) | Camera | Science / misconception check |
|---|---|---|---|---|---|
| B1A | 0:00.6–0:03.5 | 1.1 *Natrium: logam yang sangat reaktif.* | The real sodium on its tile, as in Version A. A hologram card above it shows NATRI waving, labelled "atom Na (model)". | Slow push-in. | NATRI is never shown standing next to the lump at the same scale (atoms are not visible). Safety label kept. |
| B1B | 0:03.8–0:07.0 | 1.2 *Klorin: gas kuning kehijauan yang beracun.* | The chlorine flask. The hologram card shows **two KLORO spheres overlapping, limbs tucked**, labelled "molekul Cl₂ (model)". | Slide right. | Chlorine gas is Cl₂ pairs, not single atoms. The pair is not holding hands (a covalent bond is not hand-holding). |
| B1C | 0:07.3–0:12.2 | 1.3 *Tapi bila bertindak balas, terhasillah garam…* | The sealed-vessel flash; white salt appears. The hologram cards fade out. | Static wide. | Demonstration only. The characters do not "jump into" the flask (that would suggest choice). |
| B1D | 0:12.3–0:15.0 | 1.4 *Macam mana boleh jadi? Jom, zum masuk!* | A last hologram flicker: NATRI and KLORO tilt their heads, curious, with a "?". Then a continuous zoom into a salt crystal opens onto the particle stage. | Fast zoom. | The curiosity is the viewer's question, not the atoms' motive. |

### Scene 2 · Kenali atom (Meet the atoms) · 0:16–0:43

| Frame | Time | Line | Visual | Camera | Check |
|---|---|---|---|---|---|
| B2A | 0:16.6–0:24.7 | 2.1 *Inilah atom natrium: 11 proton, 11 elektron, susunan 2.8.1.* | NATRI floats in, waves (happy), and settles. The shell rings draw on behind it with 2 · 8 · 1 electrons; the outer slot is ELEK. Labels 11 p⁺ · 11 e⁻ · 2.8.1 appear with the words (DigitReveal, as in Version A). | Front ¾, slow drift. | Counts exact (checked in code). NATRI atom is larger than KLORO atom. |
| B2B | 0:25.3–0:28.4 | 2.2 *Petala terluarnya ada satu elektron valens.* | Push in to the outer shell. ELEK gives a small curious look to the camera; NATRI's eyes glance up at it. | Push-in. | One valence electron. No gold marker yet. |
| B2C | 0:29.0–0:39.1 | 2.3 *Atom klorin pula: 17 proton…, 2.8.7, dengan tujuh elektron valens.* | KLORO floats in on the right with a small happy wave. Rings 2 · 8 · 7 draw on; the 7 outer electrons pulse. Labels 17 p⁺ · 17 e⁻ · 2.8.7. Caption "satu atom Cl daripada molekul Cl₂ (model)". | Pan out to a two-shot. | KLORO is visibly smaller than NATRI (0.72 vs 1.00). Neutral face, no reaching. |
| B2D | 0:39.7–0:42.4 | 2.4 *Gelang ni cuma model petala, ya!* | NATRI uses the **pointing pose** at its own rings; tags "Model sahaja" and "Saiz relatif" appear. | Hold. | Pointing at a label is a teaching gesture only (it is never used towards KLORO or ELEK). |

### Scene 3 · Pemindahan elektron (Electron transfer) · 0:43–1:10 – the critical scene

| Frame | Time | Line | Visual | Camera | Check |
|---|---|---|---|---|---|
| B3A | 0:43.6–0:46.9 | 3.1 *Sekarang, perhatikan elektron valens natrium ni.* | Close-up of ELEK in NATRI's outer shell; ELEK glows a little brighter. ELEK's face is neutral and calm, looking at the camera. | Push-in on ELEK. | Same electron that will move. ELEK shows no fear, excitement or eagerness. |
| B3B | 0:47.0–0:49.6 | 3.2 *Ia dipindahkan kepada atom klorin.* | ELEK travels along a smooth arc to KLORO's gap, using the "moving rapidly" pose (hands trailing, motion streak, the "glowing transfer" glow). The gold marker ring appears as it leaves. **NATRI and KLORO keep their hands down and faces neutral; their eyes simply follow ELEK.** | Wide two-shot, **no cut** during the flight. | Passive, as in the narration ("dipindahkan"): no giving, handing over, throwing, catching or reaching. On-screen count: 10 + 1 moving + 17 = 28. |
| B3C | 0:49.8–0:54.4 | 3.3 *Inilah pemindahan elektron: dipindahkan, bukan dikongsi.* | ELEK settles into KLORO's outer shell. Title card "Pemindahan elektron". Brief "×" over a ghost electron drawn between the two atoms, then "dipindahkan ✓". | Hold on both. | Transferred, not shared: nothing sits between the atoms. No thank-you, nod, handshake or smile exchanged. |
| B3D | 0:55.0–1:01.1 | 3.4 *Penanda emas cuma bantu kita ikut elektron yang sama, sebab semua elektron serupa.* | The gold marker glints. **"Identical" moment:** at "semua elektron serupa", three of KLORO's other electrons briefly show the *same* face as ELEK; only the marker tells them apart. Then they return to plain dots. | Slow push to KLORO. | Stops the face from suggesting that ELEK is a special electron. The marker is a tracking aid only. |
| B3E | 1:01.5–1:07.2 | 3.5 *Dalam rajah ini, pangkah ialah elektron natrium, titik ialah elektron klorin.* | The dot-and-cross card (the same layout as Version A: × = Na, ● = Cl, arrow). Small flat icons of NATRI and KLORO sit at the card's corners, looking at it. | The 3D view flattens into the 2D card. | Exam convention unchanged. The positions match the 3D view. |

### Scene 4 · Pembentukan ion (Formation of ions) · 1:10–1:44

| Frame | Time | Line | Visual | Camera | Check |
|---|---|---|---|---|---|
| B4A | 1:10.6–1:20.9 | 4.1 *Natrium kini ada 11 proton tetapi 10 elektron: ion natrium, bercas +1, susunan 2.8.* | NATRI's empty outer ring fades. NATRI **shrinks** from 1.00 to 0.73 with a calm, mildly surprised look at its new size. The **+** badge pops on. Labels 11 p⁺ · 10 e⁻ · 2.8 · +1. Card: Na → Na⁺ + e⁻. | Centre on NATRI. | Proton count unchanged. NATRI is not sad or happy about losing the electron. |
| B4B | 1:21.5–1:31.2 | 4.2 *Klorin ada 17 proton dan 18 elektron: ion klorida, bercas −1, susunan 2.8.8.* | KLORO **grows** from 0.72 to 1.00 (calm). The **−** badge pops on. Labels 17 p⁺ · 18 e⁻ · 2.8.8 · −1. Card: Cl + e⁻ → Cl⁻. ELEK (with marker) is visible in the outer shell. | Centre on KLORO. | 8 outer electrons including ELEK. Not "proud" or "satisfied". |
| B4C | 1:31.5–1:37.2 | 4.3 *Bilangan proton tak berubah. Ion natrium mengecil, ion klorida membesar.* | Two-shot with **translucent ghost outlines** of the original atom characters behind each ion. The p⁺ labels flash "11 → 11", "17 → 17". | Two-shot. | Na⁺ < Na atom; Cl⁻ > Cl atom; Na⁺ < Cl⁻. |
| B4D | 1:37.4–1:41.3 | 4.4 *Kedua-duanya kini ada susunan elektron oktet yang stabil.* | The 2D bracket cards [Na]⁺ and [Cl]⁻ with "oktet stabil". Both characters wear a **calm** smile (no celebration). The gold marker fades out at the end of the scene. | Dissolve to card. | The octet is shown as a result, not a goal ("atoms want…" is avoided). |

### Scene 5 · Tarikan elektrostatik (Electrostatic attraction) · 1:44–2:01

| Frame | Time | Line | Visual | Camera | Check |
|---|---|---|---|---|---|
| B5A | 1:44.6–1:48.4 | 5.1 *Ion positif dan ion negatif saling menarik!* | Glowing gold field lines appear between the + and − badges. **Both ions drift together** (floating, legs relaxed, surprised-curious faces) until their bodies touch. | Slow push-in. | The pull comes from the charges (field lines), not from walking, grabbing or hand-holding. ELEK is now a plain dot in Cl⁻'s shell (its face is retired). |
| B5B | 1:48.8–1:56.4 | 5.2 *Daya tarikan yang kuat … ialah tarikan elektrostatik, iaitu ikatan ion.* | Title card "Tarikan elektrostatik = Ikatan ion". The field lines pulse; the ions stay touching, calm. | Hold. | Ionic bond = electrostatic attraction between the ions. No stick or arm drawn between them. |
| B5C | 1:56.8–1:59.5 | 5.3 *Tarikan ini berlaku ke semua arah.* | More small ion characters (limbs tucked, small faces) fade in around them; field lines radiate in all directions. | Orbit about 90°. | Non-directional attraction; leads into the lattice. |

### Scene 6 · Kekisi ion (Ionic lattice) · 2:01–2:26

| Frame | Time | Line | Visual | Camera | Check |
|---|---|---|---|---|---|
| B6A | 2:01.6–2:06.1 | 6.1 *Tapi secubit garam bukan ada satu pasangan ion je, tau!* | The pair looks around, surprised, as more and more ions appear; NATRI gives a small head shake. | Start pulling back. | Never end on a single pair. |
| B6B | 2:06.2–2:12.3 | 6.2 *Ada lebih seribu juta trilion ion, tersusun berulang-ulang dalam tiga dimensi.* | Each character **tucks its limbs away** and settles into the rock-salt lattice, layer by layer. Near ions keep small calm faces (blinking); far ions are plain gold and green spheres. Text "Lebih seribu juta trilion ion". | Pull back and orbit. | Alternating Na⁺/Cl⁻ in 3D; sizes Na⁺ < Cl⁻; the same lattice code as Version A. |
| B6C | 2:12.6–2:18.2 | 6.3 *Setiap ion dikelilingi enam ion bercas berlawanan. Inilah kekisi ion.* | Centre NATRI (Na⁺) highlighted with dotted gold lines to its 6 KLORO neighbours, which give a tiny synchronised blink. Card "Kekisi ion". | Slow orbit, others dimmed. | Coordination number 6 (checked in code). |
| B6D | 2:18.5–2:24.8 | 6.4 *Nisbahnya 1 : 1, maka formulanya NaCl.* | A wide lattice with fading edges; one NATRI–KLORO pair highlighted repeatedly; "1 : 1 → NaCl". | Wide pull-back. | NaCl is the ratio in a giant lattice, not a molecule (the highlight moves around, so no single "NaCl pair" is implied). |

### Scene 7 · Imbas kembali (Recap) · 2:26–2:41, end card 2:41–2:44

| Frame | Time | Line | Visual | Camera | Check |
|---|---|---|---|---|---|
| B7A | 2:26.6–2:35.2 | 7.1 *Ringkasnya: atom, pemindahan elektron, ion, tarikan elektrostatik, kekisi ion.* | Five mini-panels light up in order, each a still from Version B (atoms; ELEK in flight; ions with badges; field lines; lattice). | Panels pop in with the words. | The same chain as Version A. |
| B7B | 2:35.2–2:39.8 | 7.2 *Sebatian baharu, sifat baharu. Itulah ikatan ion!* | Zoom back out to the salt grains. A last hologram card shows a small lattice corner with one NATRI and one KLORO face giving a calm wink. | Zoom out. | New substance, new properties. |
| END | 2:41–2:44 | – | The same end card as Version A, in the Version B colours. | Fade. | – |

---

## 4. Scientific risk register

| # | Risk (misconception the visuals could teach) | Where | How Version B prevents it |
|---|---|---|---|
| R1 | Sodium **decides** to give its electron | 3.1–3.3 | NATRI keeps its hands down with a neutral face; no pushing, offering, throwing or pointing at KLORO. Its eyes may only follow ELEK. |
| R2 | Chlorine **wants, asks for or reaches for** the electron | 2.3–3.3 | The reference pose **"reaching out eagerly" is not used anywhere in Version B.** KLORO is neutral before and during the transfer, with no open arms and no "waiting" look. |
| R3 | Transfer as a **gift or agreement** | 3.2–3.3 | No handshake, nod, thank-you, smile exchange or celebration between NATRI and KLORO. |
| R4 | The electron has **feelings or motives** (nervous, eager to leave) | 3.1–3.2 | ELEK is neutral or calm during the transfer. "Surprised / nervous" and "excited" are not used in Scene 3. "Moving rapidly" and "glowing transfer" are used only as motion effects. |
| R5 | Wrong **relative sizes** (the reference sheets show equal sizes) | All | Sizes come from `displayScale`: Na 1.00 > Cl 0.72; Na⁺ 0.73 < Cl⁻ 1.00 (Sheet 3). |
| R6 | "Atoms **want** a full outer shell" | 4.4 | Calm expressions only; no cheering. The octet is presented as the result. |
| R7 | The ionic bond as **hand-holding or a stick** | 5.1–6.4 | No limb contact; attraction shown with field lines; the bodies touch as spheres; limbs tucked in the lattice. |
| R8 | The **face makes ELEK special**, unlike other electrons | 2.2–4.4 | The "identical" moment at 3.4 (other electrons show the same face). ELEK's face is retired after Scene 4. |
| R9 | The **gold marker** (same colour family as sodium) suggests the electron still "belongs" to sodium | 3.2–4.4 | The marker is a bright glowing yellow ring, unlike sodium's satin metal. The narration calls it only a tracking aid. It is removed at the end of Scene 4, as in Version A. |
| R10 | Atoms shown **at everyday scale** beside real substances | Scene 1, 7.2 | Characters appear only on hologram cards labelled "model", never physically next to the samples. |
| R11 | The electron's **true size** | Scenes 2–4 | ELEK is drawn ~0.2 of NATRI; tags "Model sahaja" and "Saiz relatif" at 2.4 (as in Version A); the stage tag reads "Model zarah". |
| R12 | Wrong **electron counts** once rings and a character share a shell | 2–4 | ELEK fills one outer slot, never an extra one. Counts are checked in code (an error stops the render), as in Version A. |
| R13 | Chlorine gas as **single atoms** | 1.2, 2.3 | Cl₂ hologram (two overlapping KLORO spheres) and the Cl₂ caption at 2.3. |
| R14 | Lattice geometry broken by limbs | 6.2–6.4 | Limbs tucked to zero; the same rock-salt code and checks as Version A (6 neighbours, alternating, 1 : 1). |
| R15 | Ions **walk or run** to each other (choice) | 5.1 | They float and drift; their legs stay relaxed. |
| R16 | A character seems to **say** the narration | All | No lip-sync and no dialogue; mouths only change with the expression. |
| R17 | Na⁺ "sad", Cl⁻ "proud" after the transfer | Scene 4 | Calm or mildly surprised only. |
| R18 | The nucleus is hidden (the body stands for the whole atom), so "protons unchanged" could be missed | 4.1–4.3 | p⁺ labels stay on screen and flash "11 → 11", "17 → 17" at 4.3. |

---

## 5. Decisions for the owner

1. **Approve this storyboard** (or tell me what to change).
2. **Names:** keep NATRI, KLORO, ELEK, or give your own.
3. **KANTA** (Version A's magnifier robot): I recommend **leaving it out** of Version B. Your three characters already carry its moments (the "?" at 1.4, the pointing at 2.4, the head shake at 6.1).
4. **Format:** I recommend **16:9 first** (1080p previews per scene, 4K at the end); 9:16 afterwards if you want it.
5. **Public GitHub:** the project repository is **public**. The character code (which rebuilds your designs) and the sheets are *not* committed yet. Commit them, or keep them private? Until you answer they stay only in this temporary workspace, so please also save the sheet images I sent.
6. **"Left Coke"** on your sheets: I read it as **left ¾ view**. Correct?
7. **ELEK's face:** OK to retire it after Scene 4 and to show the "identical electrons" moment at 3.4?

## 6. Production plan (after approval)

- One scene at a time: build → 1080p preview (16:9) → your explicit approval → next scene. No step is assumed approved without your reply.
- Reuses the v2 audio, subtitles, music and sound effects unchanged. Version A files are not touched.
- No new software, accounts or paid services: the characters are built with the free tools already in the project.
- Expected preview time per scene: about 10–25 minutes to render after it is built.
