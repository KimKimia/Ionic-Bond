// Version B · Scene 5 – Tarikan elektrostatik (Electrostatic attraction), 17 s. Tabletop look.
// Same narration, subtitles, beat times, music and SFX as Version A Scene 5.
// Science (as Version A): the ionic bond IS the electrostatic attraction between oppositely charged ions
// (no sticks, no sharing). It acts in all directions -> each ion is surrounded by 6 opposite ions.
// Ions are then simplified to spheres (Na+ : Cl- radius ratio 102 : 181).
import React from "react";
import { AbsoluteFill } from "remotion";
import { WORLD_UNIT } from "../components/Atom3D";
import { Chem } from "../Chem";
import { CHLORIDE_ION, COLOURS, SODIUM_ION } from "../science/constants";
import { fontFamily } from "../fonts";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { SceneMusic, Sfx, Voice, k, popIn, useT } from "../scenes/common";
import { CL_B, HGT_B, NA_B } from "./Scene4B";
import { useCut } from "./research";
import { LAT_CENTRE, LAT_R_CL, LAT_R_NA, LAT_ROT0, LAT_S, LatticeB, SixLines, isPair, latWorld, manh, cheb } from "./LatticeB";
import { B, Leader, ModelAtom, TableStage, TCam, lerpCam, project } from "./Tabletop";

export const SCENE5B_SECONDS = 17;

const NA_END = -3.6;
const CL_END = 3.8;
const R_NA = SODIUM_ION.displayScale * WORLD_UNIT; // outer ring radii of the ion models
const R_CL = CHLORIDE_ION.displayScale * WORLD_UNIT;
const Wd = { attract: 1.32, menarik: 2.6, strong: 4.32, electrostatic: 8.2, bond: 10.46, allDirections: 12.3 };
type V3 = [number, number, number];

// lattice rotation, continued without a jump in Scene 6
export const latRotS5B = (t: number) => LAT_ROT0 + Math.max(0, t - 14.5) * 0.12;
// the lattice camera at the end of this scene (Scene 6 starts here)
export const LAT_CAM_B: TCam = { pos: [3.2, 6.0, 10.6], target: [0, 3.3, 0], fov: 32 };

const C = (x: number, y: number, z: number, tx: number, ty: number, fov = 32): TCam => ({ pos: [x, y, z], target: [tx, ty, 0], fov });
const KEYS: [number, TCam][] = [
  [0, C(0, 5.3, 17.6, 0, 3.9)], // where Scene 4 ended
  [4.2, C(0, 5.0, 16.8, 0, 3.7)],
  [11.8, C(0, 5.0, 16.4, 0, 3.7)],
  [13.2, LAT_CAM_B],
  [17, LAT_CAM_B],
];
const camAt = (t: number): TCam => {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [t0, a] = KEYS[i];
  const [t1, b] = KEYS[i + 1];
  return lerpCam(a, b, k(t, [t0, t1], [0, 1]));
};

// Lens-shaped dotted gold field between the two ion models; brightness pulses flow from both ions to the middle.
const FieldLines: React.FC<{ a: number; b: number; rt: number; o: number; boost: number }> = ({ a, b, rt, o, boost }) => (
  <group>
    {[-1.3, -0.65, 0, 0.65, 1.3].map((h, j) => {
      const x0 = a + Math.sqrt(R_NA * R_NA - h * h) + 0.12;
      const x1 = b - Math.sqrt(R_CL * R_CL - h * h) - 0.12;
      return Array.from({ length: 13 }, (_, i) => {
        const p = (i + 1) / 14;
        const fromEnd = Math.min(p, 1 - p) * 2;
        const wave = 0.5 + 0.5 * Math.cos((fromEnd * 3 - rt * 2.2) * Math.PI);
        const grow = Math.min(1, Math.max(0, o * 1.6 - fromEnd * 0.6));
        if (grow <= 0) return null;
        return (
          <mesh key={`${j}-${i}`} position={[x0 + (x1 - x0) * p, HGT_B + h * (1 - 0.45 * Math.sin(Math.PI * p)), 0.05]}>
            <sphereGeometry args={[0.04 + 0.02 * wave * boost, 10, 8]} />
            <meshStandardMaterial color={B.gold} emissive={B.gold} emissiveIntensity={0.5 + 0.5 * wave} metalness={0.5} roughness={0.3} transparent opacity={grow * (0.45 + 0.55 * wave)} />
          </mesh>
        );
      });
    })}
  </group>
);

