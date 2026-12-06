// Scene 2 - Kenali atom (Meet the atoms), 27 s. Brief: 02-storyboard/scene-briefs/scene-2.md
// Builds are synced to the owner's narration (speech-chunk times measured from scene2.wav,
// already including the 0.6 s narration offset).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Atom3D, ElectronPlacement, electronPlacements, shellRadius } from "../components/Atom3D";
import { Kanta } from "../reference/MascotConcepts";
import { Chem } from "../Chem";
import { CHLORINE_ATOM, COLOURS, SODIUM_ATOM, electronCount } from "../science/constants";
import { Subtitles, sceneCues } from "../components/Subtitles";
import {
  ATOM_Y, Background, CL_X, Cam, CardBox, Label, NA_X, SceneMusic, SceneProps, Sfx, Stage3D, TWO_SHOT, Title, Voice,
  DigitReveal, camAt, frame, k, kl, popIn, subCues, toPx, twoShot, useT,
} from "./common";

export const SCENE2_SECONDS = 27;

// word timings (s, in scene)
const W = {
  naNucleus: 0.7, naTitle: 1.28, naP: 2.4, naE: 3.58, naArr: 5.0, naDigits: [6.06, 6.74, 7.34],
  valence: 8.78, clNucleus: 12.6, clP: 14.08, clE: 15.4, clArr: 16.8, clDigits: [17.78, 18.48, 18.78],
  clValence: 20.0, kanta: 22.86,
};

const shellFlash = (t: number, at: number) => k(t, [at - 0.05, at + 0.12, at + 0.9, at + 1.4], [0, 1, 1, 0.15]);


