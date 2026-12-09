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

// Words removed from the existing recording (owner's permission, 9 Dec 2026); no new voice is added.
// The trimmed copies live in public/audio/voice/research/ (private, gitignored), same length as the originals.
export const TRIMMED_VOICE_SCENES = [6, 7];
export const RESEARCH_LINES: Record<string, { bm: string; en: string; start?: number; end?: number }> = {
  "6.1": { bm: "Tapi secubit garam bukan ada satu pasangan ion!", en: "But a pinch of salt doesn't have just one pair of ions!", end: 3.8 },
  "7.2": { bm: "Itulah ikatan ion!", en: "That's ionic bonding!", start: 11.55 },
};
