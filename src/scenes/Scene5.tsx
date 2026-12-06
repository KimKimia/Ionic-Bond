// Scene 5 - Tarikan elektrostatik (Electrostatic attraction), 17 s. Storyboard 5A-5C.
// Science: the ionic bond IS the electrostatic attraction between oppositely charged ions (no sticks,
// no sharing). The attraction acts in all directions -> each ion is surrounded by 6 opposite ions.
// Ions are then simplified to spheres (Na+ : Cl- radius ratio 102 : 181).
import React from "react";
import { Atom3D } from "../components/Atom3D";
import { Lattice3D } from "../components/Lattice3D";
import { Chem } from "../Chem";
import { CHLORIDE_ION, COLOURS, LATTICE, SODIUM_ION } from "../science/constants";
import { Subtitles, sceneCues } from "../components/Subtitles";
import {
  ATOM_Y, Background, CL_X, Cam, CardBox, Label, NA_X, SceneMusic, SceneProps, Sfx, Stage3D, TWO_SHOT, Title, Voice,
  camAt, frame, k, kl, popIn, subCues, toPx, twoShot, useT,
} from "./common";
import { CL_ION_R, NA_ION_R } from "./Scene4";

export const SCENE5_SECONDS = 17;

// lattice framing shared with Scene 6 (continuous orbit across the cut)
export const LAT_SCALE = 2.1;
export const LAT_SPACING = 1.25;
export const LAT_POS: [number, number, number] = [0, ATOM_Y, 0];
export const LAT_CAM_TALL: Cam = frame(0, ATOM_Y, 48, 0.38); // 9:16 lattice framing (Scenes 5-6)
export const LAT_ION_SCALE = 0.8; // smaller than touching ("expanded view") so the centre ion stays visible
const R_CL = LAT_SPACING * 0.36 * LAT_SCALE * LAT_ION_SCALE;
const R_NA = R_CL * LATTICE.ionRadiusRatio;
export const latticeRotS5 = (t: number): [number, number, number] => [
  k(t, [13.0, 14.5], [0, 0.5]),
  k(t, [13.0, 14.5], [0, -0.6]) + Math.max(0, t - 14.5) * 0.12,
  0,
];

const A_END = -4.4;
const B_END = 4.6;
const W = { attract: 1.32, menarik: 2.6, strong: 4.32, electrostatic: 8.2, bond: 10.46, allDirections: 12.3 };

// Lens-shaped dotted field between the ions; brightness pulses flow from both ions towards the middle.
const FieldLines: React.FC<{ a: number; b: number; t: number; o: number; boost: number }> = ({ a, b, t, o, boost }) => (
  <group>
    {[-1.3, -0.65, 0, 0.65, 1.3].map((h, j) =>
      Array.from({ length: 15 }, (_, i) => {
        const p = (i + 1) / 16;
        const fromEnd = Math.min(p, 1 - p) * 2; // 0 at ions, 1 at the middle
        const wave = 0.5 + 0.5 * Math.cos((fromEnd * 3 - t * 2.2) * Math.PI);
        const grow = Math.min(1, Math.max(0, o * 1.6 - fromEnd * 0.6));
        if (grow <= 0) return null;
        return (
          <mesh key={`${j}-${i}`} position={[a + (b - a) * p, h * (1 - 0.45 * Math.sin(Math.PI * p)), 0]}>
            <sphereGeometry args={[0.045 + 0.02 * wave * boost, 8, 8]} />
            <meshBasicMaterial color={COLOURS.transferred} transparent opacity={grow * (0.45 + 0.55 * wave)} />
          </mesh>
        );
      }),
    )}
  </group>
);

const Sphere: React.FC<{ na: boolean; pos: [number, number, number]; r: number }> = ({ na, pos, r }) => {
  const c = na ? COLOURS.sodium : COLOURS.chlorine;
  if (r <= 0.001) return null;
  return (
    <mesh position={pos}>
      <sphereGeometry args={[r, 48, 48]} />
      <meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={0.22} roughness={0.3} clearcoat={0.8} />
    </mesh>
  );
};

