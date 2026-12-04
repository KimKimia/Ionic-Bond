# Source and Verification Log

Project: 3D animation – Ionic Bonding (Form 4 KSSM Chemistry, Bahasa Melayu)
Status: **Draft for approval (Stage 2)** · Last updated: 2026-12-04

Priority order of sources (as instructed by the project owner):
1. Teacher's own learning module → 2. KSSM Form 4 textbook → 3. Official curriculum sources → 4. Academic / reliable science sources.
TikTok / social-media videos are **visual inspiration only**, never Chemistry authority.

---

## 1. Sources

| ID | Source | How it was accessed | Notes |
|---|---|---|---|
| S1 | **Modul Ikatan Ionik / Ionic Bond Module** (teacher's own, bilingual BM/EN, 73 pages, Needham five-phase model) | Shared Google Drive folder → read in full text + key pages viewed as images | Kept **outside** the public repository (contains licensed stock images) |
| S2 | **KSSM Chemistry Form 4 textbook (DLP, English), Chapter 5 "Chemical Bond"** – extract of 14 pages (pp. 109–114, 122–127, 130) | Shared Google Drive folder → full text + figures viewed as images | Copyright KPM – **not** stored in the repository |
| S3 | DSKP KSSM Kimia Tingkatan 4 & 5 (BPK, KPM, 2018) | **Not yet accessed** – host not reachable from this session | Learning standard 5.2.1 confirmed indirectly via S2 ("5.2.1 Explain with examples the formation of ionic bond") |
| S4 | Shannon, R. D. (1976). Revised effective ionic radii… *Acta Crystallographica* A32, 751–767 | Values read from the `elements.db` data file of the open-source `mendeleev` Python package v1.4.0 (data only, not installed) | Effective ionic radii, coordination number VI |
| S5 | Slater, J. C. (1964). Atomic radii in crystals. *J. Chem. Phys.* 41, 3199 (empirical atomic radii); cross-checked with Cordero et al. (2008) covalent radii and Rahm et al. (2016) atomic radii | Same `mendeleev` data file | Used for **atom** sizes – same method for Na and Cl |
| S6 | Rock-salt (NaCl) structure: Chemistry LibreTexts "Structure – Rock Salt (NaCl)"; University of Cambridge DoITPoMS crystal models; Materials Project NaCl entry | Web-search summaries (pages themselves not reachable from this session) | Standard, uncontroversial structural facts; also verified by code (see §2, F14) |
| S7 | Seven reference videos (TikTok exports) in the Drive "References" folder | Watched via contact sheets | **Inspiration only** – see `reference-video-notes.md` |

---

## 2. Fact verification table

Legend: ✅ verified · ⚠️ verified with a note · ⏳ pending

| # | Fact used in the animation | Value | Source(s) | Status |
|---|---|---|---|---|
| F1 | Sodium atom: protons / electrons / arrangement | 11 / 11 / 2.8.1 | S1 (pp. 6, 9), S2 (Fig. 5.4) | ✅ |
| F2 | Chlorine atom: protons / electrons / arrangement | 17 / 17 / 2.8.7 | S1 (pp. 6, 9), S2 (Fig. 5.7) | ✅ |
| F3 | Sodium ion Na⁺: protons / electrons / arrangement | 11 / 10 / 2.8, charge +1 | S1 (p. 9 "Cas = 11 − 10 = +1"), S2 (Fig. 5.4) | ✅ |
| F4 | Chloride ion Cl⁻: protons / electrons / arrangement | 17 / 18 / 2.8.8, charge −1 | S1 (p. 9 "Cas = 17 − 18 = −1") | ✅ |
| F5 | Proton number does not change when ions form | – | S1, S2 (counts above) | ✅ |
| F6 | Only valence electrons are involved; electrons are **transferred** from metal to non-metal atom | – | S2 p. 110 ("Chemical bonds only involve the valence electrons"), p. 111 ("formed by the transfer of electrons between a metal atom and a non-metal atom") | ✅ |
| F7 | Half-equations | Na → Na⁺ + e⁻ ; Cl + e⁻ → Cl⁻ | S1 (p. 9), S2 (Fig. 5.4/5.5 pattern) | ✅ |
| F8 | Ionic bond = electrostatic attraction between oppositely charged ions | – | S2 p. 113: "Electrostatic attraction forces are known as ionic bonds." S1 (Phase 4) | ✅ |
| F9 | Electron transfer happens first, then attraction between the ions | – | S1: "Electron transfer happens first. The electrostatic attraction between the oppositely charged ions happens after…" | ✅ |
| F10 | Starting substances: sodium metal + chlorine gas (Cl₂) → sodium chloride (white solid, table salt) | – | S1 (pp. 1, 3), S2 p. 109 ("Sodium, Na is reactive towards chlorine gas, Cl₂ when heated and forms a white solid…") | ✅ |
| F11 | Na⁺ smaller than Na atom | 102 pm vs 180 pm | S4, S5 | ✅ |
| F12 | Cl⁻ larger than Cl atom | 181 pm vs 100 pm | S4, S5 | ✅ |
| F13 | Na **atom** larger than Cl **atom** | 180 pm vs 100 pm (also 166 vs 102 covalent; 225 vs 206 Rahm) | S5 – consistent across three methods | ✅ |
| F14 | Rock-salt lattice: alternating Na⁺/Cl⁻ in 3D, each ion has **6** nearest oppositely charged neighbours | CN = 6 : 6 | S6; also checked automatically in code (`centralCoordination()` returns 6) | ✅ |
| F15 | Ion size ratio in lattice Na⁺ : Cl⁻ | 102 : 181 ≈ 0.56 | S4 | ✅ |
| F16 | NaCl = simplest whole-number ratio 1 : 1, **not** a molecule; giant lattice | – | S1 ("struktur kisi gergasi ion bercas berlawanan"; formula/ratio questions), S2 p. 126 ("Lattice structure is the orderly arrangement of atoms, ions or molecules… in a solid crystal") | ✅ |
| F17 | Ions cannot move in the solid because they are held by strong electrostatic forces | – | S2 Fig. 5.24 | ✅ (only if mentioned) |
| F18 | Bohr shell diagrams are a representation, not real orbits | – | General science-education consensus; S2 uses diagrams without orbit motion | ⚠️ representation note shown on screen / in narration |
| F19 | Exact KSSM DSKP wording for SP 5.2.1 | – | S3 | ⏳ (S2 already quotes the learning standard) |

### Built-in automatic checks
`src/science/constants.ts` stops any render if: an electron arrangement does not match its electrons; charge ≠ protons − electrons; proton numbers differ between atom and ion; or any size rule (F11–F13) is broken.

---

## 3. Issues found in the reference materials (for information – nothing changed)

| ID | Where | What is wrong / potentially misleading | Why | Correct version | Proposed action |
|---|---|---|---|---|---|
| I1 | S1 **cover image** | Sodium ion's nucleus labelled **"Na⁻"** | Sodium loses an electron → positive ion | Na⁺ | Teacher may wish to correct the cover (outside this project) |
| I2 | S1 cover image | Chloride ion labelled **"Cl"** (no charge) | It has 18 electrons, 17 protons | Cl⁻ | As above |
| I3 | S1 cover image | Sodium atom drawn **smaller** than chlorine atom | Atomic radius decreases across Period 3 (F13) | Na atom larger than Cl atom | As above; the animation follows F13 |
| I4 | S2 (textbook) | Speech bubbles use "needs / wants / I am positive" language for atoms | Atoms have no intentions; can create the misconception that atoms "want" an octet | Describe what happens and the resulting stable arrangement | Narration avoids intention language (see continuity sheet §9) |
| I5 | S1 vs S2 | Opposite dot-and-cross conventions (module: Na = ×, Cl = ●; textbook: Na = ●, non-metal = ×) | Both are valid conventions | Use one consistently | **Decision for teacher** – recommended: follow the module |
| I6 | S1 | Uses both "kekisi" and "kisi" (e.g. "Kad Kekisi natrium klorida", "struktur kisi gergasi") | Two accepted Malay terms for "lattice" | Use one term consistently | **Decision for teacher** – see continuity sheet §8 |

---

## 4. Change history
| Date | Change |
|---|---|
| 2026-12-04 | First version (Stage 2 draft) |
