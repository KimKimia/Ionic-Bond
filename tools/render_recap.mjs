// Renders the Scene 7 recap thumbnails from the ACTUAL scene frames (no subtitles, no new designs).
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const chromiumOptions = { gl: "swangle" };
export const RECAP = [
  ["atom", "Scene2", 19.8],
  ["transfer", "Scene3", 5.2],
  ["ion", "Scene4", 29.2],
  ["attraction", "Scene5", 11.4],
  ["lattice", "Scene6", 15.8],
];
const dir = path.resolve("public/recap");
fs.mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const inputProps = { subs: false, audio: false };
for (const [name, id, t] of RECAP) {
  const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable, chromiumOptions });
  await renderStill({ composition, serveUrl, output: path.join(dir, `${name}.jpg`), frame: Math.round(t * 30), inputProps, imageFormat: "jpeg", jpegQuality: 86, scale: 0.5, browserExecutable, chromiumOptions, overwrite: true });
  console.log("recap", name);
}
