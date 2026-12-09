// Version B · Scene 4 – Pembentukan ion (Ion formation), 34 s. Tabletop look.
// Same narration, subtitles, beat times, music and SFX as Version A Scene 4.
// Science (as Version A): protons unchanged (11, 17). Na -> Na+ (11 p, 10 e, 2.8, +1) is SMALLER than the Na atom;
// Cl -> Cl- (17 p, 18 e, 2.8.8, -1) is LARGER than the Cl atom. Nucleus size never changes.
// The gold marker stays on the transferred electron until the end of this scene.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ElectronPlacement, WORLD_UNIT } from "../components/Atom3D";
import { Chem } from "../Chem";
import { CHLORIDE_ION, CHLORINE_ATOM, COLOURS, SODIUM_ATOM, SODIUM_ION, electronCount } from "../science/constants";
import { fontFamily } from "../fonts";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { DigitReveal, SceneMusic, Sfx, Voice, k, popIn, useT } from "../scenes/common";
import { CL_ATOM_MUL, isNaValence } from "../scenes/Scene3";
import { OctetCard } from "../scenes/Scene4";
import { useCut } from "./research";
import { B, ModelAtom, TableStage, TCam, lerpCam, project } from "./Tabletop";

export const SCENE4B_SECONDS = 34;

type V3 = [number, number, number];
export const NA_B: V3 = [-4.4, 0, 0];
export const CL_B: V3 = [4.4, 0, 0];
export const HGT_B = 3.9;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// outer-ring radii (the model's size): atom vs ion
const NA_ATOM_RING = SODIUM_ATOM.displayScale * WORLD_UNIT;
const NA_ION_RING = SODIUM_ION.displayScale * WORLD_UNIT;
const CL_ATOM_RING = CHLORINE_ATOM.displayScale * WORLD_UNIT;
const CL_ION_RING = CHLORIDE_ION.displayScale * WORLD_UNIT;
// Na+ drawn first at the size of the atom's remaining inner shells, then relaxes to the ion size
const NA_INNER_MUL = ((2 / 3) * SODIUM_ATOM.displayScale) / SODIUM_ION.displayScale;

if (electronCount(SODIUM_ION) !== 10 || electronCount(CHLORIDE_ION) !== 18) throw new Error("Scene 4B electron counts");
if (SODIUM_ION.protons !== SODIUM_ATOM.protons || CHLORIDE_ION.protons !== CHLORINE_ATOM.protons) throw new Error("Scene 4B protons");
if (!(NA_ION_RING < NA_ATOM_RING && CL_ION_RING > CL_ATOM_RING)) throw new Error("Scene 4B size rule");

const Wd = {
  naP: 1.6, naE: 3.4, naIon: 5.9, naCharge: 7.0, naArr: 8.78, naDigits: [9.98, 10.96],
  clP: 13.2, clE: 14.6, clIon: 16.4, clCharge: 17.7, clArr: 19.48, clDigits: [20.62, 21.54, 22.38],
  protons: 23.64, smaller: 25.9, larger: 27.88, octet: 29.88,
};

// dashed ring of thin metal segments = original ATOM size (dashed so it is never mistaken for a shell)
export const DashedRing: React.FC<{ r: number; opacity: number }> = ({ r, opacity }) =>
  opacity <= 0.001 ? null : (
    <group>
      {Array.from({ length: 48 }, (_, i) => (
        <mesh key={i} rotation={[0, 0, (i / 48) * Math.PI * 2]}>
          <torusGeometry args={[r, 0.022, 8, 6, ((Math.PI * 2) / 48) * 0.55]} />
          <meshBasicMaterial color="#fff6e6" transparent opacity={0.75 * opacity} />
        </mesh>
      ))}
    </group>
  );

const C = (x: number, y: number, z: number, tx: number, ty: number, fov = 32): TCam => ({ pos: [x, y, z], target: [tx, ty, 0], fov });
const TWO = C(0, 4.6, 16.5, 0, 3.9);
const KEYS: [number, TCam][] = [
  [0, TWO],
  [0.4, TWO],
  [2.2, C(-1.4, 4.9, 14.0, -1.4, 3.8)], // sodium on the left, text on the right
  [11.9, C(-1.6, 4.9, 13.6, -1.6, 3.8)],
  [13.4, C(1.4, 4.9, 14.0, 1.4, 3.8)], // chlorine on the right, text on the left
  [23.2, C(1.6, 4.9, 13.6, 1.6, 3.8)],
  [24.4, C(0, 5.3, 18.0, 0, 3.9)],
  [34, C(0, 5.3, 17.6, 0, 3.9)],
];
const camAt = (t: number): TCam => {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [t0, a] = KEYS[i];
  const [t1, b] = KEYS[i + 1];
  return lerpCam(a, b, k(t, [t0, t1], [0, 1]));
};

