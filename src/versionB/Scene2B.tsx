// Version B · Scene 2 – Kenali atom (Meet the atoms), 27 s. Tabletop look.
// Same narration, subtitles, music, sound effects and beat times as Version A Scene 2 (design times, mapped onto
// the v2 recording by the same time warp). The two atom models are assembled on their stands on the wooden table:
// nucleus, then rings, then electrons, in step with the numbers in the narration.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ElectronPlacement, electronPlacements, shellRadius } from "../components/Atom3D";
import { CHLORINE_ATOM, SODIUM_ATOM, electronCount } from "../science/constants";
import { Chem } from "../Chem";
import { fontFamily } from "../fonts";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { useCut } from "./research";
import { DigitReveal, SceneMusic, Sfx, Voice, k, kl, popIn, useT } from "../scenes/common";
import { B, Leader, ModelAtom, TableStage, TCam, lerpCam, project } from "./Tabletop";

export const SCENE2B_SECONDS = 27;

// same word timings as Version A Scene 2 (design time, s)
const Wd = {
  naNucleus: 0.7, naTitle: 1.28, naP: 2.4, naE: 3.58, naArr: 5.0, naDigits: [6.06, 6.74, 7.34],
  valence: 8.78, clNucleus: 12.6, clP: 14.08, clE: 15.4, clArr: 16.8, clDigits: [17.78, 18.48, 18.78],
  clValence: 20.0, model: 22.86,
};

const NA: [number, number, number] = [-4.4, 0, 0];
const CL: [number, number, number] = [4.4, 0, 0];
const HGT = 3.9;
const add = (a: [number, number, number], b: [number, number, number]): [number, number, number] => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

const shellFlash = (t: number, at: number) => k(t, [at - 0.05, at + 0.12, at + 0.9, at + 1.4], [0, 1, 1, 0.15]);

// ---- camera (design time) ------------------------------------------------------------------------
const C = (x: number, y: number, z: number, tx: number, ty: number, fov = 32): TCam => ({ pos: [x, y, z], target: [tx, ty, 0], fov });
const KEYS: [number, TCam][] = [
  [0, C(-2.9, 4.6, 14.6, -2.6, 3.7)],
  [8.5, C(-2.6, 4.9, 13.5, -2.6, 3.7)],
  [10.8, C(-2.0, 4.8, 11.6, -2.0, 3.9)], // closer on the valence electron
  [12.0, C(-2.0, 4.8, 11.6, -2.0, 3.9)],
  [14.0, C(0, 5.6, 18.5, 0, 3.3)], // two-shot (approved style frame 1)
  [23.5, C(0, 5.5, 18.2, 0, 3.4)],
  [26.3, C(0, 4.6, 16.5, 0, 3.9)], // straight-on, ready for the transfer in Scene 3
];
const camAt = (t: number): TCam => {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [t0, a] = KEYS[i];
  const [t1, b] = KEYS[i + 1];
  return lerpCam(a, b, k(t, [t0, t1], [0, 1]));
};

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", padding: "14px 26px", borderLeft: `3px solid ${B.gold}`, background: "rgba(20,12,6,0.62)", ...style }}>{children}</div>
);

