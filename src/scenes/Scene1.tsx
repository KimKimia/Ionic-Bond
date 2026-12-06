// Scene 1 - Cangkuk pembuka (Opening hook), 16 s.
// Brief: 02-storyboard/scene-briefs/scene-1.md (approved).
import React, { useLayoutEffect } from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Kanta } from "../reference/MascotConcepts";
import { ChlorineFlask, Cl2Molecules, ReactionVessel, SaltCrystals, SodiumBlock } from "../storyboard/Props";
import { Chem } from "../Chem";
import { fontFamily } from "../fonts";
import { COLOURS } from "../science/constants";
import { Subtitles, sceneCues, NARRATION_OFFSET } from "../components/Subtitles";
import type { SceneProps } from "./common";
import { designT, realT } from "./timewarp";

export const SCENE1_SECONDS = 16;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const k = (t: number, times: number[], values: number[]) =>
  interpolate(t, times, values, { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// world layout: three "stations" along x
const NA_X = 0;
const FLASK_X = 13;
const VESSEL_X = 26;
const DISH_X = 37; // salt "we use every day" for 1D
const CRYSTAL: [number, number, number] = [DISH_X, -0.55, 0];
const LENS: [number, number, number] = [DISH_X, -0.25, 2.6]; // KANTA's lens in front of the salt

const CameraRig: React.FC<{ t: number; tall?: boolean }> = ({ t, tall = false }) => {
  const camera = useThree((s) => s.camera);
  const T = [0, 3.6, 4.3, 7.3, 8.0, 12.0, 12.7, 14.1];
  const x = k(t, T, [NA_X, NA_X, FLASK_X, FLASK_X, VESSEL_X, VESSEL_X, DISH_X, DISH_X]);
  // 9:16: further back (narrow screen) and aimed a little lower so the prop sits in the upper half
  const zm = tall ? 1.75 : 1;
  const z = k(t, T, [15, 12.5, 15, 14, 15.5, 14.5, 12.5, 11.5]) * zm;
  const y = k(t, T, [1.6, 1.3, 1.4, 1.3, 1.3, 1.2, 1.4, 1.2]) - (tall ? 1.6 : 0);
  // continuous zoom through KANTA's lens into one salt crystal
  const zt = k(t, [14.2, 15.6], [0, 1]);
  const end: [number, number, number] = [CRYSTAL[0], CRYSTAL[1] + 0.05, CRYSTAL[2] + 0.2];
  const pos: [number, number, number] = [x + (end[0] - x) * zt, y + (end[1] - y) * zt, z + (end[2] - z) * zt];
  const target: [number, number, number] = [x, (tall ? y + 1.6 : y) > 1.3 ? 0.1 - (tall ? 1.6 : 0) : 0.0 - (tall ? 1.6 : 0), 0];
  const lt = k(t, [13.9, 14.4], [0, 1]);
  const look: [number, number, number] = [
    target[0] + (CRYSTAL[0] - target[0]) * lt,
    target[1] + (CRYSTAL[1] - target[1]) * lt,
    target[2] + (CRYSTAL[2] - 1 - target[2]) * lt,
  ];
  useLayoutEffect(() => {
    camera.position.set(...pos);
    camera.lookAt(...look);
    camera.updateProjectionMatrix();
  });
  return null;
};

const Label: React.FC<{ t: number; at: number; until: number; left: number; top: number; children: React.ReactNode }> = ({
  t,
  at,
  until,
  left,
  top,
  children,
}) => {
  const o = k(t, [at, at + 0.4, until - 0.3, until], [0, 1, 1, 0]);
  const dy = k(t, [at, at + 0.4], [16, 0]);
  return (
    <div style={{ position: "absolute", left, top: top + dy, opacity: o, transform: "translateX(-50%)", textAlign: "center", whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

// warp-style particle field at the end of the zoom (hand-off to Scene 2)
const Warp: React.FC<{ t: number; W: number; H: number }> = ({ t, W, H }) => {
  const o = k(t, [14.9, 15.4], [0, 1]);
  if (o <= 0) return null;
  const p = k(t, [14.9, 16], [0, 1]);
  const dots = Array.from({ length: 90 }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180;
    const r0 = ((i * 53) % 100) / 100;
    const r = (r0 + p * 0.9) % 1;
    const R = Math.pow(r, 1.6) * Math.hypot(W, H) * 0.6;
    return { x: W / 2 + Math.cos(a) * R, y: H / 2 + Math.sin(a) * R, s: 2 + r * 7, o: Math.min(1, r * 3) };
  });
  return (
    <AbsoluteFill style={{ opacity: o, background: `radial-gradient(ellipse at 50% 50%, ${COLOURS.backgroundGlow} 0%, ${COLOURS.background} 70%)` }}>
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: d.x,
            top: d.y,
            width: d.s,
            height: d.s,
            borderRadius: "50%",
            background: COLOURS.electron,
            opacity: d.o * 0.85,
            boxShadow: `0 0 ${d.s * 2}px ${COLOURS.electron}`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

export const Scene1: React.FC<SceneProps> = ({ music = true, subs = true, audio = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const tall = height > width;
  const rt = frame / fps; // real time (idle motion)
  const t = designT(1, rt); // design time (follows the narration)

  const flash = k(t, [8.0, 8.35, 9.4], [0, 1.25, 0]);
  const crystals = k(t, [9.0, 11.0], [0, 1]);
  const gas = k(t, [8.2, 11.5], [1, 0.25]);
  const inset = k(t, [5.0, 5.5], [0, 1]);
  // KANTA: floats in, tilts its head ("?"), then brings its lens in front of the salt;
  // its face fades so the lens becomes a clear magnifier we zoom through.
  const kIn = k(t, [12.6, 13.4], [0, 1]);
  const kGo = k(t, [13.9, 14.6], [0, 1]);
  const kRest = tall ? [DISH_X + 1.5, 1.5] : [DISH_X + 2.6, 1.4];
  const kx = kRest[0] + 5.4 * (1 - kIn) + (LENS[0] - kRest[0]) * kGo;
  const ky = kRest[1] + Math.sin(rt * 2.2) * 0.08 * (1 - kGo) + (LENS[1] - kRest[1]) * kGo;
  const kz = 2 + (LENS[2] - 2) * kGo;
  const face = k(t, [13.9, 14.3], [1, 0]);
  const tilt = t > 12.9 && t < 13.9 ? Math.sin((t - 12.9) * Math.PI * 2) * 0.22 : 0;
  const blink = Math.abs(((rt * 0.8) % 1) - 0.5) < 0.02 ? 0.15 : 1;
  const qOpacity = k(t, [13.0, 13.2, 13.8, 14.0], [0, 1, 1, 0]);
  const qScale = k(t, [13.0, 13.25], [0.3, 1]);
  const glare = k(t, [0.4, 3.4], [-1.2, 1.2]);
  const fadeIn = k(t, [0, 0.5], [0, 1]);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #1a2a52 0%, ${COLOURS.background} 78%)`, fontFamily, color: COLOURS.label }}>
      <AbsoluteFill style={{ opacity: fadeIn }}>
        <ThreeCanvas width={width} height={height} camera={{ fov: 30, position: [0, 1, 13], near: 0.05, far: 200 }}>
          <CameraRig t={t} tall={tall} />
          <ambientLight intensity={0.55} />
          <pointLight position={[NA_X + glare * 4, 6, 8]} intensity={220} />
          <pointLight position={[FLASK_X, 6, 9]} intensity={200} />
          <pointLight position={[VESSEL_X, 6, 9]} intensity={200} />
          <pointLight position={[VESSEL_X, -0.4, 1]} intensity={flash * 260} color="#ffb347" />
          <pointLight position={[-10, -4, 8]} intensity={80} color="#6aa8ff" />
          {/* 1A sodium */}
          <group position={[NA_X, -0.3, 0]} scale={1.15}>
            <SodiumBlock />
          </group>
          {/* 1B chlorine */}
          <group position={[FLASK_X - (tall ? 0 : 1.4), tall ? 0.4 : 0.0, 0]} scale={1.1} rotation={[0, rt * 0.15, 0]}>
            <ChlorineFlask />
          </group>
          <group position={tall ? [FLASK_X + 1.75, -2.0, 1.5] : [FLASK_X + 2.9, 0.6, 0.5]} scale={inset * (tall ? 0.72 : 1.0)}>
            <mesh>
              <circleGeometry args={[1.45, 64]} />
              <meshBasicMaterial color="#0b1530" />
            </mesh>
            <mesh>
              <ringGeometry args={[1.45, 1.55, 64]} />
              <meshBasicMaterial color={COLOURS.transferred} />
            </mesh>
            <group position={[0, 0.25, 0.2]} rotation={[0, 0, rt * 0.3]}>
              <Cl2Molecules />
            </group>
          </group>
          {/* 1C reaction (sealed) */}
          <group position={[VESSEL_X, 0.1, 0]} scale={1.0}>
            <ReactionVessel flash={flash} crystals={crystals} gas={gas} />
          </group>
          {/* 1D salt we use every day, on a dark dish */}
          <group position={CRYSTAL}>
            <mesh position={[0, -0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[2.4, 64]} />
              <meshStandardMaterial color="#22305a" roughness={0.4} />
            </mesh>
            <SaltCrystals scale={1.0} />
          </group>
          <pointLight position={[DISH_X, 5, 6]} intensity={200} />
          {/* 1D KANTA */}
          {kIn > 0 ? (
            <group position={[kx, ky, kz]} rotation={[0.05 * (1 - kGo), (-0.35 + kIn * 0.25) * (1 - kGo), tilt]} scale={1.15}>
              <Kanta blink={blink} face={face} />
            </group>
          ) : null}
        </ThreeCanvas>
      </AbsoluteFill>

      {/* labels */}
      <Label t={t} at={0.9} until={3.7} left={width * (tall ? 0.5 : 0.3)} top={tall ? height * 0.17 : 120}>
        <div style={{ fontSize: 56, fontWeight: 700 }}>
          Natrium, <Chem>Na</Chem>
        </div>
        <div style={{ fontSize: 30, color: COLOURS.muted }}>(Sodium) – logam reaktif</div>
      </Label>
      <Label t={t} at={4.4} until={7.4} left={width * (tall ? 0.5 : 0.4)} top={tall ? height * 0.17 : 70}>
        <div style={{ fontSize: 56, fontWeight: 700 }}>
          Klorin, <Chem>Cl_2</Chem>
        </div>
        <div style={{ fontSize: 30, color: COLOURS.muted }}>(Chlorine) – gas kuning kehijauan, beracun</div>
      </Label>
      <Label t={t} at={5.3} until={7.4} left={width * (tall ? 0.3 : 0.73)} top={tall ? height * 0.56 : 700}>
        <div style={{ fontSize: 30, fontWeight: 700 }}>
          molekul <Chem>Cl_2</Chem>
        </div>
        <div style={{ fontSize: 22, color: COLOURS.muted }}>(chlorine molecules)</div>
      </Label>
      <Label t={t} at={9.6} until={12.2} left={width * 0.5} top={tall ? height * 0.15 : 95}>
        <div style={{ fontSize: 52, fontWeight: 700 }}>
          Natrium klorida, <Chem>NaCl</Chem>
        </div>
        <div style={{ fontSize: 28, color: COLOURS.muted }}>(Sodium chloride) – garam meja</div>
      </Label>
      <Label t={t} at={10.0} until={12.2} left={width * (tall ? 0.5 : 0.78)} top={tall ? height * 0.52 : 420}>
        <div style={{ background: "rgba(10,20,46,0.85)", border: `2px solid ${COLOURS.transferred}`, borderRadius: 18, padding: "14px 24px" }}>
          <div style={{ fontSize: 32, fontWeight: 700 }}>natrium + klorin</div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>→ natrium klorida</div>
          <div style={{ fontSize: 22, color: COLOURS.muted, marginTop: 4 }}>(sodium + chlorine → sodium chloride)</div>
        </div>
      </Label>
      {/* safety label 1A-1C */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: tall ? height * 0.105 : 32,
          right: tall ? 40 : undefined,
          fontSize: 24,
          color: "#ffd0b0",
          background: "rgba(120,40,10,0.6)",
          padding: "6px 14px",
          borderRadius: 10,
          opacity: k(t, [0.3, 0.8, 11.9, 12.3], [0, 1, 1, 0]),
        }}
      >
        ⚠ Demonstrasi makmal sahaja – jangan cuba sendiri (Lab demonstration only – do not try this)
      </div>
      {/* KANTA's question mark */}
      <div style={{ position: "absolute", left: width * (tall ? 0.22 : 0.85), top: height * (tall ? 0.12 : 0.02), fontSize: 130, fontWeight: 700, color: COLOURS.transferred, opacity: qOpacity, transform: `scale(${qScale})` }}>?</div>
      <Warp t={t} W={width} H={height} />
      <Label t={t} at={14.3} until={16.2} left={width * 0.5} top={height * 0.36}>
        <div style={{ fontSize: 50, fontWeight: 700, color: COLOURS.electron, textShadow: "0 0 18px #000" }}>Zum masuk ke dunia zarah</div>
        <div style={{ fontSize: 28, color: COLOURS.label, textShadow: "0 0 12px #000" }}>(Zooming into the particle world)</div>
      </Label>

      {subs ? <Subtitles cues={sceneCues(1, tall ? 34 : 52)} tall={tall} /> : null}

      {audio ? (
        <>
          {/* audio: narration (owner's own voice, private), SFX and music (original, generated in code) */}
          <Sequence from={Math.round(NARRATION_OFFSET * fps)}>
            <Audio src={staticFile("audio/voice/scene1.wav")} />
          </Sequence>
          {music ? <Audio src={staticFile("audio/music/bed.ogg")} volume={(f) => interpolate(f, [0, 15, realT(1, 13.9) * fps, realT(1, 14.5) * fps], [0, 1, 1, 0.75], { extrapolateRight: "clamp" })} /> : null}
          <Sequence from={Math.round(realT(1, 3.5) * fps)}>
            <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={Math.round(realT(1, 7.2) * fps)}>
            <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.22} />
          </Sequence>
          <Sequence from={Math.round(realT(1, 7.95) * fps)}>
            <Audio src={staticFile("audio/sfx/fwoomp.wav")} volume={0.35} />
          </Sequence>
          <Sequence from={Math.round(realT(1, 9.2) * fps)}>
            <Audio src={staticFile("audio/sfx/sparkle.wav")} volume={0.14} />
          </Sequence>
          <Sequence from={Math.round(realT(1, 11.95) * fps)}>
            <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.18} />
          </Sequence>
          <Sequence from={Math.round(realT(1, 12.7) * fps)}>
            <Audio src={staticFile("audio/sfx/blip.wav")} volume={0.18} />
          </Sequence>
          <Sequence from={Math.round(realT(1, 13.0) * fps)}>
            <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.2} />
          </Sequence>
          <Sequence from={Math.round(realT(1, 14.0) * fps)}>
            <Audio src={staticFile("audio/sfx/rise.wav")} volume={0.28} />
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
