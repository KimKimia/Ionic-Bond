// Remotion settings for this project.
// This cloud machine has no GPU, so 3D is drawn by the CPU (SwiftShader via ANGLE).
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setChromiumOpenGlRenderer("swangle");
Config.setConcurrency(3);
// Use the browser already installed on this machine instead of downloading one.
Config.setBrowserExecutable(
  process.env.REMOTION_BROWSER ??
    "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
);