const Row: React.FC<{ children: React.ReactNode; size?: number; o: number; top: number; left: number }> = ({ children, size = 40, o, top, left }) => (
  <div style={{ position: "absolute", left, top, opacity: o, fontSize: size, fontWeight: 700, whiteSpace: "nowrap", textShadow: "0 2px 10px #000" }}>{children}</div>
);
const Muted: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontSize: 26, color: B.muted, fontWeight: 500 }}>{children}</span>;
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", padding: "12px 26px", borderLeft: `3px solid ${B.gold}`, background: "rgba(20,12,6,0.66)", ...style }}>{children}</div>
);

export const Scene4B: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = ({ music = true, subs = true, audio = true }) => {
  const { t, W, H } = useT(4);
  const { research, v1 } = useCut();
  const ans = v1 ? 0 : 1; // Viewing 1: counts, charges, arrangements and half-equations are not written
  const cam = camAt(t);
  const P = (p: V3) => project(cam, W, H, p);
  const lab = (at: number, until: number) => k(t, [at, at + 0.35, until - 0.3, until], [0, 1, 1, 0]);

  // sodium: emptied outer shell disappears, then the ion relaxes to its smaller size
  const naIon = t >= Wd.naIon;
  const naMorph = k(t, [Wd.naIon, Wd.naIon + 1.4], [0, 1]);
  const naOuter = k(t, [Wd.naE + 0.2, Wd.naE + 1.6], [0.55, 0]);
  const naDigitGlow = Wd.naDigits.map((d) => k(t, [d, d + 0.15, d + 0.8, d + 1.2], [0, 1, 1, 0]));
  // chlorine: grows from atom size to ion size (same 18 electrons, gold marker kept)
  const clMorph = k(t, [Wd.clIon, Wd.clIon + 1.5], [0, 1]);
  const clMul = CL_ATOM_MUL + (1 - CL_ATOM_MUL) * clMorph;
  const clDigitGlow = Wd.clDigits.map((d) => k(t, [d, d + 0.15, d + 0.8, d + 1.2], [0, 1, 1, 0]));
  const goldGlow = k(t, [Wd.clE, Wd.clE + 0.3, Wd.clE + 1.6, Wd.clE + 2.0], [0, 1, 1, 0]);
  const protonGlow = k(t, [Wd.protons, Wd.protons + 0.3, 25.2, 25.6], [0, 1, 1, 0]);
  const ghostNa = k(t, [Wd.smaller - 0.1, Wd.smaller + 0.4, 30.0, 30.6], [0, 1, 1, 0]);
  const ghostCl = k(t, [Wd.larger - 0.1, Wd.larger + 0.4, 30.0, 30.6], [0, 1, 1, 0]);

  const naTop = P(add(NA_B, [0, HGT_B + 3.15, 0]));
  const clTop = P(add(CL_B, [0, HGT_B + 3.15, 0]));
  const colR = W * 0.6; // text column (sodium close-up)
  const colL = W * 0.05; // text column (chlorine close-up)
  const naO = (at: number) => lab(at, 12.0);
  const clO = (at: number) => lab(at, 23.3);

  return (
    <AbsoluteFill style={{ background: B.bg, fontFamily, color: B.label }}>
      <TableStage c={cam} W={W} H={H} fx={cam.target[0]}>
        {naIon ? (
          <ModelAtom
            species={SODIUM_ION}
            position={NA_B}
            height={HGT_B}
            sizeMul={NA_INNER_MUL + (1 - NA_INNER_MUL) * naMorph}
            badge={k(t, [Wd.naCharge - 0.4, Wd.naCharge], [0, 1])}
            shellGlow={[naDigitGlow[0], naDigitGlow[1]]}
            nucleusGlow={protonGlow}
          />
        ) : (
          <ModelAtom species={SODIUM_ATOM} position={NA_B} height={HGT_B} hideElectron={isNaValence} shellOpacity={[1, 1, naOuter]} nucleusGlow={k(t, [Wd.naP, Wd.naP + 0.25, Wd.naP + 1.1], [0, 1, 0])} />
        )}
        <ModelAtom
          species={CHLORIDE_ION}
          position={CL_B}
          height={HGT_B}
          sizeMul={clMul}
          badge={k(t, [Wd.clCharge - 0.4, Wd.clCharge], [0, 1])}
          shellGlow={clDigitGlow}
          electronGlow={(p: ElectronPlacement) => (p.origin === "Na" ? goldGlow : 0)}
          nucleusGlow={Math.max(protonGlow, k(t, [Wd.clP, Wd.clP + 0.25, Wd.clP + 1.1], [0, 1, 0]))}
        />
        <group position={add(NA_B, [0, HGT_B, 0.02])}>
          <DashedRing r={NA_ATOM_RING} opacity={ghostNa} />
        </group>
        <group position={add(CL_B, [0, HGT_B, 0.02])}>
          <DashedRing r={CL_ATOM_RING} opacity={ghostCl} />
        </group>
      </TableStage>

      {/* focus: darken the other model behind the text column (kept in Viewing 1: a visual cue, not an answer) */}
      <AbsoluteFill style={{ opacity: k(t, [0.6, 2.0, 11.4, 12.4], [0, 1, 1, 0]), background: "linear-gradient(90deg, transparent 44%, rgba(11,8,6,0.88) 57%)" }} />
      <AbsoluteFill style={{ opacity: k(t, [12.0, 13.4, 22.8, 23.8], [0, 1, 1, 0]), background: "linear-gradient(270deg, transparent 44%, rgba(11,8,6,0.88) 57%)" }} />

      {/* ---------- 4A: sodium ion ---------- */}
      <div style={{ position: "absolute", left: colR, top: H * 0.1, opacity: naO(1.0) }}>
        {naIon ? (
          <>
            <div style={{ fontSize: 54, fontWeight: 700, color: COLOURS.positive }}>
              Ion natrium, <Chem>Na^+</Chem>
            </div>
            <div style={{ fontSize: 28, color: B.muted }}>{research ? "ion positif (kation) · sodium ion, a positive ion" : "(Sodium ion) – kation (cation)"}</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 54, fontWeight: 700 }}>
              Natrium, <Chem>Na</Chem>
            </div>
            <div style={{ fontSize: 28, color: B.muted }}>(Sodium)</div>
          </>
        )}
      </div>
      <Row left={colR} top={H * 0.26} o={ans * naO(Wd.naP)}>
        <span style={{ color: B.sodium }}>11</span> proton <Muted>(tidak berubah)</Muted>
      </Row>
      <Row left={colR} top={H * 0.34} o={ans * naO(Wd.naE)}>
        <span style={{ color: B.electron }}>10</span> elektron <Muted>(11 − 1)</Muted>
      </Row>
      <Row left={colR} top={H * 0.42} o={ans * naO(Wd.naCharge)}>
        cas <span style={{ color: COLOURS.positive }}>+1</span> <Muted>(11 − 10 = +1)</Muted>
      </Row>
      <Row left={colR} top={H * 0.5} o={ans * naO(Wd.naArr)} size={30}>
        <Muted>susunan elektron</Muted> <DigitReveal t={t} digits={["2", "8"]} times={Wd.naDigits} size={44} />
      </Row>
      <Card style={{ left: colR, top: H * 0.6, opacity: ans * naO(8.0) }}>
        <div style={{ fontSize: 22, color: B.muted }}>Persamaan setengah (half-equation)</div>
        <div style={{ fontSize: 44, fontWeight: 700 }}>
          <Chem>Na</Chem> → <Chem>Na^+</Chem> + <Chem>e^-</Chem>
        </div>
      </Card>

      {/* ---------- 4B: chloride ion ---------- */}
      <div style={{ position: "absolute", left: colL, top: H * 0.1, opacity: clO(12.5) }}>
        {t >= Wd.clIon ? (
          <>
            <div style={{ fontSize: 54, fontWeight: 700, color: COLOURS.negative }}>
              Ion klorida, <Chem>Cl^-</Chem>
            </div>
            <div style={{ fontSize: 28, color: B.muted }}>{research ? "ion negatif (anion) · chloride ion, a negative ion" : "(Chloride ion) – anion"}</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 54, fontWeight: 700 }}>
              Klorin, <Chem>Cl</Chem>
            </div>
            <div style={{ fontSize: 28, color: B.muted }}>(Chlorine)</div>
          </>
        )}
      </div>
      <Row left={colL} top={H * 0.26} o={ans * clO(Wd.clP)}>
        <span style={{ color: B.chlorine }}>17</span> proton <Muted>(tidak berubah)</Muted>
      </Row>
      <Row left={colL} top={H * 0.34} o={ans * clO(Wd.clE)}>
        <span style={{ color: B.electron }}>18</span> elektron <Muted>(17 + 1)</Muted>
      </Row>
      <Row left={colL} top={H * 0.42} o={ans * clO(Wd.clCharge)}>
        cas <span style={{ color: COLOURS.negative }}>−1</span> <Muted>(17 − 18 = −1)</Muted>
      </Row>
      <Row left={colL} top={H * 0.5} o={ans * clO(Wd.clArr)} size={30}>
        <Muted>susunan elektron</Muted> <DigitReveal t={t} digits={["2", "8", "8"]} times={Wd.clDigits} size={44} />
      </Row>
      <Card style={{ left: colL, top: H * 0.6, opacity: ans * clO(18.6) }}>
        <div style={{ fontSize: 22, color: B.muted }}>Persamaan setengah (half-equation)</div>
        <div style={{ fontSize: 44, fontWeight: 700 }}>
          <Chem>Cl</Chem> + <Chem>e^-</Chem> → <Chem>Cl^-</Chem>
        </div>
      </Card>

      {/* ---------- 4C: comparison ---------- */}
      {[
        { at: naTop, name: <Chem>Na^+</Chem>, col: COLOURS.positive, stats: "11 p⁺ · 10 e⁻", word: "mengecil", en: "(smaller)", w: Wd.smaller },
        { at: clTop, name: <Chem>Cl^-</Chem>, col: COLOURS.negative, stats: "17 p⁺ · 18 e⁻", word: "membesar", en: "(larger)", w: Wd.larger },
      ].map((c, i) => (
        <div key={i} style={{ position: "absolute", left: c.at.left - 250, width: 500, bottom: Math.min(H - c.at.top, H - 150), textAlign: "center", opacity: lab(24.0, 29.9) }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: c.col, textShadow: "0 2px 12px #000" }}>{c.name}</div>
          <div style={{ fontSize: 26, opacity: ans }}>{c.stats}</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: c.col, opacity: t > c.w ? 1 : 0, transform: `scale(${t > c.w ? popIn(t, c.w) : 0})` }}>
            {c.word} <Muted>{c.en}</Muted>
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.74, textAlign: "center", opacity: ans * lab(Wd.protons, 29.9) }}>
        <span style={{ fontSize: 30, fontWeight: 700, background: "rgba(20,12,6,0.72)", padding: "6px 18px" }}>
          Bilangan proton tidak berubah <Muted>(number of protons unchanged: 11 and 17)</Muted>
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.035, display: "flex", justifyContent: "center", opacity: lab(Wd.smaller + 0.3, 29.9) }}>
        <div style={{ fontSize: 22, color: B.muted, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ display: "inline-block", width: 46, borderTop: "3px dashed #fff6e6" }} /> = saiz atom asal (original atom size)
        </div>
      </div>

      {/* ---------- 4D: stable octet (same card as Version A, on a warm backdrop) ---------- */}
      {v1 ? null : <OctetCard t={t} Wd={W} H={H} tall={false} dim="rgba(11,8,6,0.62)" research={research} />}

      {subs ? <Subtitles cues={sceneCues(4, 52)} /> : null}
      {audio ? (
        <>
          <Voice scene={4} />
          {music ? <SceneMusic seconds={SCENE4B_SECONDS} startAt={70} /> : null}
          <Sfx
            scene={4}
            cues={[
              [0.5, "whoosh", 0.12],
              [Wd.naP, "tick", 0.16],
              [Wd.naE, "tick", 0.16],
              [Wd.naIon, "rise", 0.12],
              [Wd.naCharge, "pop", 0.18],
              ...Wd.naDigits.map((d): [number, string, number] => [d, "tick", 0.2]),
              [12.0, "whoosh", 0.14],
              [Wd.clP, "tick", 0.16],
              [Wd.clE, "sparkle", 0.1],
              [Wd.clIon, "rise", 0.12],
              [Wd.clCharge, "pop", 0.18],
              ...Wd.clDigits.map((d): [number, string, number] => [d, "tick", 0.2]),
              [23.3, "whoosh", 0.14],
              [Wd.protons, "chime", 0.08],
              [Wd.smaller, "tick", 0.2],
              [Wd.larger, "tick", 0.2],
              [Wd.octet, "chime", 0.12],
            ]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
