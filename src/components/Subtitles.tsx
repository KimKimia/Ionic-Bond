// Burned-in bilingual subtitles: BM (white, bold) on top, EN (yellow) below.
// Cues are built from narration.json + the recorded line timings, split at punctuation.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../fonts";
import narration from "../../01-scripts/narration.json";
import timing from "../../05-audio/narration-timing.json";

export type Cue = { start: number; end: number; bm: string; en: string };
export const NARRATION_OFFSET = 0.6; // seconds of picture before the voice starts in each scene

const split = (text: string, parts: number) => {
  if (parts === 1) return [text];
  const out: string[] = [];
  let rest = text;
  for (let p = parts; p > 1; p--) {
    const target = rest.length / p;
    const cands = [...rest.matchAll(/[,:;.?!] /g)].map((m) => (m.index ?? 0) + 2);
    const pool = cands.length ? cands : [...rest.matchAll(/ /g)].map((m) => (m.index ?? 0) + 1);
    const cut = pool.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a), pool[0]);
    out.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  out.push(rest);
  return out;
};

export const sceneCues = (sceneId: number, maxChars = 52): Cue[] => {
  const sc = narration.scenes.find((s) => s.id === sceneId)!;
  const tm = timing.scenes.find((s) => s.id === sceneId)!;
  const cues: Cue[] = [];
  sc.lines.forEach((ln, i) => {
    const [a, b] = tm.lines[i];
    const parts = Math.ceil(ln.bm.length / maxChars);
    const B = split(ln.bm, parts);
    const E = split(ln.en, parts);
    const total = B.reduce((s, x) => s + x.length, 0);
    let t = a;
    B.forEach((bm, k) => {
      const dt = ((b - a) * bm.length) / total;
      cues.push({ start: t + NARRATION_OFFSET, end: t + dt + NARRATION_OFFSET + (k === B.length - 1 ? 0.25 : 0), bm, en: E[k] ?? "" });
      t += dt;
    });
  });
  return cues;
};

export const Subtitles: React.FC<{ cues: Cue[]; tall?: boolean }> = ({ cues, tall }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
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
