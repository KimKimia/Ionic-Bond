// Renders storyboard key frames (16:9 + 9:16) and one board per scene.
// usage: node tools/render_storyboard.mjs [ids...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const browserExecutable =
  process.env.REMOTION_BROWSER ??
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const chromiumOptions = { gl: "swangle" };
const root = process.cwd();
const kfDir = path.join(root, "public/storyboard/kf");
const boardDir = path.join(root, "02-storyboard/boards");
fs.mkdirSync(path.join(kfDir, "16x9"), { recursive: true });
fs.mkdirSync(path.join(kfDir, "9x16"), { recursive: true });
fs.mkdirSync(boardDir, { recursive: true });

const ids = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["1A","1B","1C","1D","2A","2B","2C","2D","3A","3B","3C","3D","3E","4A","4B","4C","4D","5A","5B","5C","6A","6B","6C","6D","7B","END"];

const doBundle = () => bundle({ entryPoint: path.join(root, "src/index.ts") });
const still = async (serveUrl, id, inputProps, output, scale) => {
  const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable, chromiumOptions });
  await renderStill({ composition, serveUrl, output, inputProps, imageFormat: "jpeg", jpegQuality: 88, scale, browserExecutable, chromiumOptions, overwrite: true });
};
const t0 = Date.now();
let url = await doBundle();
const renderKf = async (u, id) => {
  await still(u, "KF16", { id, guides: true }, path.join(kfDir, "16x9", `${id}.jpg`), 2 / 3);
  await still(u, "KF9", { id, guides: true }, path.join(kfDir, "9x16", `${id}.jpg`), 0.5);
  console.log("kf", id, ((Date.now() - t0) / 1000).toFixed(0) + "s");
};
for (const id of ids) await renderKf(url, id);
if (!process.argv.slice(2).length || ids.includes("7A")) {
  url = await doBundle(); // picks up freshly rendered thumbnails for the recap
  await renderKf(url, "7A");
}
if (!process.argv.slice(2).length || process.env.BOARDS) {
  url = await doBundle();
  for (const scene of [1, 2, 3, 4, 5, 6, 7]) {
    await still(url, "Board", { scene }, path.join(boardDir, `scene-${scene}.jpg`), 1);
    console.log("board", scene);
  }
}
console.log("done", ((Date.now() - t0) / 1000).toFixed(0) + "s");
