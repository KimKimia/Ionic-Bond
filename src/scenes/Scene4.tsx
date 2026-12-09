// Scene 4 - Pembentukan ion (Ion formation), 34 s. Storyboard 4A-4D.
// Science: protons unchanged (11, 17). Na -> Na+ (11 p, 10 e, 2.8, +1) is SMALLER than the Na atom;
// Cl -> Cl- (17 p, 18 e, 2.8.8, -1) is LARGER than the Cl atom. Nucleus size never changes.
// The gold ring stays on the transferred electron until the end of this scene.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Atom3D, ElectronPlacement, WORLD_UNIT } from "../components/Atom3D";
import { ShellDiagram } from "../components/ShellDiagram";
import { Chem } from "../Chem";
import { CHLORIDE_ION, CHLORINE_ATOM, COLOURS, SODIUM_ATOM, SODIUM_ION, electronCount } from "../science/constants";
import { Subtitles, sceneCues } from "../components/Subtitles";
import {
  ATOM_Y, Background, CL_X, Cam, CardBox, Label, NA_X, SceneMusic, SceneProps, Sfx, Stage3D, TWO_SHOT, Title, Voice,
  DigitReveal, camAt, frame, k, popIn, subCues, toPx, twoShot, useT,
} from "./common";
import { CL_ATOM_MUL, isNaValence } from "./Scene3";

export const SCENE4_SECONDS = 34;

export const NA_ATOM_R = SODIUM_ATOM.displayScale * WORLD_UNIT + 0.32; // 3.22
export const CL_ATOM_R = CHLORINE_ATOM.displayScale * WORLD_UNIT + 0.32;
export const NA_ION_R = SODIUM_ION.displayScale * WORLD_UNIT + 0.32; // 2.44
export const CL_ION_R = CHLORIDE_ION.displayScale * WORLD_UNIT + 0.32;
// Na+ drawn first at the size of the remaining inner shells of the atom, then relaxes to the ion size
const NA_INNER_MUL = (2 / 3) * SODIUM_ATOM.displayScale / SODIUM_ION.displayScale; // ~0.91

if (electronCount(SODIUM_ION) !== 10 || electronCount(CHLORIDE_ION) !== 18) throw new Error("Scene 4 electron counts");
if (SODIUM_ION.protons !== SODIUM_ATOM.protons || CHLORIDE_ION.protons !== CHLORINE_ATOM.protons) throw new Error("Scene 4 protons");
if (!(NA_ION_R < NA_ATOM_R && CL_ION_R > CL_ATOM_R)) throw new Error("Scene 4 size rule");

const W = {
  naP: 1.6, naE: 3.4, naIon: 5.9, naCharge: 7.0, naArr: 8.78, naDigits: [9.98, 10.96],
  clP: 13.2, clE: 14.6, clIon: 16.4, clCharge: 17.7, clArr: 19.48, clDigits: [20.62, 21.54, 22.38],
  protons: 23.64, smaller: 25.9, larger: 27.88, octet: 29.88,
};

// Dashed outline = original ATOM size (dashed so it is never mistaken for an extra shell)
export const GhostRing: React.FC<{ r: number; opacity: number }> = ({ r, opacity }) =>
  opacity <= 0.001 ? null : (
    <group>
      {Array.from({ length: 56 }, (_, i) => (
        <mesh key={i}>
          <ringGeometry args={[r - 0.03, r + 0.03, 6, 1, (i / 56) * Math.PI * 2, ((Math.PI * 2) / 56) * 0.55]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.6 * opacity} />
        </mesh>
      ))}
    </group>
  );


const Row: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 40 }) => <div style={{ fontSize: size, fontWeight: 700, whiteSpace: "nowrap" }}>{children}</div>;
const Muted: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontSize: 26, color: COLOURS.muted, fontWeight: 500 }}>{children}</span>;

