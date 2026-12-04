// =====================================================================
// SCIENTIFIC SOURCE OF TRUTH
// Every scene must read its numbers from this file. Do not hard-code
// proton counts, electron arrangements, charges or sizes anywhere else.
// See 03-science/scientific-continuity-sheet.md for the reasoning and
// 03-science/source-verification-log.md for the sources.
// =====================================================================

export type Origin = "Na" | "Cl"; // which atom an electron came from (for dot-and-cross only)
export type Slot = "N" | "E" | "S" | "W"; // diagram positions on a shell
export type ShellLayout = Partial<Record<Slot, Origin[]>>; // electrons in each slot

export type Species = {
  id: "Na" | "Cl" | "Na+" | "Cl-";
  symbol: string; // written with ^ for charges, rendered by <Chem/>
  nameBM: string;
  nameEN: string;
  protons: number;
  charge: number;
  arrangement: string; // e.g. "2.8.1"
  shells: ShellLayout[]; // inner -> outer
  radiusPm: number; // reference radius (see continuity sheet)
  displayScale: number; // compressed visual scale used on screen (Na atom = 1)
};

const pair = (o: Origin): Origin[] => [o, o];

// Reference radii: atoms = empirical atomic radius (Slater 1964), same method for both;
// ions = Shannon (1976) effective ionic radius, coordination number 6.
// Display scale = (r / 180 pm) ^ 0.55 : keeps every size relationship correct
// while keeping the small chlorine atom readable on screen.
const display = (rPm: number) => Math.round(Math.pow(rPm / 180, 0.55) * 1000) / 1000;

export const SODIUM_ATOM: Species = {
  id: "Na",
  symbol: "Na",
  nameBM: "Atom natrium",
  nameEN: "Sodium atom",
  protons: 11,
  charge: 0,
  arrangement: "2.8.1",
  shells: [
    { N: ["Na"], S: ["Na"] },
    { N: pair("Na"), E: pair("Na"), S: pair("Na"), W: pair("Na") },
    { E: ["Na"] }, // valence electron faces the chlorine atom (to the right)
  ],
  radiusPm: 180,
  displayScale: display(180),
};

export const CHLORINE_ATOM: Species = {
  id: "Cl",
  symbol: "Cl",
  nameBM: "Atom klorin",
  nameEN: "Chlorine atom",
  protons: 17,
  charge: 0,
  arrangement: "2.8.7",
  shells: [
    { N: ["Cl"], S: ["Cl"] },
    { N: pair("Cl"), E: pair("Cl"), S: pair("Cl"), W: pair("Cl") },
    { N: pair("Cl"), E: pair("Cl"), S: pair("Cl"), W: ["Cl"] }, // gap faces sodium (left)
  ],
  radiusPm: 100,
  displayScale: display(100),
};

export const SODIUM_ION: Species = {
  id: "Na+",
  symbol: "Na^+",
  nameBM: "Ion natrium",
  nameEN: "Sodium ion",
  protons: 11,
  charge: +1,
  arrangement: "2.8",
  shells: [
    { N: ["Na"], S: ["Na"] },
    { N: pair("Na"), E: pair("Na"), S: pair("Na"), W: pair("Na") },
  ],
  radiusPm: 102,
  displayScale: display(102),
};

export const CHLORIDE_ION: Species = {
  id: "Cl-",
  symbol: "Cl^-",
  nameBM: "Ion klorida",
  nameEN: "Chloride ion",
  protons: 17,
  charge: -1,
  arrangement: "2.8.8",
  shells: [
    { N: ["Cl"], S: ["Cl"] },
    { N: pair("Cl"), E: pair("Cl"), S: pair("Cl"), W: pair("Cl") },
    { N: pair("Cl"), E: pair("Cl"), S: pair("Cl"), W: ["Na", "Cl"] }, // the transferred electron
  ],
  radiusPm: 181,
  displayScale: display(181),
};

export const ALL_SPECIES = [SODIUM_ATOM, CHLORINE_ATOM, SODIUM_ION, CHLORIDE_ION];

export const electronCount = (s: Species) =>
  s.shells.reduce((t, sh) => t + Object.values(sh).reduce((a, v) => a + (v?.length ?? 0), 0), 0);

export const shellCounts = (s: Species) =>
  s.shells.map((sh) => Object.values(sh).reduce((a, v) => a + (v?.length ?? 0), 0));

// Self-check: fails loudly (stops the render) if any species breaks the rules.
for (const s of ALL_SPECIES) {
  const e = electronCount(s);
  if (shellCounts(s).join(".") !== s.arrangement) throw new Error(`${s.id}: arrangement mismatch`);
  if (s.protons - e !== s.charge) throw new Error(`${s.id}: charge mismatch`);
}
if (SODIUM_ATOM.protons !== SODIUM_ION.protons || CHLORINE_ATOM.protons !== CHLORIDE_ION.protons)
  throw new Error("Proton number must not change during ion formation");
if (!(SODIUM_ION.radiusPm < SODIUM_ATOM.radiusPm && CHLORIDE_ION.radiusPm > CHLORINE_ATOM.radiusPm))
  throw new Error("Size rule broken: Na+ < Na and Cl- > Cl");
if (!(SODIUM_ATOM.radiusPm > CHLORINE_ATOM.radiusPm)) throw new Error("Size rule broken: Na atom > Cl atom");

// Rock-salt (NaCl) lattice: each ion has 6 nearest neighbours of opposite charge.
export const LATTICE = {
  coordinationNumber: 6,
  ionRadiusRatio: 102 / 181, // Na+ : Cl- (about 0.56)
};

// Colour identity (see continuity sheet)
export const COLOURS = {
  background: "#070d1f",
  backgroundGlow: "#13224a",
  electron: "#5ee7ff", // every electron, always
  transferred: "#ffc94d", // highlight ring for the transferred electron only
  shell: "#7fb4ff",
  sodium: "#b07cff",
  chlorine: "#3ddc97",
  positive: "#ff8a5c",
  negative: "#5c9dff",
  label: "#f4f7ff",
  muted: "#a9b4d6",
  // 2D dot-and-cross diagram (follows the teacher's module: Na = cross, Cl = dot)
  diagramNa: "#ff9a3c",
  diagramCl: "#8b5a2b",
} as const;
