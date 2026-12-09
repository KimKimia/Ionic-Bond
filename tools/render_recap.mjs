// Renders the Scene 7 recap thumbnails from the ACTUAL scene frames (no subtitles, no new designs).
// `node tools/render_recap.mjs`   -> Version A (public/recap)
// `node tools/render_recap.mjs B` -> Version B tabletop look (public/recapB, from the B-Scene compositions)
// `node tools/render_recap.mjs R1` / `R2` -> research Viewing 1 / Viewing 2 (public/recapR1, recapR2)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const chromiumOptions = { gl: "swangle" };
// times are design times (the moment in the animation); they are mapped onto the current narration
// with 05-audio/time-warp.json, so the same moment is captured after a re-recording.
const warp = JSON.parse(fs.readFileSync(path.resolve("05-audio/time-warp.json"), "utf8")).scenes;
const realT = (id, d) => {
  const a = warp[id.match(/\d+$/)[0]];
  for (let i = 1; i < a.length; i++) if (d <= a[i][1]) return a[i - 1][0] + ((d - a[i - 1][1]) * (a[i][0] - a[i - 1][0])) / (a[i][1] - a[i - 1][1]);
  return d;
};
const mode = process.argv[2] ?? "";
const isB = mode === "B" || mode === "R1" || mode === "R2";
const prefix = mode === "B" ? "B-" : mode === "R1" ? "R1-" : mode === "R2" ? "R2-" : "";
export const RECAP = [
  ["atom", "Scene2", 19.8],
  ["transfer", "Scene3", 5.2],
  ["ion", "Scene4", 29.2],
  ["attraction", "Scene5", 11.4],
  ["lattice", "Scene6", isB ? 16.0 : 15.8],
].map(([n, id, t]) => [n, `${prefix}${id}`, t]);
const dir = path.resolve(mode ? `public/recap${mode}` : "public/recap");
fs.mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const inputProps = { subs: false, audio: false };
for (const [name, id, t] of RECAP) {
  const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable, chromiumOptions });
  await renderStill({ composition, serveUrl, output: path.join(dir, `${name}.jpg`), frame: Math.round(realT(id, t) * 30), inputProps, imageFormat: "jpeg", jpegQuality: 86, scale: 0.5, browserExecutable, chromiumOptions, overwrite: true });
  console.log("recap", name);
}
