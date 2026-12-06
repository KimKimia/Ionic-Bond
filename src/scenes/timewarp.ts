// Narration time map (05-audio/time-warp.json, built by tools/audio/make_warp.py).
// The animation was designed against the first reading ("design time"). After a re-recording, each scene maps
// real time onto design time, so every word-synced cue follows the new voice without re-typing hundreds of numbers.
// Idle motion (bobbing, blinking, slow spins) uses real time so its speed never changes.
import warp from "../../05-audio/time-warp.json";

const anchors = (scene: number): number[][] => (warp.scenes as Record<string, number[][]>)[String(scene)] ?? [[0, 0], [1, 1]];

const interp = (x: number, xs: number[], ys: number[]) => {
  const n = xs.length;
  if (x <= xs[0]) return ys[0] + (x - xs[0]);
  if (x >= xs[n - 1]) return ys[n - 1] + (x - xs[n - 1]);
  let i = 1;
  while (xs[i] < x) i++;
  return ys[i - 1] + ((x - xs[i - 1]) * (ys[i] - ys[i - 1])) / (xs[i] - xs[i - 1]);
};

export const designT = (scene: number, realT: number) => {
  const a = anchors(scene);
  return interp(realT, a.map((p) => p[0]), a.map((p) => p[1]));
};
export const realT = (scene: number, designT: number) => {
  const a = anchors(scene);
  return interp(designT, a.map((p) => p[1]), a.map((p) => p[0]));
};
