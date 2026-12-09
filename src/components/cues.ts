// Subtitle cue builder (no Remotion imports, so it can also be checked in plain Node).
import narration from "../../01-scripts/narration.json";
import timing from "../../05-audio/narration-timing.json";

export type Cue = { start: number; end: number; bm: string; en: string };
export const NARRATION_OFFSET = 0.6; // seconds of picture before the voice starts in each scene

// Cut points: after , : ; . ? ! followed by a space, but never inside a ratio such as "1 : 1".
const puncts = (text: string) => [...text.matchAll(/(?<! )[,:;.?!] /g)].map((m) => (m.index ?? 0) + 2);
const spaces = (text: string) => [...text.matchAll(/ /g)].map((m) => (m.index ?? 0) + 1);
const MIN_LAST = 10; // no tiny last piece such as "tau!" on its own
const nearest = (pool: number[], target: number) => pool.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a), pool[0]);
const cutAt = (text: string, cuts: number[]) => [0, ...cuts].map((c, i) => text.slice(c, i < cuts.length ? cuts[i] : undefined).trim());

// Malay line -> pieces. strictMax (9:16 only): no piece longer than strictMax (+2) if a punctuation cut allows it.
const splitBm = (text: string, parts: number, strictMax = 0) => {
  const cuts: number[] = [];
  let from = 0;
  for (let p = parts; p > 1; p--) {
    const rest = text.length - from;
    const ok = (c: number) =>
      text.length - c >= MIN_LAST &&
      (!strictMax || (c - from <= strictMax + 2 && text.length - c <= strictMax * (p - 1) + 2));
    const cands = puncts(text).filter((c) => c > from && ok(c));
    const pool = cands.length ? cands : spaces(text).filter((c) => c > from);
    const cut = nearest(pool, from + rest / p);
    cuts.push(cut);
    from = cut;
  }
  return cuts;
};

// English line -> the same number of pieces, cut where the Malay is cut, so each cue pair says the same thing.
// 1) both lines have the same number of punctuation marks and the Malay cut is at one -> the matching English one;
// 2) otherwise cut at the same fraction of the line, at nearby punctuation if there is some, else at a space.
const alignEn = (bm: string, bmCuts: number[], en: string) => {
  const pb = puncts(bm);
  const pe = puncts(en);
  let from = 0;
  return bmCuts.map((c) => {
    if (pb.length === pe.length && pb.includes(c) && pe[pb.indexOf(c)] > from) return (from = pe[pb.indexOf(c)]);
    const target = (c / bm.length) * en.length;
    const near = pe.filter((x) => x > from && Math.abs(x - target) <= en.length * 0.12);
    const cut = nearest(near.length ? near : spaces(en).filter((x) => x > from), target);
    from = cut;
    return cut;
  });
};

// `lines` replaces the text (and optionally the start/end) of individual lines, e.g. the research version's trimmed lines.
export type LineOverride = Record<string, { bm: string; en: string; start?: number; end?: number }>;
export const sceneCues = (sceneId: number, maxChars = 52, lines?: LineOverride): Cue[] => {
  const sc = narration.scenes.find((s) => s.id === sceneId)!;
  const tm = timing.scenes.find((s) => s.id === sceneId)!;
  const cues: Cue[] = [];
  sc.lines.forEach((ln0, i) => {
    const o = lines?.[ln0.id];
    const ln = o ? { ...ln0, bm: o.bm, en: o.en } : ln0;
    const a = o?.start ?? tm.lines[i][0];
    const b = o?.end ?? tm.lines[i][1];
    const parts = Math.ceil(ln.bm.length / maxChars);
    const strict = maxChars < 52 ? maxChars : 0;
    const bmCuts = parts > 1 ? splitBm(ln.bm, parts, strict) : [];
    const B = cutAt(ln.bm, bmCuts);
    const E = cutAt(ln.en, alignEn(ln.bm, bmCuts, ln.en));
    const total = B.reduce((s, x) => s + x.length, 0);
    let t = a;
    B.forEach((bm, k) => {
      const dt = ((b - a) * bm.length) / total;
      cues.push({ start: t + NARRATION_OFFSET, end: t + dt + NARRATION_OFFSET + (k === B.length - 1 ? 0.25 : 0), bm, en: E[k] ?? "" });
      t += dt;
    });
  });
  // no overlaps: a cue ends where the next one starts (the next line can begin within the 0.25 s hold)
  for (let i = 0; i < cues.length - 1; i++) cues[i].end = Math.min(cues[i].end, cues[i + 1].start);
  return cues;
};

