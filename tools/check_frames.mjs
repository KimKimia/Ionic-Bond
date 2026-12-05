// Draft check: renders stills of a composition at given times and tiles them into a contact sheet.
// usage: node tools/check_frames.mjs <CompositionId> <out.jpg> t1 t2 ... [--props '{"subs":true}']
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const chromiumOptions = { gl: "swangle" };
const args = process.argv.slice(2);
let inputProps = {};
const pi = args.indexOf("--props");
if (pi >= 0) { inputProps = JSON.parse(args[pi + 1]); args.splice(pi, 2); }
const [id, out, ...times] = args;
const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR ?? "/tmp", "frames-"));
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable, chromiumOptions });
const files = [];
for (const [i, ts] of times.entries()) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(ts) * composition.fps));
  const f = path.join(tmp, `${String(i).padStart(2, "0")}.jpg`);
  await renderStill({ composition, serveUrl, output: f, frame, inputProps, imageFormat: "jpeg", jpegQuality: 80, scale: 0.5, browserExecutable, chromiumOptions, overwrite: true });
  files.push(f);
  console.log("frame", ts);
}
const cols = composition.height > composition.width ? Math.min(times.length, 4) : times.length > 4 ? 3 : 2;
const inputs = files.flatMap((f) => ["-i", f]);
const labels = files.map((_, i) => `[${i}:v]drawtext=text='t=${times[i]}':x=10:y=10:fontsize=28:fontcolor=yellow:box=1:boxcolor=black@0.6[v${i}]`).join(";");
const rows = Math.ceil(files.length / cols);
const pads = [];
for (let i = files.length; i < rows * cols; i++) pads.push(i);
const layout = Array.from({ length: rows * cols }, (_, i) => `${(i % cols) === 0 ? "0" : Array.from({ length: i % cols }, () => "w0").join("+")}_${Math.floor(i / cols) === 0 ? "0" : Array.from({ length: Math.floor(i / cols) }, () => "h0").join("+")}`).join("|");
const padSrc = pads.map((p, j) => `color=black:s=${Math.round(composition.width / 2)}x${Math.round(composition.height / 2)}:d=1[p${j}]`).join(";");
const all = [...files.map((_, i) => `[v${i}]`), ...pads.map((_, j) => `[p${j}]`)].join("");
const fc = `${labels}${padSrc ? ";" + padSrc : ""};${all}xstack=inputs=${rows * cols}:layout=${layout}`;
execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...inputs, "-filter_complex", fc, "-frames:v", "1", out]);
console.log("sheet", out);