// Warp hand-off from Scene 1: the particle field gathers into the sodium nucleus.
const Gather: React.FC<{ t: number; W: number; H: number; to: { left: number; top: number } }> = ({ t, W: Wd, H, to }) => {
  const o = k(t, [0, 0.2, 0.85, 1.15], [1, 1, 0.6, 0]);
  if (o <= 0.001) return null;
  const p = k(t, [0, 1.0], [0, 1]);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, ${COLOURS.backgroundGlow} 0%, ${COLOURS.background} 70%)`, opacity: k(t, [0, 0.6], [1, 0]) }} />
      {Array.from({ length: 90 }, (_, i) => {
        const a = (i * 137.5 * Math.PI) / 180;
        const r0 = ((i * 53) % 100) / 100;
        const R = Math.pow(r0, 1.2) * Math.hypot(Wd, H) * 0.6 * (1 - p);
        const x = Wd / 2 + (to.left - Wd / 2) * p + Math.cos(a + p * 1.4) * R;
        const y = H / 2 + (to.top - H / 2) * p + Math.sin(a + p * 1.4) * R;
        const s = 2 + r0 * 7 * (1 - p);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: COLOURS.electron, opacity: 0.85, boxShadow: `0 0 ${s * 2}px ${COLOURS.electron}` }} />
        );
      })}
    </AbsoluteFill>
  );
};

export const Scene2: React.FC<SceneProps> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W: Wd, H, tall } = useT(2);
  // 9:16 positions: [left fraction, top fraction]
  const P = (wide: [number, number], tallPos: [number, number]) => (tall ? { left: Wd * tallPos[0], top: H * tallPos[1] } : { left: Wd * wide[0], top: H * wide[1] });

  const cam: Cam = tall ? camAt(t, [
    [0, frame(NA_X, ATOM_Y, 34, 0.335)],
    [8.5, frame(NA_X, ATOM_Y, 33, 0.335)],
    [10.8, frame(NA_X + 1.6, ATOM_Y, 27, 0.32)],
    [12.0, frame(NA_X + 1.6, ATOM_Y, 27, 0.32)],
    [14.0, twoShot(true)],
    [27, twoShot(true)],
  ]) : camAt(t, [
    [0, { x: NA_X + 3.2, y: ATOM_Y - 0.9, d: 19 }],
    [8.5, { x: NA_X + 3.2, y: ATOM_Y - 0.9, d: 18.5 }],
    [10.8, { x: NA_X + 3.9, y: ATOM_Y - 0.6, d: 15 }],
    [12.0, { x: NA_X + 3.9, y: ATOM_Y - 0.6, d: 15 }],
    [14.0, TWO_SHOT],
    [27, TWO_SHOT],
  ]);
  // gentle 3D view that settles to straight-on for the transfer in Scene 3
  const settle = k(t, [23.5, 26.3], [0, 1]);
  const rot: [number, number, number] = [-0.16 * (1 - settle), (0.2 + 0.07 * Math.sin(rt * 0.35)) * (1 - settle), 0];

  // sodium build
  const naNuc = popIn(t, W.naNucleus, 0.45);
  const naAppear = (_p: ElectronPlacement, i: number) => popIn(t, W.naE + i * 0.09, 0.3);
  const naCount = Math.max(0, Math.min(11, Math.floor((t - W.naE) / 0.09) + 1));
  const valGlow = t > W.valence ? 0.6 + 0.4 * Math.sin((t - W.valence) * 6) : 0;
  const valFade = k(t, [W.valence - 0.2, W.valence + 0.3, 12.4, 13.2], [0, 1, 1, 0]);
  const naGlow = (p: ElectronPlacement) => (p.shell === 2 ? valGlow * valFade : 0);
  const naShellGlow = [0, 1, 2].map((i) => Math.max(shellFlash(t, W.naDigits[i]) * k(t, [11, 12], [1, 0]), i === 2 ? valFade * 0.8 : 0));

  // chlorine build
  const clNuc = popIn(t, W.clNucleus, 0.45);
  const clAppear = (_p: ElectronPlacement, i: number) => popIn(t, W.clE + i * 0.055, 0.3);
  const clCount = Math.max(0, Math.min(17, Math.floor((t - W.clE) / 0.055) + 1));
  const clVal = k(t, [W.clValence, W.clValence + 0.3, 22.4, 23.0], [0, 1, 1, 0]);
  const clGlow = (p: ElectronPlacement) => (p.shell === 2 ? clVal * (0.6 + 0.4 * Math.sin((t - W.clValence) * 6)) : 0);
  const clShellGlow = [0, 1, 2].map((i) => Math.max(shellFlash(t, W.clDigits[i]) * k(t, [20, 20.6], [1, 0]), i === 2 ? clVal * 0.8 : 0));

  // KANTA
  const kIn = popIn(t, W.kanta, 0.5) * k(t, [26.0, 26.9], [1, 0]);
  const kLook = Math.sin((t - W.kanta) * 1.6) * 0.25;
  const blink = Math.abs(((rt * 0.7) % 1) - 0.5) < 0.025 ? 0.15 : 1;

  const naPx = toPx(cam, Wd, H, NA_X, ATOM_Y);
  const clPx = toPx(cam, Wd, H, CL_X, ATOM_Y);
  const valPos = electronPlacements(SODIUM_ATOM).find((p) => p.shell === 2)!.position;
  const valPx = toPx(cam, Wd, H, NA_X + valPos[0], ATOM_Y + valPos[1]);
  const clR = shellRadius(CHLORINE_ATOM, 2) + 0.32;

  if (electronCount(SODIUM_ATOM) !== 11 || electronCount(CHLORINE_ATOM) !== 17) throw new Error("Scene 2 electron counts");

  return (
    <Background>
      <Stage3D cam={cam}>
        {naNuc > 0 ? (
          <group position={[NA_X, ATOM_Y, 0]} rotation={rot} scale={Math.min(1, 0.4 + 0.6 * naNuc)}>
            <Atom3D
              species={SODIUM_ATOM}
              electronAppear={naAppear}
              electronGlow={naGlow}
              shellGlow={naShellGlow}
              shellOpacity={[0, 1, 2].map((i) => kl(t, [W.naE - 0.4 + i * 0.3, W.naE + i * 0.3], [0, 1]))}
              showBoundary={t > W.naE}
              nucleusGlow={k(t, [W.naP, W.naP + 0.2, W.naP + 1.0], [0, 1, 0])}
            />
          </group>
        ) : null}
        {clNuc > 0 ? (
          <group position={[CL_X, ATOM_Y, 0]} rotation={rot} scale={Math.min(1, 0.4 + 0.6 * clNuc)}>
            <Atom3D
              species={CHLORINE_ATOM}
              electronAppear={clAppear}
              electronGlow={clGlow}
              shellGlow={clShellGlow}
              shellOpacity={[0, 1, 2].map((i) => kl(t, [W.clE - 0.4 + i * 0.3, W.clE + i * 0.3], [0, 1]))}
              showBoundary={t > W.clE}
              nucleusGlow={k(t, [W.clP, W.clP + 0.2, W.clP + 1.0], [0, 1, 0])}
            />
          </group>
        ) : null}
        {kIn > 0 ? (
          <group position={[(tall ? -0.2 : 0.2) + k(t, [26.0, 26.9], [0, 2.5]), (tall ? -3.6 : -2.3) + Math.sin(rt * 2.2) * 0.08 - k(t, [26.0, 26.9], [0, 1.5]), 3]} rotation={[0.1, -0.2 + kLook, -0.1]} scale={(tall ? 1.7 : 1.0) * kIn}>
            <Kanta blink={blink} />
          </group>
        ) : null}
      </Stage3D>

      <Gather t={t} W={Wd} H={H} to={naPx} />

      {/* --- close-up labels for sodium (right of the atom) --- */}
      <Label t={t} at={W.naTitle} until={12.1} {...P([0.72, 0.2], [0.5, 0.105])}>
        <Title title={<>Atom natrium, <Chem>Na</Chem></>} sub="(Sodium atom)" />
      </Label>
      <Label t={t} at={W.naP} until={8.7} {...P([0.72, 0.36], [0.5, 0.565])}>
        <div style={{ fontSize: 44, fontWeight: 700, transform: `scale(${popIn(t, W.naP)})` }}>
          <span style={{ color: COLOURS.sodium }}>11</span> proton <span style={{ color: COLOURS.muted, fontSize: 28 }}>(protons, p⁺)</span>
        </div>
      </Label>
      <Label t={t} at={W.naE} until={8.7} {...P([0.72, 0.46], [0.5, 0.6])}>
        <div style={{ fontSize: 44, fontWeight: 700 }}>
          <span style={{ color: COLOURS.electron }}>{naCount}</span> elektron <span style={{ color: COLOURS.muted, fontSize: 28 }}>(electrons, e⁻)</span>
        </div>
      </Label>
      <Label t={t} at={W.naArr} until={8.7} {...P([0.72, 0.58], [0.5, 0.64])}>
        {tall ? (
          <div style={{ fontSize: 30, color: COLOURS.muted }}>
            Susunan elektron <DigitReveal glow t={t} digits={["2", "8", "1"]} times={W.naDigits} size={52} />
          </div>
        ) : (
          <>
            <div style={{ fontSize: 30, color: COLOURS.muted }}>Susunan elektron (electron arrangement)</div>
            <DigitReveal glow t={t} digits={["2", "8", "1"]} times={W.naDigits} size={64} />
          </>
        )}
      </Label>
      <Label t={t} at={W.valence + 0.2} until={12.1} {...P([0.75, 0.42], [0.5, 0.605])}>
        <Title title="Elektron valens" sub="(Valence electron)" colour={COLOURS.electron} size={1.0} />
        <div style={{ fontSize: 30, marginTop: 8 }}>Petala terluar: <b style={{ color: COLOURS.electron }}>1</b> elektron</div>
        <div style={{ fontSize: 22, color: COLOURS.muted }}>(outermost shell: 1 electron)</div>
      </Label>
      {/* pointer from the label to the valence electron */}
      {(() => {
        const o = k(t, [W.valence + 0.3, W.valence + 0.7, 11.8, 12.1], [0, 1, 1, 0]);
        if (o <= 0.001) return null;
        const x1 = valPx.left + (tall ? 0 : 26), y1 = valPx.top + (tall ? 26 : 0), x2 = tall ? Wd * 0.5 : Wd * 0.75 - 220, y2 = tall ? H * 0.565 : H * 0.42;
        return (
          <svg width={Wd} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={COLOURS.electron} strokeWidth={3} strokeDasharray="8 8" />
          </svg>
        );
      })()}

      {/* --- two-shot labels --- */}
      <Label t={t} at={13.4} until={22.7} left={naPx.left} top={H * (tall ? 0.19 : 0.12)}>
        <Title size={0.85} title={<>Atom natrium, <Chem>Na</Chem></>} sub="(Sodium atom)" stats="11 p⁺ · 11 e⁻ · 2.8.1" />
      </Label>
      <Label t={t} at={W.clNucleus + 0.1} until={22.7} left={clPx.left} top={H * (tall ? 0.19 : 0.12)}>
        <Title size={0.85} title={<>Atom klorin, <Chem>Cl</Chem></>} sub="(Chlorine atom)" stats={
          <>
            <span style={{ opacity: t > W.clP ? 1 : 0.15 }}>17 p⁺</span> · <span style={{ opacity: t > W.clE ? 1 : 0.15 }}>{clCount} e⁻</span> ·{" "}
            {t > W.clArr ? <DigitReveal glow t={t} digits={["2", "8", "7"]} times={W.clDigits} size={32} /> : <span style={{ opacity: 0.15 }}>2.8.7</span>}
          </>
        } />
        {/* Scene 1 showed Cl2 molecules: this explains the switch to a single atom */}
        {!tall ? (
          <div style={{ fontSize: 22, color: COLOURS.muted, marginTop: 6, opacity: k(t, [W.clNucleus + 0.5, W.clNucleus + 0.9], [0, 1]) }}>
            satu atom <Chem>Cl</Chem> daripada molekul <Chem>Cl_2</Chem> (model)
            <br />
            (one <Chem>Cl</Chem> atom from a <Chem>Cl_2</Chem> molecule – model)
          </div>
        ) : null}
      </Label>
      {tall ? (
        <Label t={t} at={W.clNucleus + 0.5} until={22.7} left={Wd * 0.5} top={H * 0.528}>
          <div style={{ fontSize: 24, color: COLOURS.muted, textAlign: "center" }}>
            satu atom <Chem>Cl</Chem> daripada molekul <Chem>Cl_2</Chem> (model)
            <br />
            (one <Chem>Cl</Chem> atom from a <Chem>Cl_2</Chem> molecule – model)
          </div>
        </Label>
      ) : null}
      <Label t={t} at={W.clValence + 0.1} until={22.7} left={clPx.left} top={clPx.top + (clR + 0.9) * (clPx.left - naPx.left) / (CL_X - NA_X)}>
        <Title size={0.75} title="7 elektron valens" sub="(7 valence electrons)" colour={COLOURS.electron} />
      </Label>
      <Label t={t} at={20.6} until={22.7} left={Wd * 0.5} top={H * (tall ? 0.6 : 0.74)}>
        <div style={{ fontSize: 24, color: COLOURS.muted, background: "rgba(7,13,31,0.6)", padding: "4px 14px", borderRadius: 8 }}>
          Saiz relatif – tidak mengikut skala sebenar (relative size, not to scale)
        </div>
      </Label>
      <Label t={t} at={W.kanta + 0.15} until={26.9} left={Wd * 0.5} top={H * (tall ? 0.18 : 0.14)}>
        <CardBox width={1240}>
          <div style={{ fontSize: 36, fontWeight: 700 }}>Model sahaja – elektron tidak beredar di gelang sebenar</div>
          <div style={{ fontSize: 25, color: COLOURS.muted }}>(A model only – electrons do not really travel on rings)</div>
          <div style={{ fontSize: 22, color: COLOURS.muted, marginTop: 6 }}>Saiz relatif – tidak mengikut skala sebenar (relative size, not to scale)</div>
        </CardBox>
      </Label>

      {subs ? <Subtitles cues={sceneCues(2, subCues(tall))} tall={tall} /> : null}
      {audio ? (
        <>
          <Voice scene={2} />
          {music ? <SceneMusic seconds={SCENE2_SECONDS} startAt={16} /> : null}
          <Sfx
            scene={2}
            cues={[
              [0.65, "pop", 0.14],
              ...[0, 1, 2, 3, 4].map((i): [number, string, number] => [W.naE + i * 0.2, "tick", 0.12]),
              ...W.naDigits.map((d): [number, string, number] => [d, "tick", 0.22]),
              [W.valence, "sparkle", 0.12],
              [12.1, "whoosh", 0.16],
              [W.clNucleus, "pop", 0.12],
              ...[0, 1, 2, 3, 4].map((i): [number, string, number] => [W.clE + i * 0.2, "tick", 0.12]),
              ...W.clDigits.map((d): [number, string, number] => [d, "tick", 0.22]),
              [W.clValence, "sparkle", 0.12],
              [W.kanta, "blip", 0.18],
              [W.kanta + 0.3, "chime", 0.1],
            ]}
          />
        </>
      ) : null}
    </Background>
  );
};
