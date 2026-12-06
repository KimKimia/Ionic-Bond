// Scene 6 - Kekisi ion (Ionic lattice), 25 s. Storyboard 6A-6D.
// Science: a pinch of salt contains more than a billion trillion (10^21) ions in a repeating 3D
// rock-salt arrangement; every ion has 6 nearest neighbours of opposite charge; Na+ : Cl- = 1 : 1,
// so the formula is NaCl (a ratio in a giant lattice, not a molecule). No sticks between ions.
import React from "react";
import { Lattice3D, centralCoordination } from "../components/Lattice3D";
import { Kanta } from "../reference/MascotConcepts";
import { Chem } from "../Chem";
import { COLOURS, LATTICE } from "../science/constants";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { Background, Cam, CardBox, Label, SceneMusic, SceneProps, Sfx, Stage3D, Title, Voice, camAt, k, popIn, subCues, useT } from "./common";
import { LAT_CAM_TALL, LAT_ION_SCALE, LAT_POS, LAT_SCALE, LAT_SPACING, latticeRotS5 } from "./Scene5";

export const SCENE6_SECONDS = 25;

if (centralCoordination(5) !== LATTICE.coordinationNumber || centralCoordination(7) !== 6) throw new Error("Scene 6: 6 neighbours");

const S5_END = latticeRotS5(17);
const W = { pair: 1.1, bukan: 3.3, million: 6.3, threeD: 8.3, six: 11.4, kisi: 15.0, ratio: 17.6, formula: 20.6 };

const cheb = (n: number, i: number, j: number, kk: number) => {
  const h = (n - 1) / 2;
  return Math.max(Math.abs(i - h), Math.abs(j - h), Math.abs(kk - h));
};
const manh = (n: number, i: number, j: number, kk: number) => {
  const h = (n - 1) / 2;
  return Math.abs(i - h) + Math.abs(j - h) + Math.abs(kk - h);
};
// the ion pair kept from Scene 5: the centre Na+ and its +x Cl- neighbour
const isPair = (n: number, i: number, j: number, kk: number) => {
  const h = (n - 1) / 2;
  return j === h && kk === h && (i === h || i === h + 1);
};

