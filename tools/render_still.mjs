// usage: node tools/render_still.mjs <StillId> <out.png> [scale]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const chromiumOptions = { gl: "swangle" };
const [id, out, scale = "1"] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id, browserExecutable, chromiumOptions });
await renderStill({ composition, serveUrl, output: out, frame: 0, imageFormat: out.endsWith(".png") ? "png" : "jpeg", scale: Number(scale), browserExecutable, chromiumOptions, overwrite: true });
console.log("still", out);