export const Scene5: React.FC<SceneProps> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W: Wd, H, tall } = useT(5);
  const cam: Cam = tall ? camAt(t, [
    [0, twoShot(true)],
    [4.2, twoShot(true)],
    [11.8, frame(-0.1, ATOM_Y, 60, 0.37)],
    [13.2, LAT_CAM_TALL],
    [17, LAT_CAM_TALL],
  ]) : camAt(t, [
    [0, TWO_SHOT],
    [4.2, TWO_SHOT],
    [11.8, { x: 0, y: 0.2, d: 27 }],
    [13.2, { x: 0, y: 0.1, d: 28 }],
    [17, { x: 0, y: 0.1, d: 28 }],
  ]);
  const drift = k(t, [0.6, 3.6], [0, 1]);
  const a = NA_X + (A_END - NA_X) * drift;
  const b = CL_X + (B_END - CL_X) * drift;
  const field = k(t, [W.attract, W.attract + 1.2, 12.0, 12.6], [0, 1, 1, 0]);
  const boost = k(t, [W.electrostatic, W.electrostatic + 0.4, 11.6, 12.0], [0, 1, 1, 0]);
  // morph to spheres + lattice
  const shrink = k(t, [12.2, 12.9], [1, 0]);
  const grow = k(t, [12.25, 12.9], [0, 1]);
  const slide = k(t, [12.4, 13.2], [0, 1]);
  const sp = LAT_SPACING * LAT_SCALE;
  const naSph: [number, number, number] = [a + (LAT_POS[0] - a) * slide, ATOM_Y, 0];
  const clSph: [number, number, number] = [b + (LAT_POS[0] + sp - b) * slide, ATOM_Y, 0];
  const latticeOn = t >= 13.2;
  const rot = latticeRotS5(t);

  const naPx = toPx(cam, Wd, H, a, ATOM_Y);
  const clPx = toPx(cam, Wd, H, b, ATOM_Y);
  const scalePx = (clPx.left - naPx.left) / (b - a);

  return (
    <Background>
      <Stage3D cam={cam}>
        {shrink > 0.001 ? (
          <>
            <group position={[a, ATOM_Y, 0]} scale={shrink}>
              <Atom3D species={SODIUM_ION} markTransferred={false} />
            </group>
            <group position={[b, ATOM_Y, 0]} scale={shrink}>
              {/* gold marker retired after Scene 4: the electron is now just one of chloride's 18 */}
              <Atom3D species={CHLORIDE_ION} markTransferred={t < 0.5} />
            </group>
            <FieldLines a={a + NA_ION_R} b={b - CL_ION_R} t={rt} o={field} boost={boost} />
          </>
        ) : null}
        {!latticeOn ? (
          <>
            <Sphere na pos={naSph} r={R_NA * grow} />
            <Sphere na={false} pos={clSph} r={R_CL * grow} />
          </>
        ) : null}
        {latticeOn ? (
          <group position={LAT_POS} rotation={rot} scale={LAT_SCALE}>
            <Lattice3D
              n={3}
              spacing={LAT_SPACING}
              ionScale={LAT_ION_SCALE}
              outerFade={1}
              dimOthers={0.1}
              highlight={k(t, [13.6, 14.6], [0, 1])}
              appear={(i, j, kk) => {
                const d = Math.abs(i - 1) + Math.abs(j - 1) + Math.abs(kk - 1);
                if ((i === 1 && j === 1 && kk === 1) || (i === 2 && j === 1 && kk === 1)) return 1;
                return popIn(t, 13.2 + d * 0.25, 0.4);
              }}
            />
          </group>
        ) : null}
      </Stage3D>

      {/* 5A */}
      <Label t={t} at={W.attract + 0.1} until={12.1} left={naPx.left} top={naPx.top + NA_ION_R * scalePx + 40}>
        <Title size={0.7} title={<>ion positif <Chem>Na^+</Chem></>} sub="(positive ion)" colour={COLOURS.positive} />
      </Label>
      <Label t={t} at={W.attract + 0.6} until={12.1} left={clPx.left} top={clPx.top + CL_ION_R * scalePx + 40}>
        <Title size={0.7} title={<>ion negatif <Chem>Cl^-</Chem></>} sub="(negative ion)" colour={COLOURS.negative} />
      </Label>
      <Label t={t} at={W.menarik} until={W.strong + 0.4} left={Wd * 0.5} top={H * (tall ? 0.17 : 0.12)}>
        <Title title="Saling menarik!" sub="(Attract each other)" colour={COLOURS.transferred} />
        <div style={{ fontSize: 56, color: COLOURS.transferred, letterSpacing: 30, marginTop: -4 }}>→ ←</div>
      </Label>
      {/* 5B */}
      <Label t={t} at={W.strong} until={12.1} left={Wd * 0.5} top={H * (tall ? 0.16 : 0.12)}>
        <CardBox>
          <div style={{ fontSize: 26, color: COLOURS.muted }}>daya tarikan kuat antara ion bercas berlawanan (strong attraction between oppositely charged ions)</div>
          {t > W.electrostatic ? (
            <>
              <div style={{ fontSize: 46, fontWeight: 700, marginTop: 6 }}>
                <span style={{ color: COLOURS.transferred, display: "inline-block", transform: `scale(${popIn(t, W.electrostatic)})` }}>Tarikan elektrostatik</span>
                <span style={{ display: "inline-block", opacity: t > W.bond ? 1 : 0, transform: `scale(${popIn(t, W.bond)})` }}>&nbsp;= Ikatan ion</span>
              </div>
              <div style={{ fontSize: 24, color: COLOURS.muted }}>
                (Electrostatic attraction{t > W.bond ? " = Ionic bond" : ""})
              </div>
            </>
          ) : null}
        </CardBox>
      </Label>
      {/* 5C */}
      <Label t={t} at={W.allDirections} until={17.6} left={Wd * 0.5} top={H * (tall ? 0.125 : 0.1)}>
        <Title title="Ke semua arah" sub="(In all directions)" colour={COLOURS.transferred} />
      </Label>
      <Label t={t} at={13.4} until={17.6} left={Wd * (tall ? 0.5 : 0.83)} top={H * (tall ? 0.628 : 0.66)}>
        <div style={{ fontSize: 22, color: COLOURS.muted, textAlign: "center" }}>
          ion dipermudahkan sebagai sfera
          {tall ? " " : <br />}
          (ions simplified as spheres)
        </div>
      </Label>
      <Label t={t} at={14.2} until={17.6} left={Wd * (tall ? 0.5 : 0.17)} top={H * (tall ? 0.6 : 0.62)}>
        <div style={{ fontSize: 26, textAlign: "center" }}>
          <span style={{ color: COLOURS.sodium, fontWeight: 700 }}>● Na⁺</span>&nbsp;&nbsp;<span style={{ color: COLOURS.chlorine, fontWeight: 700 }}>● Cl⁻</span>
          {tall ? <span style={{ fontSize: 22, color: COLOURS.muted }}>&nbsp;&nbsp;1 ion → 6 jiran (6 neighbours)</span> : <div style={{ fontSize: 22, color: COLOURS.muted }}>1 ion → 6 jiran (6 neighbours)</div>}
        </div>
      </Label>

      {subs ? <Subtitles cues={sceneCues(5, subCues(tall))} tall={tall} /> : null}
      {audio ? (
        <>
          <Voice scene={5} />
          {music ? <SceneMusic seconds={SCENE5_SECONDS} startAt={104} /> : null}
          <Sfx
            scene={5}
            cues={[
              [1.0, "hum", 0.12],
              [W.menarik, "pop", 0.16],
              [W.electrostatic - 0.4, "hum", 0.14],
              [W.electrostatic, "tick", 0.2],
              [W.bond, "chime", 0.12],
              [12.2, "whoosh", 0.16],
              [13.2, "snap", 0.2],
              [13.7, "sparkle", 0.1],
            ]}
          />
        </>
      ) : null}
    </Background>
  );
};
