// Burned-in bilingual subtitles: BM (white, bold) on top, EN (yellow) below.
// Cues are built from narration.json + the recorded line timings, split at punctuation.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../fonts";
import { useCut } from "../versionB/research";

export type { Cue } from "./cues";
export { sceneCues, NARRATION_OFFSET } from "./cues";
import type { Cue } from "./cues";

export const Subtitles: React.FC<{ cues: Cue[]; tall?: boolean }> = ({ cues, tall }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const { v1 } = useCut();
  if (v1) return null; // Viewing 1: no subtitles
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;
  const top = tall ? height * 0.66 : height * 0.8;
  return (
    <div style={{ position: "absolute", left: 0, width, top, textAlign: "center", fontFamily }}>
      <span style={{ fontSize: tall ? 40 : 40, fontWeight: 700, color: "#fff", background: "rgba(0,0,0,0.6)", padding: "4px 16px", lineHeight: 1.5 }}>
        {cue.bm}
      </span>
      <br />
      <span style={{ fontSize: tall ? 32 : 31, color: "#ffe9a8", background: "rgba(0,0,0,0.6)", padding: "3px 14px", lineHeight: 1.65 }}>
        {cue.en}
      </span>
    </div>
  );
};
