// Scientific source of truth. Every scene must read its numbers from here.
// Verified against: KSSM Chemistry Form 4 textbook (Ch. 5) and the teacher's Ionic Bond Module.
export const SODIUM_ATOM = { symbol: "Na", protons: 11, shells: [2, 8, 1] } as const;
export const CHLORINE_ATOM = { symbol: "Cl", protons: 17, shells: [2, 8, 7] } as const;
export const SODIUM_ION = { symbol: "Na⁺", protons: 11, shells: [2, 8], charge: +1 } as const;
export const CHLORIDE_ION = { symbol: "Cl⁻", protons: 17, shells: [2, 8, 8], charge: -1 } as const;

// Colour identity (provisional - to be confirmed in the Scientific Continuity Sheet)
export const COLOURS = {
  background: "#070d1f",
  electron: "#5ee7ff",
  shell: "#7fb4ff",
  sodium: "#b07cff",
  chlorine: "#3ddc97",
  label: "#f4f7ff",
} as const;
