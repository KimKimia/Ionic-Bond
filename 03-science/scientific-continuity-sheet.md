# Scientific Continuity Sheet

Project: 3D animation – Ionic Bonding (Form 4 KSSM) · Status: **Draft for approval (Stage 2)** · 2026-12-04

This sheet is the rulebook for every scene. All numbers live in **`src/science/constants.ts`** and are checked automatically before every render.
Reference images: `03-science/images/continuity-sheet-A.png` (atoms & ions) and `continuity-sheet-B.png` (lattice & colour key).

---

## 1. The four particles

| | Atom natrium (Sodium atom) | Atom klorin (Chlorine atom) | Ion natrium (Sodium ion) | Ion klorida (Chloride ion) |
|---|---|---|---|---|
| Symbol | Na | Cl | Na⁺ | Cl⁻ |
| Protons | 11 | 17 | **11** (unchanged) | **17** (unchanged) |
| Electrons | 11 | 17 | 10 | 18 |
| Arrangement | 2.8.1 | 2.8.7 | 2.8 | 2.8.8 |
| Charge | 0 | 0 | +1 | −1 |
| Shells drawn | 3 | 3 | 2 (outer shell removed) | 3 |
| Reference radius | 180 pm | 100 pm | 102 pm | 181 pm |
| **Display scale** | **1.00** | **0.72** | **0.73** | **1.00** |

### Relative size rules (must always be true on screen)
1. Na atom **larger** than Cl atom.
2. Na⁺ **smaller** than Na atom (shrinks when the outer shell is emptied).
3. Cl⁻ **larger** than Cl atom (grows when it gains an electron).
4. Na⁺ and Cl⁻ in the lattice: Cl⁻ clearly larger (ratio 0.56).

**Display scale** = (radius ÷ 180 pm)^0.55. This compresses the extremes so the small chlorine atom stays readable, but keeps every relationship correct. A small note appears the first time sizes are compared: *"Saiz relatif – tidak mengikut skala sebenar"* (relative size, not to true scale).

Why these radii: atoms use one method for both elements (Slater empirical atomic radii), and ions use Shannon effective ionic radii. The trend is the same with other methods (see source log F11–F13).

## 2. Appearance of atoms and ions (3D)

- **Nucleus:** glossy sphere with the element symbol. Purple for sodium, green for chlorine. **The nucleus never changes size or colour when an ion forms** (protons unchanged).
- **Shells:** thin pale-blue rings (Bohr representation). Shells are evenly spaced inside each particle's display size.
- **Electrons:** small glowing **cyan** spheres, all identical, at **fixed diagram positions**:
  - inner shell: top and bottom;
  - full shells: pairs at top, right, bottom and left (as in the KSSM diagrams).
- **Electrons do not orbit.** A gentle "breathing" glow is allowed. Whole-atom rotation is camera-only.
- **Size boundary:** a faint translucent sphere around each particle shows its relative size.
- **Ions:** a coloured charge mark (**+** orange / **−** blue) at the upper right, echoing the bracket-and-charge convention.
- **Orientation:** sodium is always on the **left**, chlorine on the **right**, so the transfer moves left → right in every scene (matches the textbook and module figures).
  - Sodium's single valence electron sits on its **right** side.
  - Chlorine's "gap" (7th, unpaired electron) is on its **left** side, facing sodium.

## 3. The transferred electron (identity rule)

- It is **one specific electron**: sodium's valence electron (shell 3, right side).
- During the transfer it travels along a smooth arc from Na to the gap on Cl, with a **gold trail** and a **gold transfer arrow**.
- From the moment it leaves sodium until the end of the ion scene it keeps a **thin gold ring**, so viewers can follow it.
- It never disappears, never duplicates, never changes colour or size. The camera **never cuts** while it is in flight.
- Electron count on screen must be correct in every frame. During flight it is: Na 10 + 1 travelling + Cl 17 = 28 electrons.
- Narration/visual note (once): **"Semua elektron adalah sama; penanda emas hanya membantu kita mengikuti satu elektron"** (all electrons are identical; the gold marker just helps us follow one).

## 4. 2D shell diagram (dot-and-cross)

- Drawn on a light "textbook card" in the style of the teacher's module:
  - **sodium electrons = orange crosses (×)**;
  - **chlorine electrons = brown dots (●)**;
  - the transferred electron remains a × inside Cl⁻, with a gold circle.
- Ions in **square brackets** with the charge at the top right: [Na]⁺ [Cl]⁻.
- Shell spacing is fixed (diagram convention). Size changes are shown in the 3D models, not in the 2D diagram.
- The **arrangement numbers** (2.8.1 → 2.8, 2.8.7 → 2.8.8) appear under each diagram.
- **Open decision D1:** follow the **module** convention (Na = ×, Cl = ●), as recommended, or the **textbook** convention (Na = ●, non-metal = ×)?

## 5. Colours

| Use | Colour | Hex |
|---|---|---|
| Background | deep navy with soft blue glow | #070d1f / #13224a |
| Sodium (nucleus, Na⁺ in lattice) | purple | #b07cff |
| Chlorine (nucleus, Cl⁻ in lattice) | green | #3ddc97 |
| Every electron | cyan | #5ee7ff |
| Transferred-electron marker, transfer arrow, attraction lines | gold | #ffc94d |
| Positive charge mark | orange | #ff8a5c |
| Negative charge mark | blue | #5c9dff |
| 2D diagram: Na × / Cl ● | orange / brown on white card | #ff9a3c / #8b5a2b |

Purple and green are distinguishable for the most common colour-vision deficiencies. Charges are **also** shown by + / − symbols, never by colour alone.