const Ball: React.FC<{ na: boolean; pos: V3; r: number }> = ({ na, pos, r }) => {
  if (r <= 0.001) return null;
  const c = na ? B.sodium : B.chlorine;
  return (
    <mesh position={pos} castShadow>
      <sphereGeometry args={[r, 40, 28]} />
      <meshPhysicalMaterial color={c} roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} emissive={c} emissiveIntensity={0.06} />
    </mesh>
  );
};

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", padding: "12px 28px", borderLeft: `3px solid ${B.gold}`, background: "rgba(20,12,6,0.66)", ...style }}>{children}</div>
);

export const Scene5B: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W, H } = useT(5);
  const { research } = useCut();
  const cam = camAt(t);
  const P = (p: V3) => project(cam, W, H, p);
  const lab = (at: number, until: number) => k(t, [at, at + 0.35, until - 0.3, until], [0, 1, 1, 0]);

  const drift = k(t, [0.6, 3.6], [0, 1]);
  const a = NA_B[0] + (NA_END - NA_B[0]) * drift;
  const b = CL_B[0] + (CL_END - CL_B[0]) * drift;
  const field = k(t, [Wd.attract, Wd.attract + 1.2, 12.0, 12.6], [0, 1, 1, 0]);
  const boost = k(t, [Wd.electrostatic, Wd.electrostatic + 0.4, 11.6, 12.0], [0, 1, 1, 0]);

  // simplify to spheres, then the lattice grows around the pair
  const shrink = k(t, [12.2, 12.9], [1, 0]);
  const grow = k(t, [12.25, 12.9], [0, 1]);
  const slide = k(t, [12.4, 13.2], [0, 1]);
  const rotY = latRotS5B(t);
  const H3 = 3; // centre index of the 7-grid
  const naTo = latWorld(H3, H3, H3, rotY);
  const clTo = latWorld(H3 + 1, H3, H3, rotY);
  const naSph: V3 = [a + (naTo[0] - a) * slide, HGT_B + (naTo[1] - HGT_B) * slide, naTo[2] * slide];
  const clSph: V3 = [b + (clTo[0] - b) * slide, HGT_B + (clTo[1] - HGT_B) * slide, clTo[2] * slide];
  const latticeOn = t >= 13.2;
  const highlight = k(t, [13.6, 14.6], [0, 1]);

  // points on the outer rings (upper left of Na+, upper right of Cl-) for the label leader lines
  const naRing = P([a - R_NA * 0.71, HGT_B + R_NA * 0.71, 0.05]);
  const clRing = P([b + R_CL * 0.71, HGT_B + R_CL * 0.71, 0.05]);

  return (
    <AbsoluteFill style={{ background: B.bg, fontFamily, color: B.label }}>
      <TableStage c={cam} W={W} H={H} fx={cam.target[0]}>
        {shrink > 0.001 ? (
          <>
            {/* the ion models shrink into their nuclei, which become the simplified spheres */}
            <group position={[a, HGT_B, 0]} scale={shrink}>
              <ModelAtom species={SODIUM_ION} position={[0, -HGT_B, 0]} height={HGT_B} />
            </group>
            <group position={[b, HGT_B, 0]} scale={shrink}>
              {/* gold marker retired after Scene 4: the electron is now just one of chloride's 18 */}
              <ModelAtom species={CHLORIDE_ION} position={[0, -HGT_B, 0]} height={HGT_B} marker={t < 0.5} />
            </group>
            <FieldLines a={a} b={b} rt={rt} o={field} boost={boost} />
          </>
        ) : null}
        {!latticeOn ? (
          <>
            <Ball na pos={naSph} r={LAT_R_NA * grow} />
            <Ball na={false} pos={clSph} r={LAT_R_CL * grow} />
          </>
        ) : null}
        {latticeOn ? (
          <>
            <LatticeB
              rotY={rotY}
              highlight={highlight}
              rodTop={LAT_CENTRE[1] - LAT_R_NA}
              appear={(i, j, kk) => {
                if (cheb(i, j, kk) > 1) return 0;
                if (isPair(i, j, kk)) return 1;
                return popIn(t, 13.2 + (manh(i, j, kk) - 0) * 0.25, 0.4);
              }}
            />
            <SixLines rotY={rotY} o={k(t, [13.8, 14.6], [0, 1])} />
          </>
        ) : null}
        {!latticeOn && slide > 0 ? <LatticeB rotY={rotY} appear={() => 0} stand={slide} rodTop={LAT_CENTRE[1] - LAT_R_NA} /> : null}
      </TableStage>

      {/* 5A: labels in the top corners, with leader lines to the ion models */}
      <Leader from={naRing} to={{ left: W * 0.035 + 330, top: H * 0.12 }} align="right" opacity={lab(Wd.attract + 0.1, 12.1)} size={34}>
        <div style={{ color: COLOURS.positive }}>
          ion positif <Chem>Na^+</Chem>
        </div>
        <div style={{ fontSize: 22, color: B.muted, fontWeight: 500 }}>(positive ion)</div>
      </Leader>
      <Leader from={clRing} to={{ left: W * 0.965 - 330, top: H * 0.12 }} opacity={lab(Wd.attract + 0.6, 12.1)} size={34}>
        <div style={{ color: COLOURS.negative }}>
          ion negatif <Chem>Cl^-</Chem>
        </div>
        <div style={{ fontSize: 22, color: B.muted, fontWeight: 500 }}>(negative ion)</div>
      </Leader>
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.035, textAlign: "center", opacity: lab(Wd.menarik, Wd.strong + 0.4) }}>
        <div style={{ fontSize: 50, fontWeight: 700, color: B.gold, textShadow: "0 2px 12px #000" }}>Saling menarik!</div>
        <div style={{ fontSize: 26, color: B.muted }}>(Attract each other)</div>
        <div style={{ fontSize: 50, color: B.gold, letterSpacing: 30, marginTop: -6 }}>→ ←</div>
      </div>
      {/* 5B */}
      <Card style={{ left: "50%", transform: "translateX(-50%)", top: 26, width: 1080, textAlign: "center", opacity: lab(Wd.strong, 12.1) }}>
        <div style={{ fontSize: 22, color: B.muted }}>daya tarikan kuat antara ion bercas berlawanan (strong attraction between oppositely charged ions)</div>
        {t > Wd.electrostatic ? (
          <>
            <div style={{ fontSize: 46, fontWeight: 700, marginTop: 4 }}>
              <span style={{ color: B.gold, display: "inline-block", transform: `scale(${popIn(t, Wd.electrostatic)})` }}>Tarikan elektrostatik</span>
              <span style={{ display: "inline-block", opacity: t > Wd.bond ? 1 : 0, transform: `scale(${popIn(t, Wd.bond)})` }}>&nbsp;= Ikatan ion</span>
            </div>
            <div style={{ fontSize: 24, color: B.muted }}>(Electrostatic attraction{t > Wd.bond ? " = Ionic bond" : ""})</div>
          </>
        ) : null}
      </Card>
      {/* 5C */}
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.06, textAlign: "center", opacity: lab(Wd.allDirections, 17.6) }}>
        <div style={{ fontSize: 50, fontWeight: 700, color: B.gold, textShadow: "0 2px 12px #000" }}>Ke semua arah</div>
        <div style={{ fontSize: 26, color: B.muted }}>(In all directions)</div>
      </div>
      <div style={{ position: "absolute", right: W * 0.05, top: H * 0.55, fontSize: 22, color: B.muted, textAlign: "center", opacity: lab(13.4, 17.6) }}>
        ion dipermudahkan sebagai sfera
        <br />
        (ions simplified as spheres)
      </div>
      <div style={{ position: "absolute", left: W * 0.06, top: H * 0.55, fontSize: 26, textAlign: "center", opacity: lab(14.2, 17.6) }}>
        <span style={{ color: B.sodium, fontWeight: 700 }}>● Na⁺</span>&nbsp;&nbsp;<span style={{ color: B.chlorine, fontWeight: 700 }}>● Cl⁻</span>
        {research ? null : <div style={{ fontSize: 22, color: B.muted }}>1 ion → 6 jiran (6 neighbours)</div>}
      </div>

      {subs ? <Subtitles cues={sceneCues(5, 52)} /> : null}
      {audio ? (
        <>
          <Voice scene={5} />
          {music ? <SceneMusic seconds={SCENE5B_SECONDS} startAt={104} /> : null}
          <Sfx
            scene={5}
            cues={[
              [1.0, "hum", 0.12],
              [Wd.menarik, "pop", 0.16],
              [Wd.electrostatic - 0.4, "hum", 0.14],
              [Wd.electrostatic, "tick", 0.2],
              [Wd.bond, "chime", 0.12],
              [12.2, "whoosh", 0.16],
              [13.2, "snap", 0.2],
              [13.7, "sparkle", 0.1],
            ]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