export const Scene6: React.FC<SceneProps> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W: Wd, H, tall } = useT(6);
  const cam: Cam = tall ? LAT_CAM_TALL : camAt(t, [
    [0, { x: 0, y: 0.1, d: 28 }],
    [25, { x: 0, y: 0.1, d: 28 }],
  ]);
  const top = (wide: number, tl: number) => H * (tall ? tl : wide);
  const rot: [number, number, number] = [S5_END[0], S5_END[1] + rt * 0.12, 0];
  const scale = k(t, [0, 0.6, 2.0, 5.3, 9.5, 16.8, 19.5], [LAT_SCALE, LAT_SCALE, LAT_SCALE * 1.1, LAT_SCALE * 1.1, 1.0, 1.0, 0.76]);
  const pos: [number, number, number] = [LAT_POS[0], LAT_POS[1] + k(t, [5.3, 9.5], [0, -0.2]), 0];

  // KANTA: "just one pair? No!" (shakes its head)
  const kIn = popIn(t, 1.8, 0.5) * k(t, [5.2, 6.0], [1, 0]);
  const shake = t > W.bukan && t < W.bukan + 1.3 ? Math.sin((t - W.bukan) * 14) * 0.45 * (1 - (t - W.bukan) / 1.3) : 0;
  const blink = Math.abs(((rt * 0.7) % 1) - 0.5) < 0.025 ? 0.15 : 1;

  const n = t < 5.3 ? 3 : t < 16.9 ? 5 : 7;
  const appear = (i: number, j: number, kk: number) => {
    if (n === 3) {
      if (isPair(3, i, j, kk)) return 1;
      return k(t, [0.6, 1.6], [1, 0]); // the other ions shrink away: one pair left
    }
    if (n === 5) {
      if (isPair(5, i, j, kk)) return 1;
      return popIn(t, 5.4 + manh(5, i, j, kk) * 0.42, 0.45); // builds outwards from the pair
    }
    if (cheb(7, i, j, kk) <= 2) return 1;
    return popIn(t, 17.0 + (manh(7, i, j, kk) - 3) * 0.12, 0.45);
  };
  const highlight = n === 3 ? k(t, [0.3, 1.0], [1, 0]) : k(t, [W.six, W.six + 1.0, 16.3, 16.85], [0, 1, 1, 0]);

  return (
    <Background>
      <Stage3D cam={cam}>
        <group position={pos} rotation={rot} scale={scale}>
          <Lattice3D
            n={n}
            spacing={LAT_SPACING}
            ionScale={LAT_ION_SCALE}
            outerFade={n === 7 ? 0.14 : 1}
            dimOthers={n === 3 ? 0.1 : 0.07}
            highlight={highlight}
            appear={appear}
          />
        </group>
        {kIn > 0.001 ? (
          <group position={tall ? [2.6, -3.0 + Math.sin(rt * 2.2) * 0.08, 3] : [6.6, -0.6 + Math.sin(rt * 2.2) * 0.08, 3]} rotation={[0.1, -0.5 + shake, 0.1]} scale={(tall ? 1.8 : 1.3) * kIn}>
            <Kanta blink={blink} />
          </group>
        ) : null}
      </Stage3D>

      {/* 6A */}
      <Label t={t} at={W.pair} until={5.4} left={Wd * 0.5} top={top(0.11, 0.15)}>
        <Title title={<>Satu pasangan ion sahaja?{t > W.bukan ? <span style={{ color: COLOURS.transferred, display: "inline-block", transform: `scale(${popIn(t, W.bukan)})` }}>&nbsp;Bukan!</span> : null}</>} sub="(Just one pair of ions? No!)" />
      </Label>
      {/* 6B */}
      <Label t={t} at={W.million} until={11.2} left={Wd * 0.5} top={top(0.11, 0.14)}>
        <Title title="Lebih seribu juta trilion ion" sub={<span style={{ textShadow: "0 0 6px #000, 0 0 12px #000, 0 0 18px rgba(0,0,0,0.9)" }}>(More than a billion trillion ions in a pinch of salt)</span>} />
        <div style={{ fontSize: 30, fontWeight: 700, color: COLOURS.electron, marginTop: 4, opacity: k(t, [W.threeD, W.threeD + 0.4], [0, 1]) }}>
          tersusun berulang-ulang dalam 3D <span style={{ fontSize: 22, color: COLOURS.muted, fontWeight: 500 }}>(repeating in 3D)</span>
        </div>
      </Label>
      {/* 6C */}
      <Label t={t} at={W.six} until={16.7} left={Wd * 0.5} top={top(0.11, 0.15)}>
        <CardBox>
          <div style={{ fontSize: 34, fontWeight: 700 }}>
            Setiap ion: <span style={{ color: COLOURS.transferred }}>6</span> jiran bercas berlawanan
          </div>
          <div style={{ fontSize: 22, color: COLOURS.muted }}>(Each ion: 6 oppositely charged neighbours)</div>
          {t > W.kisi ? (
            <div style={{ fontSize: 50, fontWeight: 700, color: COLOURS.transferred, marginTop: 6, transform: `scale(${popIn(t, W.kisi)})` }}>
              Kekisi ion <span style={{ fontSize: 26, color: COLOURS.muted, fontWeight: 500 }}>(Ionic lattice)</span>
            </div>
          ) : null}
        </CardBox>
      </Label>
      {/* 6D */}
      <Label t={t} at={W.ratio} until={25.6} left={Wd * 0.5} top={top(0.11, 0.15)}>
        <CardBox width={1280}>
          <div style={{ fontSize: 46, fontWeight: 700 }}>
            <Chem>Na^+</Chem> : <Chem>Cl^-</Chem> = 1 : 1
            {t > W.formula ? <span style={{ display: "inline-block", transform: `scale(${popIn(t, W.formula)})` }}>&nbsp;→ <span style={{ color: COLOURS.transferred }}>NaCl</span></span> : null}
          </div>
          <div style={{ fontSize: 23, color: COLOURS.muted }}>
            (nisbah dalam kekisi gergasi, bukan molekul · a ratio in a giant lattice, not a molecule)
          </div>
        </CardBox>
      </Label>
      <Label t={t} at={6.0} until={25.6} left={Wd * (tall ? 0.5 : 0.86)} top={top(0.66, 0.625)}>
        <div style={{ fontSize: 24, textAlign: "center" }}>
          <span style={{ color: COLOURS.sodium, fontWeight: 700 }}>● Na⁺</span>&nbsp;&nbsp;<span style={{ color: COLOURS.chlorine, fontWeight: 700 }}>● Cl⁻</span>
          {tall ? (
            <span style={{ fontSize: 20, color: COLOURS.muted }}>&nbsp;&nbsp;tiada batang antara ion (no sticks: attraction only)</span>
          ) : (
            <>
              <div style={{ fontSize: 20, color: COLOURS.muted }}>tiada batang antara ion</div>
              <div style={{ fontSize: 20, color: COLOURS.muted }}>(no sticks: attraction only)</div>
            </>
          )}
        </div>
      </Label>

      {subs ? <Subtitles cues={sceneCues(6, subCues(tall))} tall={tall} /> : null}
      {audio ? (
        <>
          <Voice scene={6} />
          {music ? <SceneMusic seconds={SCENE6_SECONDS} startAt={121} /> : null}
          <Sfx
            scene={6}
            cues={[
              [0.6, "whoosh", 0.12],
              [1.8, "blip", 0.18],
              [W.bukan, "pop", 0.18],
              [5.4, "rise", 0.16],
              [W.six, "sparkle", 0.1],
              [W.kisi, "chime", 0.12],
              [17.0, "whoosh", 0.12],
              [W.formula, "chime", 0.12],
            ]}
          />
        </>
      ) : null}
    </Background>
  );
};
