// Version B · Scene 1 – Cangkuk pembuka (Opening hook), 16 s. Tabletop look.
// Same narration, subtitles, music, sound effects and beat times as Version A Scene 1:
// beats use Version A's design times (t), mapped onto the v2 recording by the same time warp.
// One long wooden lab bench; the camera glides along it: sodium -> chlorine -> sealed reaction -> salt,
// then zooms through a desk magnifier into one salt grain (hand-off to Scene 2).
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RoundedBox } from "@react-three/drei";
import { ReactionVessel, SaltCrystals } from "../storyboard/Props";
import { Chem } from "../Chem";
import { fontFamily } from "../fonts";
import { Subtitles, sceneCues, NARRATION_OFFSET } from "../components/Subtitles";
import { designT, realT } from "../scenes/timewarp";
import { k } from "../scenes/common";
import { B, Leader, TableStage, TCam, lerpCam, project } from "./Tabletop";

export const SCENE1B_SECONDS = 16;

// stations along the bench (x)
const NA_X = 0;
const FL_X = 12;
const VE_X = 24;
const SA_X = 35;
const LENS: [number, number, number] = [SA_X, 1.75, 2.4];

// ---- props (Version B, built for the table: everything rests on y = 0) --------------------------
const SodiumOnTile: React.FC = () => (
  <group>
    <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
      <boxGeometry args={[5, 0.1, 3.4]} />
      <meshPhysicalMaterial color="#f1f2f4" roughness={0.35} clearcoat={0.5} />
    </mesh>
    <group position={[0, 0.7, 0]} rotation={[0, -0.95, 0]}>
      <RoundedBox args={[2.4, 1.2, 1.5]} radius={0.1} smoothness={4} castShadow>
        <meshStandardMaterial color="#aeb2b8" roughness={0.8} metalness={0.15} />
      </RoundedBox>
      {/* freshly cut, shiny face */}
      <mesh position={[1.21, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.32, 1.02]} />
        <meshPhysicalMaterial color="#eef1f6" metalness={0.55} roughness={0.15} clearcoat={1} emissive="#9aa6b8" emissiveIntensity={0.3} />
      </mesh>
    </group>
  </group>
);

const FlaskOnCork: React.FC<{ rt: number }> = ({ rt }) => (
  <group>
    <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
      <torusGeometry args={[0.95, 0.22, 16, 48]} />
      <meshStandardMaterial color="#9a6b3e" roughness={0.9} />
    </mesh>
    <group position={[0, 1.95, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[1.75, 64, 48]} />
        <meshPhysicalMaterial color="#eef6ff" transparent opacity={0.2} roughness={0.04} clearcoat={1} depthWrite={false} />
      </mesh>
      {/* yellow-green chlorine gas, gently swirling */}
      <mesh rotation={[0, rt * 0.2, 0]}>
        <sphereGeometry args={[1.64, 48, 32]} />
        <meshStandardMaterial color="#d5ec5e" emissive="#b5d443" emissiveIntensity={0.18} transparent opacity={0.5} depthWrite={false} />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 1.6, 40, 1, true]} />
        <meshPhysicalMaterial color="#eef6ff" transparent opacity={0.22} roughness={0.04} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 3.0, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.4, 0.42, 32]} />
        <meshStandardMaterial color="#2b2f3a" roughness={0.6} />
      </mesh>
    </group>
  </group>
);

// Space-filling Cl2 model on a small stand: chlorine gas is made of Cl2 molecules (pairs), not single atoms.
// Centre distance / radius = 199 pm / 175 pm (bond length / van der Waals radius), so the spheres overlap.
const Cl2Model: React.FC<{ rt: number; appear: number }> = ({ rt, appear }) => {
  const r = 0.55;
  const d = (r * 199) / 175 / 2;
  return (
    <group scale={appear}>
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.66, 0.14, 40]} />
        <meshPhysicalMaterial color="#2a1a10" roughness={0.35} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.045, 1.5, 12]} />
        <meshPhysicalMaterial color="#c9a25a" metalness={1} roughness={0.3} />
      </mesh>
      <group position={[0, 2.0, 0]} rotation={[0, rt * 0.6, 0.25]}>
        {[-d, d].map((x) => (
          <mesh key={x} position={[x, 0, 0]} castShadow>
            <sphereGeometry args={[r, 48, 32]} />
            <meshPhysicalMaterial color={B.chlorine} roughness={0.22} clearcoat={1} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const SaltDish: React.FC = () => (
  <group>
    <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[2.1, 1.9, 0.2, 64]} />
      <meshPhysicalMaterial color="#1d2430" roughness={0.3} clearcoat={1} />
    </mesh>
    <group position={[0, 0.48, 0]}>
      <SaltCrystals scale={0.55} />
    </group>
  </group>
);

// Desk magnifier on a brass arm, its lens already in front of the salt.
export const DeskMagnifier: React.FC = () => {
  const post = 2.5; // post x, beside the lens
  return (
    <group>
      <mesh position={[post, 0.08, LENS[2]]} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.65, 0.16, 40]} />
        <meshPhysicalMaterial color="#2a1a10" roughness={0.35} clearcoat={0.8} />
      </mesh>
      <mesh position={[post, LENS[1] / 2 + 0.1, LENS[2]]} castShadow>
        <cylinderGeometry args={[0.05, 0.06, LENS[1], 12]} />
        <meshPhysicalMaterial color="#c9a25a" metalness={1} roughness={0.3} />
      </mesh>
      <mesh position={[(post + 1.38) / 2, LENS[1], LENS[2]]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, post - 1.38, 10]} />
        <meshPhysicalMaterial color="#c9a25a" metalness={1} roughness={0.3} />
      </mesh>
      <group position={[0, LENS[1], LENS[2]]} rotation={[-0.2, 0, 0]}>
        <mesh castShadow>
          <torusGeometry args={[1.3, 0.09, 16, 96]} />
          <meshPhysicalMaterial color="#c9a25a" metalness={1} roughness={0.25} />
        </mesh>
        <mesh>
          <circleGeometry args={[1.28, 64]} />
          <meshPhysicalMaterial color="#e9f3ff" transparent opacity={0.1} roughness={0.02} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
};

