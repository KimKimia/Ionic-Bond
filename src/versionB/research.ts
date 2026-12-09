// Research version (Version B v1.0) for the owner's student modules. See docs/research-version-plan.md.
// "full" = the approved Version B film (unchanged). "v1" = Viewing 1 (sound off: no narration, no subtitles,
// written answers hidden). "v2" = Viewing 2 (narration, subtitles, Henti pause cards).
// Everything research-only is switched on through this context, so the approved film renders exactly as before.
import { createContext, useContext } from "react";

export type Cut = "full" | "v1" | "v2";
export const CutCtx = createContext<Cut>("full");
export const useCut = () => {
  const cut = useContext(CutCtx);
  return { cut, research: cut !== "full", v1: cut === "v1", v2: cut === "v2" };
};
export const RESEARCH_VERSION = "1.0";

// Viewing 2 pause points (design time of the scene; both fall in a pause of the narration):
// Henti 1 just after the electron lands, before the "after" counts (= 6.69 s real, between lines 3.2 and 3.3);
// Henti 3 after the lattice is built, before line 6.3 "Setiap ion dikelilingi enam ion..." (= 11.567 s real, frame 347: after the 6.2 subtitle ends at 11.52 s, before the 6.3 subtitle starts at 11.61 s).
// Henti 2 is the cut between Scenes 3 and 4 (before the counts are spoken in line 4.1).
export const HENTI1_DESIGN_T = 6.62;
export const HENTI3_DESIGN_T = 11.055;
export const HENTI_SECONDS = 5;

// Words removed from the existing recording (owner's permission, 9 Dec 2026); no new voice is added.
// The trimmed copies live in public/audio/voice/research/ (private, gitignored), same length as the originals.
export const TRIMMED_VOICE_SCENES = [6, 7];
export const RESEARCH_LINES: Record<string, { bm: string; en: string; start?: number; end?: number }> = {
  "6.1": { bm: "Tapi secubit garam bukan ada satu pasangan ion!", en: "But a pinch of salt doesn't have just one pair of ions!", end: 3.8 },
  "7.2": { bm: "Itulah ikatan ion!", en: "That's ionic bonding!", start: 11.55 },
};
