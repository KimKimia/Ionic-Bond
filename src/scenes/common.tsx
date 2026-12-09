// Shared helpers for the scene compositions (Scenes 2-7 + end card).
// Camera model: a straight-on perspective camera at (cx, cy, d) looking at (cx, cy, 0), FOV 28,
// the same framing as the approved storyboard (two-shot: d = 30, Na at x = -5.6, Cl at x = 5.2, y = 1).
// Because the camera always looks straight down -z, a world point on z = 0 projects with a single
// scale factor, so labels can be anchored to atoms exactly (see `toPx`).
import React, { useLayoutEffect } from "react";
import { TRIMMED_VOICE_SCENES, useCut } from "../versionB/research";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { fontFamily } from "../fonts";
import { COLOURS } from "../science/constants";
import { NARRATION_OFFSET } from "../components/Subtitles";
import { designT, realT } from "./timewarp";

export const FPS = 30;
export const FOV = 28;
export const NA_X = -5.6;
export const CL_X = 5.2;
export const ATOM_Y = 1.0;
export const TWO_SHOT: Cam = { x: 0, y: 0, d: 30 };

export type SceneProps = { music?: boolean; subs?: boolean; audio?: boolean };
export const TAN = Math.tan(((FOV / 2) * Math.PI) / 180);
// Camera that puts world point (x, y) at `frac` of the screen height (0.5 = centre) at distance d.
export const frame = (x: number, y: number, d: number, frac = 0.5): Cam => ({ x, y: y - (0.5 - frac) * 2 * TAN * d, d });
// 9:16 two-shot: both atoms in the upper half, room for labels above and cards/subtitles below.
export const TALL_TWO_SHOT: Cam = frame(-0.2, ATOM_Y, 66, 0.36);
export const twoShot = (tall: boolean) => (tall ? TALL_TWO_SHOT : TWO_SHOT);
// 9:16 subtitle line length (narrower screen)
export const subCues = (tall: boolean) => (tall ? 34 : 52);
export type Cam = { x: number; y: number; d: number };

export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const k = (t: number, times: number[], values: number[]) =>
  interpolate(t, times, values, { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
// linear version (for constant-speed motion)
export const kl = (t: number, times: number[], values: number[]) =>
  interpolate(t, times, values, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// t = design time of the scene (follows the narration through the time map); rt = real time (idle motion).
export const useT = (scene?: number) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const rt = frame / fps;
  return { t: scene ? designT(scene, rt) : rt, rt, fps, W: width, H: height, frame, tall: height > width };
};

// Camera keyframes: list of [time, cam]; eased between neighbours.
export const camAt = (t: number, keys: [number, Cam][]): Cam => {
  const T = keys.map((x) => x[0]);
  return {
    x: k(t, T, keys.map((x) => x[1].x)),
    y: k(t, T, keys.map((x) => x[1].y)),
    d: k(t, T, keys.map((x) => x[1].d)),
  };
};

export const pxPerUnit = (H: number, d: number) => H / 2 / Math.tan(((FOV / 2) * Math.PI) / 180) / d;
export const toPx = (cam: Cam, W: number, H: number, x: number, y: number) => {
  const s = pxPerUnit(H, cam.d);
  return { left: W / 2 + (x - cam.x) * s, top: H / 2 - (y - cam.y) * s };
};

const CameraRig: React.FC<{ cam: Cam }> = ({ cam }) => {
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    camera.position.set(cam.x, cam.y, cam.d);
    camera.lookAt(cam.x, cam.y, 0);
    camera.updateProjectionMatrix();
  });
  return null;
};

