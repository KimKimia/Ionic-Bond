// Subtitle cue builder (no Remotion imports, so it can also be checked in plain Node).
import narration from "../../01-scripts/narration.json";
import timing from "../../05-audio/narration-timing.json";

export type Cue = { start: number; end: number; bm: string; en: string };
export const NARRATION_OFFSET = 0.6; // seconds of picture before the voice starts in each scene

// strictMax (9:16 only): punctuation cuts that would leave a piece longer than strictMax are skipped
const split = (text: string, parts: number, strictMax = 0) => {
  if (parts === 1) return [text];
  const out: string[] = [];
  let rest = text;
  for (let p = parts; p > 1; p--) {
    const target = rest.length / p;
    const ok = (c: number) => !strictMax || (c <= strictMax + 2 && rest.length - c <= strictMax * (p - 1) + 2);
    const cands = [...rest.matchAll(/[,:;.?!] /g)].map((m) => (m.index ?? 0) + 2).filter(ok);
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
    const strict = maxChars < 52 ? maxChars : 0; // 16:9 cues (and the SRT files) keep the original rule
    const B = split(ln.bm, parts, strict);
    const E = split(ln.en, parts, strict ? Math.ceil((ln.en.length / ln.bm.length) * maxChars) : 0);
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

