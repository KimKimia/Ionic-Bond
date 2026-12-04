// Storyboard v1: key frames for every scene.
// Times are seconds from the start of each scene (narration starts 0.6 s in),
// based on the owner's recorded narration (05-audio/narration-timing.json).
export type KeyframeInfo = {
  id: string;
  scene: number;
  t: [number, number];
  lines: string[];
  shot: string; // what we see
  camera: string; // camera / motion
  check: string; // science check for this frame
};

export const SCENES: { id: number; bm: string; en: string; seconds: number; start: number }[] = [
  { id: 1, bm: "Cangkuk pembuka", en: "Opening hook", seconds: 16, start: 0 },
  { id: 2, bm: "Kenali atom", en: "Meet the atoms", seconds: 27, start: 16 },
  { id: 3, bm: "Pemindahan elektron", en: "Electron transfer", seconds: 27, start: 43 },
  { id: 4, bm: "Pembentukan ion", en: "Formation of ions", seconds: 34, start: 70 },
  { id: 5, bm: "Tarikan elektrostatik", en: "Electrostatic attraction", seconds: 17, start: 104 },
  { id: 6, bm: "Kisi ionik", en: "Ionic lattice", seconds: 25, start: 121 },
  { id: 7, bm: "Imbas kembali", en: "Visual recap", seconds: 15, start: 146 },
];

