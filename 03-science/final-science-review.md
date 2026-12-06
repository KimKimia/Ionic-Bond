# Final science review: *Ikatan Ion* (full film, 164 s)

Reviewed: 6 Dec 2026 · Version: full film v2 (script v1.2, full re-recording), 16:9 and 9:16
Changes from v1: "seribu juta trilion" (10²¹), "kekisi ion", Cl₂ caption in Scene 2, clean digit reveal, aligned subtitle pairs. Times below are for v2.
Reference rules: `03-science/scientific-continuity-sheet.md` (sources in `03-science/source-verification-log.md`)

## 1. Result
**All 10 science rules pass.** Every number shown on screen (protons, electrons, arrangements, charges, sizes) is read from one file, `src/science/constants.ts`. The build **refuses to render** if any of the self-checks in section 3 fails.

## 2. Rule-by-rule check (times are in the full film)

| # | Rule | Where it is shown | Result |
|---|---|---|---|
| 1 | Na: 11 p⁺, 11 e⁻, 2.8.1 | 0:17–0:25 (builds in sync with "sebelas proton, sebelas elektron, dua, lapan, satu"); two-shot label to 0:39 | ✅ |
| 2 | Cl: 17 p⁺, 17 e⁻, 2.8.7, 7 valence electrons | 0:29–0:40; caption "satu atom Cl daripada molekul Cl₂ (model)" explains the switch from the Cl₂ molecules of Scene 1 | ✅ |
| 3 | The **same** electron moves Na → Cl; never disappears or duplicates | 0:47–0:49: one electron object flies along the gold arc; counters Na 11→10, "in transit: 1", Cl 17→18, "total stays 28" | ✅ |
| 4 | Electrons are **transferred, not shared** | 0:50–0:54 card "✓ dipindahkan ✗ bukan dikongsi"; no shared pair is ever drawn | ✅ |
| 5 | Protons unchanged | 1:12 and 1:22 "(tidak berubah)"; 1:32 "Bilangan proton tidak berubah (11 dan 17)"; nucleus drawn at a fixed size throughout | ✅ |
| 6 | Na⁺: 11 p⁺, 10 e⁻, 2.8, +1 · Cl⁻: 17 p⁺, 18 e⁻, 2.8.8, −1 | 1:13–1:21 and 1:23–1:31, with "11 − 10 = +1", "17 − 18 = −1" and both half-equations | ✅ |
| 7 | Na⁺ **smaller** than Na; Cl⁻ **larger** than Cl | 1:15 (Na⁺ shrinks), 1:25 (Cl⁻ grows); 1:34–1:38 dashed outlines of the original atom sizes, "mengecil / membesar" | ✅ |
| 8 | Electrostatic attraction between the ions = the ionic bond | 1:45–1:57; field drawn **between** the ions, no sticks | ✅ |
| 9 | 3D rock-salt lattice, 6 opposite neighbours; NaCl is a 1 : 1 ratio, **not a molecule** | 1:58–2:01 (centre ion + 6 neighbours); 2:06–2:25 lattice build; 2:13 "6 jiran bercas berlawanan", 2:16 "Kekisi ion"; 2:19 "1 : 1 → NaCl (bukan molekul)" | ✅ |
| 10 | Bohr shells are a model, not real orbits | 0:40 card "Model sahaja – elektron tidak beredar di gelang sebenar"; electrons sit at fixed positions and never orbit | ✅ |

Additional checks:
- **Gold marker** appears only from the moment the electron leaves sodium (0:47) until the end of Scene 4 (1:44). It is explained at 0:55 ("semua elektron serupa", all electrons are identical).
- **Dot-and-cross** follows the module convention (decision D1): Na = cross, Cl = dot; ions in square brackets with the charge at the top right (1:02–1:09, 1:38–1:44).
- **Term**: "kekisi ion" (KSSM uses "kekisi", with "ion" as the describing word, as in "ikatan ion", "sebatian ion").
- **Language**: the narration and labels never say atoms "want" or "need" electrons.
- **Safety**: Scene 1 shows "Demonstrasi makmal sahaja – jangan cuba sendiri" (lab demonstration only) while sodium, chlorine and the reaction are on screen.
- **"Lebih seribu juta trilion ion"** (more than 10²¹ ions): a pinch of 0.05 g is 0.05 ÷ 58.44 ≈ 8.6 × 10⁻⁴ mol of NaCl → × 2 ions × 6.02 × 10²³ ≈ 1.0 × 10²¹ ions; a typical pinch (about 0.3 g) has about 6 × 10²¹. True for any pinch of 0.05 g or more (seribu juta = 10⁹, trilion = 10¹²).
- **Sizes**: atom and ion sizes use a compressed display scale (decision D5), so all size relationships are correct but not to true scale. This is stated on screen at 0:38 and 0:40.

## 3. Automatic self-checks in the code (the render stops if any fails)
- Arrangement, charge and proton number of Na, Cl, Na⁺, Cl⁻ (`src/science/constants.ts`)
- Na⁺ < Na, Cl⁻ > Cl, Na atom > Cl atom (sizes)
- 28 electrons on screen during the transfer (`src/scenes/Scene3.tsx`, `src/storyboard/Keyframe.tsx`)
- Cl⁻ has exactly one more electron than Cl; Na⁺ has 10 and Cl⁻ has 18 (`Scene3.tsx`, `Scene4.tsx`)
- Central ion of the lattice has 6 opposite-charge neighbours for n = 5 and n = 7 (`Scene6.tsx`)
- Film length is exactly 164 s, under 3 minutes (`src/scenes/Full.tsx`)

## 4. Known simplifications (acceptable for Form 4, stated or standard)
1. Bohr-style shells with electrons at fixed diagram positions (KSSM convention). Labelled as a model.
2. Lattice ions are drawn smaller than touching ("expanded view") so the inside of the lattice stays visible. Labelled "ion dipermudahkan sebagai sfera".
3. The Scene 1 reaction is stylised (a sealed vessel with a yellow flash). It is not a procedure, and it carries the safety label.
4. The 2D dot-and-cross diagrams use equal shell spacing (diagram convention); the relative sizes are shown in the 3D models.

## 5. 9:16 version
The 9:16 film uses the same scenes, numbers and timings with portrait layouts, so every check above applies unchanged. The 16:9 picture was confirmed unchanged after the portrait work: frame comparison at 7 points, PSNR 38–42 dB against the approved render (compression level only).