// ---- camera path (design times from Version A) -------------------------------------------------
const C = (x: number, y: number, z: number, tx: number, ty: number, fov = 32): TCam => ({ pos: [x, y, z], target: [tx, ty, 0], fov });
const KEYS: [number, TCam][] = [
  [0, C(NA_X - 1.5, 4.2, 12.5, NA_X, 1.0)],
  [3.6, C(NA_X + 0.5, 3.6, 10.0, NA_X, 0.9)],
  [4.3, C(FL_X - 0.2, 4.6, 14.0, FL_X - 0.4, 2.0)],
  [7.3, C(FL_X + 0.6, 4.2, 12.8, FL_X - 0.2, 2.0)],
  [8.0, C(VE_X, 4.4, 13.5, VE_X, 1.7)],
  [12.0, C(VE_X + 0.4, 4.0, 12.0, VE_X, 1.6)],
  [12.7, C(SA_X, 2.6, 10.5, SA_X, 1.1)],
  [14.1, C(SA_X, 2.3, 9.0, SA_X, 1.0)],
  [15.6, C(SA_X, 0.85, 0.9, SA_X, 0.45, 40)],
];
const camAt = (t: number): TCam => {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [t0, a] = KEYS[i];
  const [t1, b] = KEYS[i + 1];
  return lerpCam(a, b, k(t, [t0, t1], [0, 1]));
};