## 6. Labels, symbols and typography

- Font: **Poppins** (stored in the project, OFL licence).
- **Language rule:** Malay first, English in brackets and smaller. Example: **Ion klorida** (Chloride ion).
- **Chemical notation:**
  - charges are true superscripts: Na⁺, Cl⁻. The minus is a real minus sign (−), never a hyphen;
  - subscripts are true subscripts: Cl₂;
  - arrangements use full stops: 2.8.1.
- **Labels appear progressively**, in sync with the narration (fade + small upward slide). At most **3 new labels on screen at once**.
- **Half-equations** (shown in the ion scene): **Na → Na⁺ + e⁻** and **Cl + e⁻ → Cl⁻**. These are in the module's learning outcomes.
- **Formula:** "NaCl" is always presented as the **ratio 1 : 1** of a lattice, never as a separate two-ion "molecule".

## 7. Camera views and transitions

| Situation | Camera | Rule |
|---|---|---|
| Opening (salt, sodium, chlorine) | Macroscopic close-ups, slow push-in | Chlorine shown as a yellow-green gas of **Cl₂**. No single "Cl atoms" in the gas |
| Zoom from macro to particle world | Continuous zoom (through KANTA's lens if the mascot is approved) | One clear "zoom-in" moment, labelled e.g. "×100 juta" (×100 million), wording to be confirmed |
| Meet the atoms | Front three-quarter view (15–25° turn), both atoms in frame | Shell rings readable; counts verifiable |
| Electron transfer | Wide two-shot, slight push-in; **no cuts** during flight | Optional freeze moment showing the 2D diagram in a picture-in-picture |
| 3D ↔ 2D diagram | 3D atom turns to face the camera, then cross-dissolves into the 2D card at the same position | Same electron positions in both views |
| Ion formation | Each ion shown separately with its size change animated (Na shrinks, Cl⁻ grows) | Nucleus stays the same size |
| Attraction | Ions drift toward each other, with gold field lines between them | Attraction is between ions, not "the electron holding them" |
| Lattice | Slow orbit around a growing 3D lattice, then pull back to show it extends | Never end on a single Na⁺–Cl⁻ pair |
| Recap | Five-step chain: atoms → transfer → ions → attraction → lattice | Same visuals as the scenes (no new designs) |

9:16 versions use the same scenes, re-framed. Atoms are stacked or moved closer together, labels are placed above and below, and subtitles stay out of the bottom area that apps cover.

## 8. Terminology (Malay first, English in brackets)

| Bahasa Melayu | English |
|---|---|
| Atom natrium / Atom klorin | Sodium atom / Chlorine atom |
| Elektron valens | Valence electron |
| Petala (terluar) | (Outermost) shell |
| Susunan elektron | Electron arrangement |
| Susunan elektron oktet yang stabil | Stable octet electron arrangement |
| Pemindahan elektron | Electron transfer |
| Ion natrium / Ion klorida | Sodium ion / Chloride ion |
| Kation / Anion | Cation / Anion |
| Persamaan setengah | Half-equation |
| Tarikan elektrostatik / Ikatan ion | Electrostatic attraction / Ionic bond |
| Sebatian ion | Ionic compound |
| **Kisi ionik** *or* **kekisi ionik** (open decision D2) | Ionic lattice |
| Struktur kisi gergasi (module wording) | Giant lattice structure |

**Open decision D2:** your brief says "kisi ionik", while the module uses both "kisi" and "kekisi". Which single term should the narration, labels and subtitles use?

## 9. Narration guardrails (science language)

- Say **"atom natrium memindahkan / kehilangan satu elektron"** and **"atom klorin menerima satu elektron"**. Do **not** say atoms "want", "need", "are happy" or "are greedy".
- The KSSM idea of a **stable octet arrangement** is stated as the *result*, not as the atom's goal. Example: *"Selepas itu, kedua-dua ion mempunyai susunan elektron oktet yang stabil."*
- Do not say the electron is "shared". Say **transferred**.
- Do not call NaCl a molecule. Use **sebatian ion** and **kisi**.
- Bohr diagrams are introduced once as **"model"** or **"rajah"**, not as reality.
- The mascot follows the same rules: it observes and explains, and **never pushes or carries electrons**.

## 10. Lattice arrangement

- **Rock-salt structure:** Na⁺ and Cl⁻ alternate along all three directions. Each ion has **6** nearest oppositely charged neighbours (checked in code).
- **Expanded view:** ions drawn smaller than touching so the inside is visible. Ion ratio Na⁺ : Cl⁻ = 0.56.
- **No sticks** between ions. Attraction is shown only as dotted **gold** lines from one highlighted ion to its 6 neighbours.
- The outer layer fades out to show the lattice **continues in all directions**.
- **Build-up:** one Na⁺–Cl⁻ pair, then repeated in 3D. The scene ends on the large lattice, with the ratio "1 : 1 → NaCl".
- **Design note (to refine in Scene 6):** the static reference view is busy; the final scene will use slow rotation and build-up so the cubic rows are clear.

## 11. Open decisions for the teacher

| ID | Decision | Recommendation |
|---|---|---|
| D1 | Dot-and-cross convention | Follow the **module** (Na = ×, Cl = ●) |
| D2 | "Kisi ionik" or "kekisi ionik" | Your choice; used consistently everywhere |
| D3 | Show half-equations in the ion scene? | **Yes**, briefly (module learning outcome) |
| D4 | Mascot | **KANTA** (see `02-storyboard/mascot-proposals.md`) |
| D5 | Display-scale compression (sizes not to true scale, with a note) | **Yes** – keeps the small Cl atom readable |