export const KEYFRAMES: KeyframeInfo[] = [
  { id: "1A", scene: 1, t: [0, 3.5], lines: ["1.1"], shot: "Freshly cut sodium on a white tile: dull outside, shiny cut face.", camera: "Slow push-in, shallow depth of field.", check: "Sodium is a soft, reactive metal; label Na. Safety label on screen." },
  { id: "1B", scene: 1, t: [3.5, 7], lines: ["1.2"], shot: "Sealed flask of yellow-green chlorine gas; inset shows Cl₂ molecules.", camera: "Slide right to the flask.", check: "Chlorine is a gas of Cl₂ molecules (pairs), not single Cl atoms." },
  { id: "1C", scene: 1, t: [7, 12], lines: ["1.3"], shot: "Sealed vessel: stylised yellow flash, white salt crystals appear.", camera: "Static wide; flash then settle.", check: "Product sodium chloride, white solid. Demonstration only." },
  { id: "1D", scene: 1, t: [12, 16], lines: ["1.4"], shot: "KANTA appears, puzzled, holds its lens over the salt; the zoom begins.", camera: "Fast continuous zoom through the lens into the particle world.", check: "No numbers on the zoom (decision Z1)." },
  { id: "2A", scene: 2, t: [0, 8], lines: ["2.1"], shot: "Sodium atom (3D) with labels: 11 p, 11 e, 2.8.1. Chlorine faint on the right.", camera: "Front three-quarter view, slow drift.", check: "11 electrons drawn as 2.8.1; Na atom larger than Cl atom." },
  { id: "2B", scene: 2, t: [8, 11.8], lines: ["2.2"], shot: "Outer shell highlighted; the single valence electron pulses (cyan).", camera: "Gentle push towards the outer shell.", check: "1 valence electron. No gold ring yet (ring starts when it leaves Na)." },
  { id: "2C", scene: 2, t: [11.8, 22.4], lines: ["2.3"], shot: "Both atoms; chlorine labels 17 p, 17 e, 2.8.7; its 7 valence electrons pulse.", camera: "Pan to include both atoms.", check: "17 electrons as 2.8.7; gap on the left side faces sodium." },
  { id: "2D", scene: 2, t: [22.4, 27], lines: ["2.4"], shot: "KANTA points at the rings: note 'Model sahaja' and 'Saiz relatif'.", camera: "Hold.", check: "Bohr rings are a model, not real orbits. Sizes compressed (D5)." },
  { id: "3A", scene: 3, t: [0, 3.7], lines: ["3.1"], shot: "Close-up: sodium's valence electron glows brighter.", camera: "Push-in on Na's right side.", check: "Same electron that will move." },
  { id: "3B", scene: 3, t: [3.7, 6.6], lines: ["3.2"], shot: "The electron travels along a gold arc to chlorine, wearing its gold ring.", camera: "Wide two-shot, NO cuts during the flight.", check: "Electron count on screen: Na 10 + 1 travelling + Cl 17 = 28." },
  { id: "3C", scene: 3, t: [6.6, 11.7], lines: ["3.3"], shot: "Electron arrives in chlorine's gap. Title: Pemindahan elektron.", camera: "Hold on both particles.", check: "Transferred, not shared: no electron sits between the atoms." },
  { id: "3D", scene: 3, t: [11.7, 18.7], lines: ["3.4"], shot: "Gold ring highlighted with note: all electrons are identical.", camera: "Slow push to chlorine.", check: "Gold marker is only a tracking aid." },
  { id: "3E", scene: 3, t: [18.7, 27], lines: ["3.5"], shot: "2D dot-and-cross card: × = Na electrons, ● = Cl electrons, arrow shows the move.", camera: "3D turns flat and dissolves into the 2D card.", check: "Module convention (D1). Same positions as the 3D view." },
  { id: "4A", scene: 4, t: [0, 12.2], lines: ["4.1"], shot: "Sodium loses its empty outer shell and shrinks to Na⁺. Half-equation shown.", camera: "Centre on sodium; size change animated.", check: "11 p, 10 e, 2.8, charge +1. Nucleus unchanged. Na → Na⁺ + e⁻." },
  { id: "4B", scene: 4, t: [12.2, 23.4], lines: ["4.2"], shot: "Chlorine grows to Cl⁻ with 8 outer electrons. Half-equation shown.", camera: "Centre on chlorine; size change animated.", check: "17 p, 18 e, 2.8.8, charge −1. Cl + e⁻ → Cl⁻." },
  { id: "4C", scene: 4, t: [23.4, 29.6], lines: ["4.3"], shot: "Both ions with ghost outlines of the original atom sizes.", camera: "Two-shot.", check: "Protons unchanged; Na⁺ < Na, Cl⁻ > Cl." },
  { id: "4D", scene: 4, t: [29.6, 34], lines: ["4.4"], shot: "2D bracket diagrams [Na]⁺ [Cl]⁻ with 'oktet stabil'.", camera: "Dissolve to the 2D card.", check: "Stable octet stated as a result, not a goal." },
  { id: "5A", scene: 5, t: [0, 4.1], lines: ["5.1"], shot: "Na⁺ and Cl⁻ drift together; gold attraction lines appear.", camera: "Slow push-in.", check: "Attraction is between the IONS (no electron 'holding' them)." },
  { id: "5B", scene: 5, t: [4.1, 12.1], lines: ["5.2"], shot: "Title card: Tarikan elektrostatik = Ikatan ion.", camera: "Hold.", check: "Ionic bond = electrostatic attraction between oppositely charged ions." },
  { id: "5C", scene: 5, t: [12.1, 17], lines: ["5.3"], shot: "Ions simplified to spheres; Na⁺ attracts Cl⁻ in every direction.", camera: "Orbit 90°.", check: "Non-directional attraction; 6 neighbours appear (lead-in to lattice)." },
  { id: "6A", scene: 6, t: [0, 5.2], lines: ["6.1"], shot: "One ion pair; KANTA shakes its head: not just one pair!", camera: "Start pulling back.", check: "Never end on a single pair." },
  { id: "6B", scene: 6, t: [5.2, 11], lines: ["6.2"], shot: "The lattice builds up in 3D, layer by layer.", camera: "Pull back and orbit.", check: "Alternating Na⁺/Cl⁻ in all three directions. More than 10¹⁸ ions in a pinch." },
  { id: "6C", scene: 6, t: [11, 16.7], lines: ["6.3"], shot: "Centre Na⁺ highlighted with gold dotted lines to its 6 neighbours.", camera: "Slow orbit, others dimmed.", check: "Coordination number 6 (checked in code)." },
  { id: "6D", scene: 6, t: [16.7, 25], lines: ["6.4"], shot: "Large lattice, edges fading; ratio 1 : 1 → NaCl.", camera: "Wide pull-back.", check: "NaCl is a ratio of a giant lattice, not a molecule." },
  { id: "7A", scene: 7, t: [0, 9], lines: ["7.1"], shot: "Five mini-panels light up in order: the full chain.", camera: "Panels pop in with the words.", check: "Atom → electron transfer → ion → attraction → lattice (brief's required chain)." },
  { id: "7B", scene: 7, t: [9, 15], lines: ["7.2"], shot: "Back to the salt; KANTA smiles. 'Sebatian baharu, sifat baharu'.", camera: "Zoom back out to the salt grains.", check: "New substance with new properties." },
  { id: "END", scene: 7, t: [15, 18], lines: [], shot: "End card: Kimia Tingkatan 4 KSSM · Ikatan Ion.", camera: "Fade.", check: "No voice credit (owner's choice)." },
];