export const Scene1B: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = ({ music = true, subs = true, audio = true }) => {
  const frame = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  const rt = frame / fps;
  const t = designT(1, rt);
  const cam = camAt(t);
  const fx = cam.target[0];

  const flash = k(t, [8.0, 8.35, 9.4], [0, 1.25, 0]);
  const crystals = k(t, [9.0, 11.0], [0, 1]);
  const gas = k(t, [8.2, 11.5], [1, 0.25]);
  const clModel = k(t, [5.0, 5.6], [0, 1]);
  const fadeIn = k(t, [0, 0.5], [0, 1]);
  const dive = k(t, [14.7, 15.5], [0, 1]); // end of the zoom: fade to the dark of the particle world

  const P = (p: [number, number, number]) => project(cam, W, H, p);
  const lab = (at: number, until: number) => k(t, [at, at + 0.4, until - 0.3, until], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ background: B.bg, fontFamily, color: B.label }}>
      <AbsoluteFill style={{ opacity: fadeIn }}>
        <TableStage c={cam} W={W} H={H} fx={fx}>
          <group position={[NA_X, 0, 0]}>
            <SodiumOnTile />
          </group>
          <group position={[FL_X, 0, 0]}>
            <FlaskOnCork rt={rt} />
          </group>
          <group position={[FL_X + 3.4, 0, 1.0]}>
            <Cl2Model rt={rt} appear={clModel} />
          </group>
          <group position={[VE_X, 1.6, 0]}>
            <ReactionVessel flash={flash} crystals={crystals} gas={gas} />
          </group>
          <group position={[SA_X, 0, 0]}>
            <SaltDish />
            <DeskMagnifier />
          </group>
        </TableStage>
      </AbsoluteFill>

      {/* 1A sodium */}
      <Leader from={P([NA_X + 0.9, 1.35, 0.6])} to={{ left: P([NA_X + 0.9, 1.35, 0.6]).left + 120, top: P([NA_X + 0.9, 1.35, 0.6]).top - 190 }} opacity={lab(0.9, 3.7)} size={44}>
        <div>
          Natrium, <Chem>Na</Chem>
        </div>
        <div style={{ fontSize: 26, color: B.muted, fontWeight: 500 }}>(Sodium) – logam reaktif</div>
      </Leader>
      {/* 1B chlorine */}
      <Leader from={P([FL_X - 1.1, 2.6, 1.2])} to={{ left: P([FL_X - 1.1, 2.6, 1.2]).left - 150, top: P([FL_X - 1.1, 2.6, 1.2]).top - 200 }} align="right" opacity={lab(4.4, 7.4)} size={44}>
        <div>
          Klorin, <Chem>Cl_2</Chem>
        </div>
        <div style={{ fontSize: 26, color: B.muted, fontWeight: 500 }}>(Chlorine) – gas kuning kehijauan, beracun</div>
      </Leader>
      <Leader from={P([FL_X + 3.4, 2.0 + 0.6, 1.0])} to={{ left: P([FL_X + 3.4, 2.6, 1.0]).left, top: P([FL_X + 3.4, 2.6, 1.0]).top - 160 }} align="center" opacity={lab(5.3, 7.4)} size={30}>
        <div>
          molekul <Chem>Cl_2</Chem> (model)
        </div>
        <div style={{ fontSize: 22, color: B.muted, fontWeight: 500 }}>(chlorine molecule: 2 atoms joined)</div>
      </Leader>
      {/* 1C reaction */}
      <Leader from={P([VE_X + 0.2, 0.45, 1.3])} to={{ left: P([VE_X + 0.2, 0.45, 1.3]).left + 260, top: P([VE_X + 0.2, 0.45, 1.3]).top - 330 }} opacity={lab(9.6, 12.2)} size={42}>
        <div>
          Natrium klorida, <Chem>NaCl</Chem>
        </div>
        <div style={{ fontSize: 26, color: B.muted, fontWeight: 500 }}>(Sodium chloride) – garam meja</div>
      </Leader>
      <div
        style={{
          position: "absolute",
          left: W * 0.06,
          top: H * 0.3,
          opacity: lab(10.0, 12.2),
          padding: "16px 26px",
          borderLeft: `3px solid ${B.gold}`,
          background: "rgba(20,12,6,0.55)",
          fontSize: 32,
          fontWeight: 600,
          lineHeight: 1.35,
        }}
      >
        <div>natrium + klorin</div>
        <div>→ natrium klorida</div>
        <div style={{ fontSize: 22, color: B.muted, fontWeight: 500, marginTop: 4 }}>(sodium + chlorine → sodium chloride)</div>
      </div>
      {/* safety label 1A-1C */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 46,
          fontSize: 24,
          color: "#ffd9b8",
          borderLeft: "3px solid #ff9a3c",
          background: "rgba(60,24,6,0.6)",
          padding: "6px 14px",
          opacity: k(t, [0.3, 0.8, 11.9, 12.3], [0, 1, 1, 0]),
        }}
      >
        ⚠ Demonstrasi makmal sahaja – jangan cuba sendiri (Lab demonstration only – do not try this)
      </div>
      {/* 1D: into the salt */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(255,240,220,${0.25 * dive}) 0%, rgba(11,8,6,${dive}) 60%)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.36, textAlign: "center", opacity: lab(14.3, 16.2) }}>
        <div style={{ fontSize: 50, fontWeight: 700, color: B.label, letterSpacing: 1, textShadow: "0 2px 18px #000" }}>Zum masuk ke dunia zarah</div>
        <div style={{ fontSize: 28, color: B.muted, textShadow: "0 2px 12px #000" }}>(Zooming into the particle world)</div>
      </div>

      {subs ? <Subtitles cues={sceneCues(1, 52)} /> : null}

      {audio ? (
        <>
          {/* same audio as Version A Scene 1: narration (owner's voice, private), SFX and music (original) */}
          <Sequence from={Math.round(NARRATION_OFFSET * fps)}>
            <Audio src={staticFile("audio/voice/scene1.wav")} />
          </Sequence>
          {music ? <Audio src={staticFile("audio/music/bed.ogg")} volume={(f) => interpolate(f, [0, 15, realT(1, 13.9) * fps, realT(1, 14.5) * fps], [0, 1, 1, 0.75], { extrapolateRight: "clamp" })} /> : null}
          {(
            [
              [3.5, "whoosh", 0.22],
              [7.2, "whoosh", 0.22],
              [7.95, "fwoomp", 0.35],
              [9.2, "sparkle", 0.14],
              [11.95, "whoosh", 0.18],
              [14.0, "rise", 0.28],
            ] as [number, string, number][]
          ).map(([at, name, vol]) => (
            <Sequence key={`${name}${at}`} from={Math.round(realT(1, at) * fps)}>
              <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
            </Sequence>
          ))}
        </>
      ) : null}
    </AbsoluteFill>
  );
};