export const Scene2B: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = ({ music = true, subs = true, audio = true }) => {
  const { t, W, H } = useT(2);
  const cam = camAt(t);
  const P = (p: [number, number, number]) => project(cam, W, H, p);
  const lab = (at: number, until: number) => k(t, [at, at + 0.35, until - 0.3, until], [0, 1, 1, 0]);
  const { v1 } = useCut();
  const ans = v1 ? 0 : 1; // Viewing 1: written counts hidden (students count from the models)

  if (electronCount(SODIUM_ATOM) !== 11 || electronCount(CHLORINE_ATOM) !== 17) throw new Error("Scene 2B electron counts");

  // sodium build
  const naNuc = popIn(t, Wd.naNucleus, 0.45);
  const naAppear = (_p: ElectronPlacement, i: number) => popIn(t, Wd.naE + i * 0.09, 0.3);
  const naCount = Math.max(0, Math.min(11, Math.floor((t - Wd.naE) / 0.09) + 1));
  const valFade = k(t, [Wd.valence - 0.2, Wd.valence + 0.3, 12.4, 13.2], [0, 1, 1, 0]);
  const valGlow = t > Wd.valence ? (0.6 + 0.4 * Math.sin((t - Wd.valence) * 6)) * valFade : 0;
  const ringPulse = k(t, [Wd.model, Wd.model + 0.3, 24.6, 25.4], [0, 1, 1, 0]) * (0.55 + 0.45 * Math.sin((t - Wd.model) * 5));
  const naShellGlow = [0, 1, 2].map((i) => Math.max(shellFlash(t, Wd.naDigits[i]) * k(t, [11, 12], [1, 0]), i === 2 ? valFade * 0.8 : 0, ringPulse));
  const naShellOp = [0, 1, 2].map((i) => kl(t, [Wd.naE - 0.4 + i * 0.3, Wd.naE + i * 0.3], [0, 1]));

  // chlorine build
  const clNuc = popIn(t, Wd.clNucleus, 0.45);
  const clAppear = (_p: ElectronPlacement, i: number) => popIn(t, Wd.clE + i * 0.055, 0.3);
  const clCount = Math.max(0, Math.min(17, Math.floor((t - Wd.clE) / 0.055) + 1));
  const clVal = k(t, [Wd.clValence, Wd.clValence + 0.3, 22.4, 23.0], [0, 1, 1, 0]);
  const clGlow = (p: ElectronPlacement) => (p.shell === 2 ? clVal * (0.6 + 0.4 * Math.sin((t - Wd.clValence) * 6)) : 0);
  const clShellGlow = [0, 1, 2].map((i) => Math.max(shellFlash(t, Wd.clDigits[i]) * k(t, [20, 20.6], [1, 0]), i === 2 ? clVal * 0.8 : 0, ringPulse));
  const clShellOp = [0, 1, 2].map((i) => kl(t, [Wd.clE - 0.4 + i * 0.3, Wd.clE + i * 0.3], [0, 1]));

  // anchors
  const naVal = electronPlacements(SODIUM_ATOM).find((p) => p.shell === 2)!;
  const naValPx = P(add(add(NA, [0, HGT, 0]), naVal.position));
  // the single outer electron on the left (W slot) of chlorine: one of its 7 valence electrons, facing the gap
  const clOuterW = electronPlacements(CHLORINE_ATOM).find((p) => p.shell === 2 && p.slot === "W")!;
  const clValPx = P(add(add(CL, [0, HGT, 0]), clOuterW.position));
  const clR = shellRadius(CHLORINE_ATOM, 2);
  const clRingPx = P(add(CL, [-clR * 0.71, HGT - clR * 0.71, 0.05])); // a point on chlorine's outer ring, lower left
  const naTop = P(add(NA, [0, HGT + 3.2, 0]));
  const clTop = P(add(CL, [0, HGT + 3.2, 0]));

  const colX = W * 0.615; // right-hand text column in the sodium close-up
  const fadeIn = k(t, [0, 0.9], [0, 1]);

  return (
    <AbsoluteFill style={{ background: B.bg, fontFamily, color: B.label }}>
      <AbsoluteFill style={{ opacity: fadeIn }}>
        <TableStage c={cam} W={W} H={H} fx={cam.target[0]}>
          <ModelAtom
            species={SODIUM_ATOM}
            position={NA}
            height={HGT}
            nucleusAppear={Math.min(1, naNuc)}
            nucleusGlow={k(t, [Wd.naP, Wd.naP + 0.2, Wd.naP + 1.0], [0, 1, 0])}
            electronAppear={naAppear}
            electronGlow={(p) => (p.shell === 2 ? valGlow : 0)}
            shellGlow={naShellGlow}
            shellOpacity={naShellOp}
          />
          <ModelAtom
            species={CHLORINE_ATOM}
            position={CL}
            height={HGT}
            nucleusAppear={Math.min(1, clNuc)}
            nucleusGlow={k(t, [Wd.clP, Wd.clP + 0.2, Wd.clP + 1.0], [0, 1, 0])}
            electronAppear={clAppear}
            electronGlow={clGlow}
            shellGlow={clShellGlow}
            shellOpacity={clShellOp}
          />
        </TableStage>
      </AbsoluteFill>

      {/* ---- sodium close-up: text column on the right ---- */}
      <div style={{ position: "absolute", left: colX, top: H * 0.13, opacity: lab(Wd.naTitle, 12.1) }}>
        <div style={{ fontSize: 54, fontWeight: 700, textShadow: "0 2px 12px #000" }}>
          Atom natrium, <Chem>Na</Chem>
        </div>
        <div style={{ fontSize: 30, color: B.muted }}>(Sodium atom)</div>
      </div>
      <div style={{ position: "absolute", left: colX, top: H * 0.33, opacity: ans * lab(Wd.naP, 8.7), fontSize: 44, fontWeight: 700, transform: `scale(${popIn(t, Wd.naP)})`, transformOrigin: "0 50%" }}>
        <span style={{ color: B.sodium }}>11</span> proton <span style={{ color: B.muted, fontSize: 28, fontWeight: 500 }}>(protons, p⁺)</span>
      </div>
      <div style={{ position: "absolute", left: colX, top: H * 0.42, opacity: ans * lab(Wd.naE, 8.7), fontSize: 44, fontWeight: 700 }}>
        <span style={{ color: B.electron }}>{naCount}</span> elektron <span style={{ color: B.muted, fontSize: 28, fontWeight: 500 }}>(electrons, e⁻)</span>
      </div>
      <div style={{ position: "absolute", left: colX, top: H * 0.52, opacity: ans * lab(Wd.naArr, 8.7) }}>
        <div style={{ fontSize: 30, color: B.muted }}>Susunan elektron (electron arrangement)</div>
        <DigitReveal glow t={t} digits={["2", "8", "1"]} times={Wd.naDigits} size={64} />
      </div>
      <Leader from={naValPx} to={{ left: colX - 12, top: Math.max(naValPx.top + 40, H * 0.4) }} opacity={lab(Wd.valence + 0.2, 12.1)} size={50}>
        <div style={{ color: B.electron }}>Elektron valens</div>
        <div style={{ fontSize: 28, color: B.muted, fontWeight: 500 }}>(Valence electron)</div>
        {ans ? (
          <>
            <div style={{ fontSize: 30, marginTop: 10, fontWeight: 500 }}>
              Petala terluar: <b style={{ color: B.electron }}>1</b> elektron
            </div>
            <div style={{ fontSize: 22, color: B.muted, fontWeight: 500 }}>(outermost shell: 1 electron)</div>
          </>
        ) : null}
      </Leader>

      {/* ---- two-shot: a label above each model ---- */}
      <div style={{ position: "absolute", left: naTop.left - 300, width: 600, bottom: Math.min(H - naTop.top, H - 140), textAlign: "center", opacity: lab(13.4, 22.7) }}>
        <div style={{ fontSize: 38, fontWeight: 700, textShadow: "0 2px 12px #000" }}>
          Atom natrium, <Chem>Na</Chem>
        </div>
        <div style={{ fontSize: 22, color: B.muted }}>(Sodium atom)</div>
        <div style={{ fontSize: 28, marginTop: 4, opacity: ans }}>11 p⁺ · 11 e⁻ · 2.8.1</div>
      </div>
      <div style={{ position: "absolute", left: clTop.left - 330, width: 660, bottom: Math.min(H - clTop.top, H - 140), textAlign: "center", opacity: lab(Wd.clNucleus + 0.1, 22.7) }}>
        <div style={{ fontSize: 38, fontWeight: 700, textShadow: "0 2px 12px #000" }}>
          Atom klorin, <Chem>Cl</Chem>
        </div>
        <div style={{ fontSize: 22, color: B.muted }}>(Chlorine atom)</div>
        <div style={{ fontSize: 28, marginTop: 4, opacity: ans }}>
          <span style={{ opacity: t > Wd.clP ? 1 : 0.15 }}>17 p⁺</span> · <span style={{ opacity: t > Wd.clE ? 1 : 0.15 }}>{clCount} e⁻</span> ·{" "}
          {t > Wd.clArr ? <DigitReveal glow t={t} digits={["2", "8", "7"]} times={Wd.clDigits} size={28} /> : <span style={{ opacity: 0.15 }}>2.8.7</span>}
        </div>
      </div>
      {/* Scene 1 showed Cl2 molecules: this explains the switch to a single atom (as in Version A) */}
      <Leader from={clRingPx} to={{ left: clRingPx.left - 60, top: clRingPx.top + 50 }} align="right" opacity={lab(Wd.clNucleus + 0.5, 19.9)} size={26}>
        <div>
          satu atom <Chem>Cl</Chem> daripada
          <br />
          molekul <Chem>Cl_2</Chem> (model)
        </div>
        <div style={{ fontSize: 20, color: B.muted, fontWeight: 500 }}>
          (one <Chem>Cl</Chem> atom from a
          <br />
          <Chem>Cl_2</Chem> molecule – model)
        </div>
      </Leader>
      <Leader from={clValPx} to={{ left: clValPx.left - 50, top: clValPx.top + 70 }} align="right" opacity={lab(Wd.clValence + 0.1, 22.7)} size={34}>
        <div style={{ color: B.electron }}>{ans ? "7 elektron valens" : "Elektron valens"}</div>
        <div style={{ fontSize: 22, color: B.muted, fontWeight: 500 }}>{ans ? "(7 valence electrons)" : "(valence electrons)"}</div>
      </Leader>
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.7, textAlign: "center", opacity: lab(20.6, 22.7) }}>
        <span style={{ fontSize: 24, color: B.muted, background: "rgba(20,12,6,0.6)", padding: "4px 14px" }}>Saiz relatif – tidak mengikut skala sebenar (relative size, not to scale)</span>
      </div>

      {/* ---- "the rings are only a model" (narration line 2.4) ---- */}
      <Card style={{ left: "50%", transform: "translateX(-50%)", top: 34, width: 1220, textAlign: "center", opacity: lab(Wd.model + 0.15, 26.9) }}>
        <div style={{ fontSize: 34, fontWeight: 700 }}>Model sahaja – elektron tidak beredar di gelang sebenar</div>
        <div style={{ fontSize: 24, color: B.muted }}>(A model only – electrons do not really travel on rings)</div>
        <div style={{ fontSize: 21, color: B.muted, marginTop: 4 }}>Saiz relatif – tidak mengikut skala sebenar (relative size, not to scale)</div>
      </Card>

      {subs ? <Subtitles cues={sceneCues(2, 52)} /> : null}
      {audio ? (
        <>
          {/* same audio as Version A Scene 2: narration (owner's voice, private), music and SFX */}
          <Voice scene={2} />
          {music ? <SceneMusic seconds={SCENE2B_SECONDS} startAt={16} /> : null}
          <Sfx
            scene={2}
            cues={[
              [0.65, "pop", 0.14],
              ...[0, 1, 2, 3, 4].map((i): [number, string, number] => [Wd.naE + i * 0.2, "tick", 0.12]),
              ...Wd.naDigits.map((d): [number, string, number] => [d, "tick", 0.22]),
              [Wd.valence, "sparkle", 0.12],
              [12.1, "whoosh", 0.16],
              [Wd.clNucleus, "pop", 0.12],
              ...[0, 1, 2, 3, 4].map((i): [number, string, number] => [Wd.clE + i * 0.2, "tick", 0.12]),
              ...Wd.clDigits.map((d): [number, string, number] => [d, "tick", 0.22]),
              [Wd.clValence, "sparkle", 0.12],
              [Wd.model, "blip", 0.18],
              [Wd.model + 0.3, "chime", 0.1],
            ]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
