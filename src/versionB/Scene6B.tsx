// Version B · Scene 6 – Kekisi ion (Ionic lattice), 25 s. Tabletop look.
// Same narration, subtitles, beat times, music and SFX as Version A Scene 6.
// Science (as Version A): a pinch of salt contains more than a billion trillion (10^21) ions in a repeating 3D
// rock-salt arrangement; every ion has 6 nearest neighbours of opposite charge; Na+ : Cl- = 1 : 1, so the formula
// is NaCl (a ratio in a giant lattice, not a molecule). No sticks between ions.
import React from "react";
import { AbsoluteFill } from "remotion";
import { centralCoordination } from "../components/Lattice3D";
import { Chem } from "../Chem";
import { COLOURS, LATTICE } from "../science/constants";
import { fontFamily } from "../fonts";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { SceneMusic, Sfx, Voice, k, popIn, useT } from "../scenes/common";
import { LAT_CAM_B, latRotS5B } from "./Scene5B";
import { LAT_CENTRE, LAT_R_NA, LatticeB, SixLines, cheb, isPair, manh } from "./LatticeB";
import { B, TableStage, TCam } from "./Tabletop";
import { RESEARCH_LINES, useCut } from "./research";
import { LayerView } from "./ResearchUI";

export const SCENE6B_SECONDS = 25;

if (centralCoordination(5) !== LATTICE.coordinationNumber || centralCoordination(7) !== 6) throw new Error("Scene 6B: 6 neighbours");

const Wd = { pair: 1.1, bukan: 3.3, million: 6.3, threeD: 8.3, six: 11.4, kisi: 15.0, ratio: 17.6, formula: 20.6 };
const ROT0 = latRotS5B(17); // where Scene 5 left the lattice
// research Viewing 2: Henti 3 freezes here, after line 6.2 and before "Setiap ion dikelilingi enam ion..." (6.3)
export const HENTI3_DESIGN_T = 11.15; // = 11.65 s real: in the pause before line 6.3

// camera: same direction as the end of Scene 5, distance changes with the size of the lattice
const DIR = [LAT_CAM_B.pos[0] - LAT_CAM_B.target[0], LAT_CAM_B.pos[1] - LAT_CAM_B.target[1], LAT_CAM_B.pos[2] - LAT_CAM_B.target[2]];
const D0 = Math.hypot(DIR[0], DIR[1], DIR[2]);
const camAt = (t: number): TCam => {
  const d = k(t, [0, 0.6, 2.0, 5.3, 9.5, 16.8, 19.5], [D0, D0, D0 * 0.9, D0 * 0.9, D0 * 1.35, D0 * 1.35, D0 * 1.75]);
  const ty = k(t, [5.3, 9.5, 16.8, 19.5], [LAT_CAM_B.target[1], 3.5, 3.5, 3.4]);
  const f = d / D0;
  return { pos: [DIR[0] * f, ty + DIR[1] * f, DIR[2] * f], target: [0, ty, 0], fov: 32 };
};

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", padding: "12px 28px", borderLeft: `3px solid ${B.gold}`, background: "rgba(20,12,6,0.66)", ...style }}>{children}</div>
);
const Top: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center", textAlign: "center", opacity: o }}>{children}</div>
);