// 4D stable-octet card (exported so Version B can reuse it; `dim` only changes the backdrop colour behind it)
// research (Version B research cut only): module wording "susunan elektron yang stabil (oktet)" + the Group 18 link.
export const OctetCard: React.FC<{ t: number; Wd: number; H: number; tall: boolean; dim?: string; research?: boolean }> = ({ t, Wd, H, tall, dim = "rgba(7,13,31,0.6)", research = false }) => {
    const ds = research ? 380 : tall ? 360 : 420;
    const o = k(t, [W.octet - 0.1, W.octet + 0.5, 33.2, 33.8], [0, 1, 1, 0]);
    if (o <= 0.001) return null;
    return (
      <AbsoluteFill style={{ opacity: o }}>
        <AbsoluteFill style={{ background: dim }} />
        <div style={{ position: "absolute", left: (Wd - (tall ? 980 : 1300)) / 2, top: H * (tall ? 0.1 : 0.07), width: tall ? 980 : 1300, height: tall ? 1060 : 660, background: "#f7f9ff", borderRadius: 26, border: "2px solid #d5dcf0", color: "#1d2340", transform: `scale(${0.96 + 0.04 * o})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", flexDirection: tall ? "column" : "row", alignItems: "center", gap: tall ? 0 : 40 }}>
            <div style={{ textAlign: "center" }}>
              <ShellDiagram species={SODIUM_ION} size={ds} shellStep={research ? 49 : tall ? 46 : 54} highlightTransferred={false} />
              <div style={{ fontSize: 32, fontWeight: 700 }}><Chem>[Na]^+</Chem> · 2.8</div>
            </div>
            <div style={{ fontSize: tall ? 50 : 60, fontWeight: 700, lineHeight: 1 }}>+</div>
            <div style={{ textAlign: "center" }}>
              <ShellDiagram species={CHLORIDE_ION} size={ds} shellStep={research ? 49 : tall ? 46 : 54} />
              <div style={{ fontSize: 32, fontWeight: 700 }}><Chem>[Cl]^-</Chem> · 2.8.8</div>
            </div>
          </div>
          {research ? (
            <>
              <div style={{ fontSize: 30, fontWeight: 700, marginTop: 8, padding: "0 30px", transform: `scale(${popIn(t, 31.0)})` }}>
                Kedua-dua ion: <span style={{ color: "#c77800" }}>susunan elektron yang stabil</span> (oktet)
              </div>
              <div style={{ fontSize: 21, color: "#5b6385", padding: "0 30px" }}>(Both ions: a stable electron arrangement – 8 electrons in the outermost shell)</div>
              <div style={{ fontSize: 26, fontWeight: 700, marginTop: 12, padding: "6px 22px", background: "#fff3dc", borderRadius: 12, opacity: k(t, [31.6, 32.0], [0, 1]) }}>
                <Chem>Na^+</Chem> 2.8 = seperti neon, Ne · <Chem>Cl^-</Chem> 2.8.8 = seperti argon, Ar <span style={{ color: "#c77800" }}>(gas adi, Kumpulan 18)</span>
              </div>
              <div style={{ fontSize: 20, color: "#5b6385", opacity: k(t, [31.6, 32.0], [0, 1]) }}>(same arrangement as neon and argon: noble gases, Group 18)</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 30, fontWeight: 700, marginTop: 10, padding: "0 30px", transform: `scale(${popIn(t, 31.0)})` }}>
                Kedua-dua ion: susunan elektron <span style={{ color: "#c77800" }}>oktet yang stabil</span>
              </div>
              <div style={{ fontSize: 22, color: "#5b6385", padding: "0 30px" }}>(Both ions: stable octet electron arrangement – 8 electrons in the outermost shell)</div>
            </>
          )}
        </div>
      </AbsoluteFill>
    );
};

export const Scene4: React.FC<SceneProps> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W: Wd, H, tall } = useT(4);
  // label positions: wide = side column, 9:16 = stacked under the particle
  const P = (wideX: number, wideY: number, tallY: number) => ({ left: Wd * (tall ? 0.5 : wideX), top: H * (tall ? tallY : wideY) });
  const TS = twoShot(true);
  const cam: Cam = tall ? camAt(t, [
    [0, TS],
    [0.4, TS],
    [2.2, frame(NA_X, ATOM_Y, 46, 0.235)],
    [11.9, frame(NA_X, ATOM_Y, 46, 0.235)],
    [13.4, frame(CL_X, ATOM_Y, 46, 0.235)],
    [23.2, frame(CL_X, ATOM_Y, 46, 0.235)],
    [24.4, TS],
    [34, TS],
  ]) : camAt(t, [
    [0, TWO_SHOT],
    [0.4, TWO_SHOT],
    [2.2, { x: NA_X + 3.8, y: ATOM_Y - 0.8, d: 19 }],
    [11.9, { x: NA_X + 3.8, y: ATOM_Y - 0.8, d: 19 }],
    [13.4, { x: CL_X - 3.8, y: ATOM_Y - 0.8, d: 19 }],
    [23.2, { x: CL_X - 3.8, y: ATOM_Y - 0.8, d: 19 }],
    [24.4, TWO_SHOT],
    [34, TWO_SHOT],
  ]);

  // sodium: outer shell disappears (electron already gone), then the ion relaxes to its smaller size
  const naIon = t >= W.naIon;
  const naMorph = k(t, [W.naIon, W.naIon + 1.4], [0, 1]);
  const naOuter = k(t, [W.naE + 0.2, W.naE + 1.6], [1, 0]);
  const naBoundary = NA_ATOM_R + (NA_ION_R - NA_ATOM_R) * naMorph;
  const naDigitGlow = W.naDigits.map((d) => k(t, [d, d + 0.15, d + 0.8, d + 1.2], [0, 1, 1, 0]));
  // chlorine: grows from atom size to ion size (same 18 electrons, gold ring kept)
  const clMorph = k(t, [W.clIon, W.clIon + 1.5], [0, 1]);
  const clMul = CL_ATOM_MUL + (1 - CL_ATOM_MUL) * clMorph;
  const clBoundary = CL_ATOM_R + (CL_ION_R - CL_ATOM_R) * clMorph;
  const clDigitGlow = W.clDigits.map((d) => k(t, [d, d + 0.15, d + 0.8, d + 1.2], [0, 1, 1, 0]));
  const goldGlow = k(t, [W.clE, W.clE + 0.3, W.clE + 1.6, W.clE + 2.0], [0, 1, 1, 0]);
  // two-shot comparison
  const protonGlow = k(t, [W.protons, W.protons + 0.3, 25.2, 25.6], [0, 1, 1, 0]);
  const ghostNa = k(t, [W.smaller - 0.1, W.smaller + 0.4, 30.0, 30.6], [0, 1, 1, 0]);
  const ghostCl = k(t, [W.larger - 0.1, W.larger + 0.4, 30.0, 30.6], [0, 1, 1, 0]);
  const naSqueeze = 1 - 0.04 * k(t, [W.smaller, W.smaller + 0.3, W.smaller + 0.9], [0, 1, 0]);
  const clSwell = 1 + 0.04 * k(t, [W.larger, W.larger + 0.3, W.larger + 0.9], [0, 1, 0]);

  const naPx = toPx(cam, Wd, H, NA_X, ATOM_Y);
  const clPx = toPx(cam, Wd, H, CL_X, ATOM_Y);

  return (
    <Background>
      <Stage3D cam={cam}>
        <group position={[NA_X, ATOM_Y, 0]} scale={naSqueeze}>
          <GhostRing r={NA_ATOM_R} opacity={ghostNa} />
          {naIon ? (
            <Atom3D
              species={SODIUM_ION}
              sizeMul={NA_INNER_MUL + (1 - NA_INNER_MUL) * naMorph}
              boundaryR={naBoundary}
              badgeOpacity={k(t, [W.naCharge - 0.4, W.naCharge], [0, 1])}
              shellGlow={[naDigitGlow[0], naDigitGlow[1]]}
              nucleusGlow={protonGlow}
            />
          ) : (
            <Atom3D species={SODIUM_ATOM} hideElectron={isNaValence} shellOpacity={[1, 1, naOuter]} nucleusGlow={k(t, [W.naP, W.naP + 0.25, W.naP + 1.1], [0, 1, 0])} />
          )}
        </group>
        <group position={[CL_X, ATOM_Y, 0]} scale={clSwell}>
          <GhostRing r={CL_ATOM_R} opacity={ghostCl} />
          <Atom3D
            species={CHLORIDE_ION}
            sizeMul={clMul}
            boundaryR={clBoundary}
            badgeOpacity={k(t, [W.clCharge - 0.4, W.clCharge], [0, 1])}
            shellGlow={clDigitGlow}
            electronGlow={(p: ElectronPlacement) => (p.origin === "Na" ? goldGlow : 0)}
            nucleusGlow={Math.max(protonGlow, k(t, [W.clP, W.clP + 0.25, W.clP + 1.1], [0, 1, 0]))}
          />
        </group>
      </Stage3D>

      {/* focus: darken the other particle behind the label panel */}
      <AbsoluteFill style={{ opacity: tall ? 0 : k(t, [0.6, 2.0, 11.4, 12.4], [0, 1, 1, 0]), background: "linear-gradient(90deg, transparent 46%, rgba(7,13,31,0.88) 58%)" }} />
      <AbsoluteFill style={{ opacity: tall ? 0 : k(t, [12.0, 13.4, 22.8, 23.8], [0, 1, 1, 0]), background: "linear-gradient(270deg, transparent 46%, rgba(7,13,31,0.88) 58%)" }} />
      {/* ---------- 4A: sodium ion (labels to the right) ---------- */}
      <Label t={t} at={1.0} until={12.0} {...P(0.73, 0.13, 0.415)}>
        {naIon ? (
          <Title title={<>Ion natrium, <Chem>Na^+</Chem></>} sub="(Sodium ion) – kation (cation)" colour={COLOURS.positive} />
        ) : (
          <Title title={<>Natrium, <Chem>Na</Chem></>} sub="(Sodium)" />
        )}
      </Label>
      <Label t={t} at={W.naP} until={12.0} {...P(0.73, 0.27, 0.465)}>
        <Row size={tall ? 36 : 40}><span style={{ color: COLOURS.sodium }}>11</span> proton <Muted>(tidak berubah)</Muted></Row>
      </Label>
      <Label t={t} at={W.naE} until={12.0} {...P(0.73, 0.35, 0.5)}>
        <Row size={tall ? 36 : 40}><span style={{ color: COLOURS.electron }}>10</span> elektron <Muted>(11 − 1)</Muted></Row>
      </Label>
      <Label t={t} at={W.naCharge} until={12.0} {...P(0.73, 0.43, 0.535)}>
        <Row size={tall ? 36 : 40}>cas <span style={{ color: COLOURS.positive }}>+1</span> <Muted>(11 − 10 = +1)</Muted></Row>
      </Label>
      <Label t={t} at={W.naArr} until={12.0} {...P(0.73, 0.52, 0.57)}>
        <Row size={30}><Muted>susunan elektron</Muted> <DigitReveal t={t} digits={["2", "8"]} times={W.naDigits} size={44} /></Row>
      </Label>
      <Label t={t} at={8.0} until={12.0} {...P(0.73, 0.65, 0.62)}>
        <CardBox>
          <div style={{ fontSize: 22, color: COLOURS.muted }}>Persamaan setengah (half-equation)</div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>
            <Chem>Na</Chem> → <Chem>Na^+</Chem> + <Chem>e^-</Chem>
          </div>
        </CardBox>
      </Label>

      {/* ---------- 4B: chloride ion (labels to the left) ---------- */}
      <Label t={t} at={12.5} until={23.3} {...P(0.27, 0.13, 0.415)}>
        {t >= W.clIon ? (
          <Title title={<>Ion klorida, <Chem>Cl^-</Chem></>} sub="(Chloride ion) – anion" colour={COLOURS.negative} />
        ) : (
          <Title title={<>Klorin, <Chem>Cl</Chem></>} sub="(Chlorine)" />
        )}
      </Label>
      <Label t={t} at={W.clP} until={23.3} {...P(0.27, 0.27, 0.465)}>
        <Row size={tall ? 36 : 40}><span style={{ color: COLOURS.chlorine }}>17</span> proton <Muted>(tidak berubah)</Muted></Row>
      </Label>
      <Label t={t} at={W.clE} until={23.3} {...P(0.27, 0.35, 0.5)}>
        <Row size={tall ? 36 : 40}><span style={{ color: COLOURS.electron }}>18</span> elektron <Muted>(17 + 1)</Muted></Row>
      </Label>
      <Label t={t} at={W.clCharge} until={23.3} {...P(0.27, 0.43, 0.535)}>
        <Row size={tall ? 36 : 40}>cas <span style={{ color: COLOURS.negative }}>−1</span> <Muted>(17 − 18 = −1)</Muted></Row>
      </Label>
      <Label t={t} at={W.clArr} until={23.3} {...P(0.27, 0.52, 0.57)}>
        <Row size={30}><Muted>susunan elektron</Muted> <DigitReveal t={t} digits={["2", "8", "8"]} times={W.clDigits} size={44} /></Row>
      </Label>
      <Label t={t} at={18.6} until={23.3} {...P(0.27, 0.65, 0.62)}>
        <CardBox>
          <div style={{ fontSize: 22, color: COLOURS.muted }}>Persamaan setengah (half-equation)</div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>
            <Chem>Cl</Chem> + <Chem>e^-</Chem> → <Chem>Cl^-</Chem>
          </div>
        </CardBox>
      </Label>

      {/* ---------- 4C: comparison ---------- */}
      <Label t={t} at={24.0} until={29.9} left={naPx.left} top={H * (tall ? 0.18 : 0.1)}>
        <Title size={0.85} title={<Chem>Na^+</Chem>} colour={COLOURS.positive} stats="11 p⁺ · 10 e⁻" />
        <div style={{ opacity: k(t, [W.smaller, W.smaller + 0.3], [0, 1]), transform: `scale(${t > W.smaller ? popIn(t, W.smaller) : 0})` }}>
          <Row size={32}><span style={{ color: COLOURS.positive }}>mengecil</span> <Muted>(smaller)</Muted></Row>
        </div>
      </Label>
      <Label t={t} at={24.0} until={29.9} left={clPx.left} top={H * (tall ? 0.18 : 0.1)}>
        <Title size={0.85} title={<Chem>Cl^-</Chem>} colour={COLOURS.negative} stats="17 p⁺ · 18 e⁻" />
        <div style={{ opacity: k(t, [W.larger, W.larger + 0.3], [0, 1]), transform: `scale(${t > W.larger ? popIn(t, W.larger) : 0})` }}>
          <Row size={32}><span style={{ color: COLOURS.negative }}>membesar</span> <Muted>(larger)</Muted></Row>
        </div>
      </Label>
      <Label t={t} at={W.protons} until={29.9} left={Wd * 0.5} top={H * (tall ? 0.565 : 0.73)}>
        <div style={{ fontSize: 32, fontWeight: 700, background: "rgba(7,13,31,0.7)", padding: "6px 18px", borderRadius: 12, display: "inline-block" }}>
          Bilangan proton tidak berubah <Muted>(number of protons unchanged: 11 and 17)</Muted>
        </div>
      </Label>
      <Label t={t} at={W.smaller + 0.3} until={29.9} left={Wd * 0.5} top={H * (tall ? 0.625 : 0.05)}>
        <div style={{ fontSize: 22, color: COLOURS.muted, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ display: "inline-block", width: 46, borderTop: "3px dashed #fff" }} /> = saiz atom asal (original atom size)
        </div>
      </Label>

      {/* ---------- 4D: stable octet (2D, dot-and-cross) ---------- */}
      <OctetCard t={t} Wd={Wd} H={H} tall={tall} />

      {subs ? <Subtitles cues={sceneCues(4, subCues(tall))} tall={tall} /> : null}
      {audio ? (
        <>
          <Voice scene={4} />
          {music ? <SceneMusic seconds={SCENE4_SECONDS} startAt={70} /> : null}
          <Sfx
            scene={4}
            cues={[
              [0.5, "whoosh", 0.12],
              [W.naP, "tick", 0.16],
              [W.naE, "tick", 0.16],
              [W.naIon, "rise", 0.12],
              [W.naCharge, "pop", 0.18],
              ...W.naDigits.map((d): [number, string, number] => [d, "tick", 0.2]),
              [12.0, "whoosh", 0.14],
              [W.clP, "tick", 0.16],
              [W.clE, "sparkle", 0.1],
              [W.clIon, "rise", 0.12],
              [W.clCharge, "pop", 0.18],
              ...W.clDigits.map((d): [number, string, number] => [d, "tick", 0.2]),
              [23.3, "whoosh", 0.14],
              [W.protons, "chime", 0.08],
              [W.smaller, "tick", 0.2],
              [W.larger, "tick", 0.2],
              [W.octet, "chime", 0.12],
            ]}
          />
        </>
      ) : null}
    </Background>
  );
};