export const Stage3D: React.FC<{ cam: Cam; children: React.ReactNode; opacity?: number }> = ({ cam, children, opacity = 1 }) => {
  const { W, H } = useT();
  if (opacity <= 0.001) return null;
  return (
    <AbsoluteFill style={{ opacity }}>
      <ThreeCanvas width={W} height={H} camera={{ fov: FOV, position: [cam.x, cam.y, cam.d], near: 0.1, far: 400 }}>
        <CameraRig cam={cam} />
        <ambientLight intensity={0.45} />
        <pointLight position={[cam.x, cam.y + 8, cam.d - 8]} intensity={420} />
        <pointLight position={[cam.x - 14, cam.y - 6, 10]} intensity={120} color="#6aa8ff" />
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

export const Background: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 40%, ${COLOURS.backgroundGlow} 0%, ${COLOURS.background} 75%)`,
      fontFamily,
      color: COLOURS.label,
    }}
  >
    {children}
  </AbsoluteFill>
);

// Fade + slide-in label at a screen position (centre anchored).
export const Label: React.FC<{
  t: number;
  at: number;
  until: number;
  left: number;
  top: number;
  children: React.ReactNode;
  anchor?: "centre" | "top";
}> = ({ t, at, until, left, top, children, anchor = "centre" }) => {
  const { width, height } = useVideoConfig();
  const tall = height > width;
  const o = k(t, [at, at + 0.4, until - 0.35, until], [0, 1, 1, 0]);
  if (o <= 0.001) return null;
  const dy = k(t, [at, at + 0.4], [16, 0]);
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: top + dy,
        opacity: o,
        transform: anchor === "centre" ? "translate(-50%, -50%)" : "translateX(-50%)",
        textAlign: "center",
        whiteSpace: tall ? "normal" : "nowrap",
        width: tall ? width * 0.92 : undefined,
      }}
    >
      {children}
    </div>
  );
};

export const Title: React.FC<{ title: React.ReactNode; sub?: React.ReactNode; stats?: React.ReactNode; colour?: string; size?: number }> = ({
  title,
  sub,
  stats,
  colour = COLOURS.label,
  size = 1,
}) => (
  <>
    <div style={{ fontSize: 46 * size, fontWeight: 700, color: colour, textShadow: "0 0 14px rgba(0,0,0,0.6)" }}>{title}</div>
    {sub ? <div style={{ fontSize: 28 * size, color: COLOURS.muted }}>{sub}</div> : null}
    {stats ? <div style={{ fontSize: 32 * size, fontWeight: 700, color: COLOURS.electron, marginTop: 4 }}>{stats}</div> : null}
  </>
);

export const CardBox: React.FC<{ children: React.ReactNode; light?: boolean; width?: number; border?: string }> = ({ children, light, width, border }) => {
  const vc = useVideoConfig();
  const tall = vc.height > vc.width;
  return (
  <div
    style={{
      background: light ? "#f7f9ff" : "rgba(10,20,46,0.9)",
      color: light ? "#1d2340" : COLOURS.label,
      border: `2px solid ${border ?? (light ? "#d5dcf0" : COLOURS.transferred)}`,
      borderRadius: 22,
      padding: "18px 32px",
      textAlign: "center",
      width: width && tall ? Math.min(width, vc.width * 0.92) : width,
      maxWidth: tall ? vc.width * 0.92 : undefined,
      boxSizing: tall ? "border-box" : undefined,
      display: tall ? "inline-block" : undefined,
      whiteSpace: "normal",
      boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
    }}
  >
    {children}
  </div>
  );
};

// ---------- audio ----------
export const Voice: React.FC<{ scene: number }> = ({ scene }) => {
  const { fps } = useVideoConfig();
  const { cut, research } = useCut();
  if (cut === "v1") return null; // Viewing 1: sound off (no narration)
  const file = research && TRIMMED_VOICE_SCENES.includes(scene) ? `research/scene${scene}` : `scene${scene}`;
  return (
    <Sequence from={Math.round(NARRATION_OFFSET * fps)}>
      <Audio src={staticFile(`audio/voice/${file}.wav`)} />
    </Sequence>
  );
};

export type SfxCue = [number, string, number]; // [time s, file name without .wav, volume]
// Cue times are design times; with `scene` they are mapped onto the current narration.
export const Sfx: React.FC<{ cues: SfxCue[]; scene?: number }> = ({ cues, scene }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {cues.map(([at, name, vol], i) => (
        <Sequence key={i} from={Math.max(0, Math.round((scene ? realT(scene, at) : at) * fps))}>
          <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </>
  );
};

// Standalone previews of one scene carry the music bed themselves; the Full film plays one continuous bed.
export const SceneMusic: React.FC<{ seconds: number; startAt: number }> = ({ seconds, startAt }) => {
  const { fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile("audio/music/bed.ogg")}
      startFrom={Math.round(startAt * fps)}
      volume={(f) => interpolate(f, [0, 12, seconds * fps - 12, seconds * fps], [0, 0.75, 0.75, 0], { extrapolateRight: "clamp" })}
    />
  );
};

// Word-synced "pop" scale (ease-out-back) for small elements appearing on a spoken word
export const popIn = (t: number, at: number, dur = 0.35) => {
  const p = kl(t, [at, at + dur], [0, 1]);
  if (p <= 0) return 0;
  const c1 = 1.70158;
  return 1 + (c1 + 1) * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
};

// Electron arrangement such as "2.8.1", written digit by digit as each number is spoken.
// Clean reveal: nothing shows before its time (no faint placeholders), the dot appears together with its
// digit, and each digit fades in from 80% size, so no half-drawn or overlapping frames.
export const DigitReveal: React.FC<{ t: number; digits: string[]; times: number[]; size: number; glow?: boolean }> = ({ t, digits, times, size, glow = false }) => (
  <span style={{ fontSize: size, fontWeight: 700, letterSpacing: 2, whiteSpace: "nowrap" }}>
    {digits.map((d, i) => {
      const p = kl(t, [times[i], times[i] + 0.15], [0, 1]);
      const g = glow ? k(t, [times[i], times[i] + 0.15, times[i] + 0.8], [0, 1, 0]) : 0;
      return (
        <span
          key={i}
          style={{
            display: "inline-block",
            opacity: p,
            transform: `scale(${0.8 + 0.2 * ease(p)})`,
            color: g > 0.05 ? "#ffffff" : COLOURS.electron,
            textShadow: g > 0 ? `0 0 ${18 * g}px ${COLOURS.electron}` : undefined,
          }}
        >
          {i > 0 ? "." : ""}
          {d}
        </span>
      );
    })}
  </span>
);