export const Scene6B: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W, H } = useT(6);
  const cam = camAt(t);
  const lab = (at: number, until: number) => k(t, [at, at + 0.35, until - 0.3, until], [0, 1, 1, 0]);
  const rotY = ROT0 + rt * 0.12;
  const { research, v1 } = useCut();

  const phase = t < 5.3 ? 3 : t < 16.9 ? 5 : 7;
  const appear = (i: number, j: number, kk: number) => {
    const c = cheb(i, j, kk);
    if (phase === 3) {
      if (c > 1) return 0;
      if (isPair(i, j, kk)) return 1;
      return k(t, [0.6, 1.6], [1, 0]); // the other ions shrink away: one pair left
    }
    if (phase === 5) {
      if (c > 2) return 0;
      if (isPair(i, j, kk)) return 1;
      return popIn(t, 5.4 + manh(i, j, kk) * 0.42, 0.45); // builds outwards from the pair
    }
    if (c <= 2) return 1;
    return popIn(t, 17.0 + (manh(i, j, kk) - 3) * 0.12, 0.45);
  };
  // outermost layer faint: the lattice carries on far beyond what we show
  const opacityOf = (i: number, j: number, kk: number) => (phase === 7 && cheb(i, j, kk) === 3 ? 0.16 : 1);
  // research: the centre ion and its 6 neighbours light up BEFORE Henti 3, so students can count them; the number
  // 6 is only written afterwards (6C)
  const highlight =
    phase === 3 ? k(t, [0.3, 1.0], [1, 0]) : research ? k(t, [HENTI3_DESIGN_T - 0.9, HENTI3_DESIGN_T - 0.2, 16.3, 16.85], [0, 1, 1, 0]) : k(t, [Wd.six, Wd.six + 1.0, 16.3, 16.85], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ background: B.bg, fontFamily, color: B.label }}>
      <TableStage c={cam} W={W} H={H} fx={0}>
        <LatticeB rotY={rotY} appear={appear} highlight={highlight} opacityOf={opacityOf} rodTop={LAT_CENTRE[1] - LAT_R_NA} />
        <SixLines rotY={rotY} o={highlight} />
      </TableStage>

      {/* 6A */}
      <Top o={lab(Wd.pair, 5.4)}>
        <div>
          <div style={{ fontSize: 50, fontWeight: 700, textShadow: "0 2px 12px #000" }}>
            Satu pasangan ion sahaja?
            {t > Wd.bukan ? <span style={{ color: B.gold, display: "inline-block", transform: `scale(${popIn(t, Wd.bukan)})` }}>&nbsp;Bukan!</span> : null}
          </div>
          <div style={{ fontSize: 26, color: B.muted }}>(Just one pair of ions? No!)</div>
        </div>
      </Top>
      {/* 6B */}
      <Top o={lab(Wd.million, 11.2)}>
        <div>
          <div style={{ fontSize: 50, fontWeight: 700, textShadow: "0 2px 12px #000" }}>Lebih seribu juta trilion ion</div>
          <div style={{ fontSize: 26, color: B.muted, textShadow: "0 0 8px #000" }}>(More than a billion trillion ions in a pinch of salt)</div>
          <div style={{ fontSize: 30, fontWeight: 700, color: B.electron, marginTop: 4, opacity: k(t, [Wd.threeD, Wd.threeD + 0.4], [0, 1]) }}>
            tersusun berulang-ulang dalam 3D <span style={{ fontSize: 22, color: B.muted, fontWeight: 500 }}>(repeating in 3D)</span>
          </div>
        </div>
      </Top>
      {/* 6C */}
      <Top o={lab(Wd.six, 16.7)}>
        <Card style={{ position: "relative", textAlign: "center" }}>
          {v1 ? null : (
            <>
              <div style={{ fontSize: 34, fontWeight: 700 }}>
                Setiap ion: <span style={{ color: B.gold }}>6</span> jiran bercas berlawanan
              </div>
              <div style={{ fontSize: 22, color: B.muted }}>(Each ion: 6 oppositely charged neighbours)</div>
            </>
          )}
          {t > Wd.kisi ? (
            <div style={{ fontSize: 50, fontWeight: 700, color: B.gold, marginTop: 4, transform: `scale(${popIn(t, Wd.kisi)})` }}>
              Kekisi ion <span style={{ fontSize: 26, color: B.muted, fontWeight: 500 }}>(Ionic lattice)</span>
            </div>
          ) : null}
        </Card>
      </Top>
      {/* 6D */}
      <Top o={v1 ? 0 : lab(Wd.ratio, 25.6)}>
        <Card style={{ position: "relative", textAlign: "center", width: 1240 }}>
          {research ? (
            <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 2 }}>
              Imbangkan cas: <span style={{ color: COLOURS.positive }}>(+1)</span> + <span style={{ color: COLOURS.negative }}>(−1)</span> = 0{" "}
              <span style={{ fontSize: 22, color: B.muted, fontWeight: 500 }}>(balance the charges: one Na⁺ for every Cl⁻)</span>
            </div>
          ) : null}
          <div style={{ fontSize: 46, fontWeight: 700 }}>
            <Chem>Na^+</Chem> : <Chem>Cl^-</Chem> = 1 : 1
            {t > Wd.formula ? (
              <span style={{ display: "inline-block", transform: `scale(${popIn(t, Wd.formula)})` }}>
                &nbsp;→ <span style={{ color: B.gold }}>NaCl</span>
              </span>
            ) : null}
          </div>
          <div style={{ fontSize: 23, color: B.muted }}>(nisbah dalam kekisi gergasi, bukan molekul · a ratio in a giant lattice, not a molecule)</div>
        </Card>
      </Top>
      {/* research: one flat layer, true sizes: equal numbers of Na+ and Cl- (the big Cl- hide the Na+ in 3D) */}
      {research ? <LayerView o={lab(Wd.ratio - 0.3, 25.6)} left={W * 0.03} top={H * 0.25} t={t - Wd.ratio} numbers={!v1} six={k(t, [Wd.ratio + 0.8, Wd.ratio + 1.4], [0, 1])} /> : null}
      <div style={{ position: "absolute", right: W * 0.045, top: H * 0.6, fontSize: 24, textAlign: "center", opacity: lab(6.0, 25.6) }}>
        <span style={{ color: B.sodium, fontWeight: 700 }}>● Na⁺</span>&nbsp;&nbsp;<span style={{ color: B.chlorine, fontWeight: 700 }}>● Cl⁻</span>
        <div style={{ fontSize: 20, color: B.muted }}>tiada batang antara ion</div>
        <div style={{ fontSize: 20, color: B.muted }}>(no sticks: attraction only)</div>
      </div>

      {subs ? <Subtitles cues={sceneCues(6, 52, research ? RESEARCH_LINES : undefined)} /> : null}
      {audio ? (
        <>
          <Voice scene={6} />
          {music ? <SceneMusic seconds={SCENE6B_SECONDS} startAt={121} /> : null}
          <Sfx
            scene={6}
            cues={[
              [0.6, "whoosh", 0.12],
              [1.8, "blip", 0.18],
              [Wd.bukan, "pop", 0.18],
              [5.4, "rise", 0.16],
              [Wd.six, "sparkle", 0.1],
              [Wd.kisi, "chime", 0.12],
              [17.0, "whoosh", 0.12],
              [Wd.formula, "chime", 0.12],
            ]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
