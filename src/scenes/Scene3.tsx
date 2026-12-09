// Scene 3 - Pemindahan elektron (Electron transfer), 27 s. Storyboard 3A-3E.
// Science: the SAME electron visibly travels from Na to Cl (never disappears or duplicates);
// 28 electrons are on screen at every moment (10 + 1 in flight + 17, then 10 + 18).
// The gold ring starts the moment the electron leaves sodium. Transferred, not shared.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Atom3D, Electron3D, ElectronPlacement, electronPlacements, shellRadius } from "../components/Atom3D";
import { ShellDiagram, DiagramMark } from "../components/ShellDiagram";
import { Glow } from "../components/Glow";
import { Chem } from "../Chem";
import { CHLORIDE_ION, CHLORINE_ATOM, COLOURS, SODIUM_ATOM, electronCount } from "../science/constants";
import { Subtitles, sceneCues } from "../components/Subtitles";
import {
  ATOM_Y, Background, CL_X, Cam, CardBox, Label, NA_X, SceneMusic, SceneProps, Sfx, Stage3D, TWO_SHOT, Title, Voice,
  camAt, frame, k, kl, popIn, subCues, toPx, twoShot, useT,
} from "./common";

export const SCENE3_SECONDS = 27;

// Cl- drawn at the chlorine ATOM's size: identical to "Cl atom + the arrived electron" (Scene 4 then grows it)
export const CL_ATOM_MUL = CHLORINE_ATOM.displayScale / CHLORIDE_ION.displayScale;
export const isNaValence = (p: ElectronPlacement) => p.shell === 2 && p.slot === "E";
const isClW = (p: ElectronPlacement) => p.shell === 2 && p.slot === "W";

const DEPART = 3.95;
const LAND = 6.35;
const ARC_H = 2.0;

const W = { watch: 0.76, transfer: 3.96, title: 6.84, moved: 9.16, notShared: 10.28, gold: 11.98, same: 15.14, diagram: 18.98, cross: 20.52, dot: 23.18 };

const arcPoint = (a: number[], b: number[], h: number, p: number): [number, number, number] => [
  a[0] + (b[0] - a[0]) * p,
  a[1] + (b[1] - a[1]) * p + Math.sin(Math.PI * p) * h,
  0.05,
];

// positions (world) used by the transfer
const naVal = electronPlacements(SODIUM_ATOM).find(isNaValence)!.position;
const START = [NA_X + naVal[0], ATOM_Y + naVal[1]];
const clIon = electronPlacements(CHLORIDE_ION, CL_ATOM_MUL);
const clW = clIon.filter(isClW);
const TRANSFERRED_END = clW.find((p) => p.origin === "Na")!.position;
const OWN_END = clW.find((p) => p.origin === "Cl")!.position;
const OWN_START = electronPlacements(CHLORINE_ATOM).find(isClW)!.position;
const END = [CL_X + TRANSFERRED_END[0], ATOM_Y + TRANSFERRED_END[1]];

// self-check: electrons on screen during the flight = 10 + 1 + 17 = 28; after = 10 + 18
if (electronCount(SODIUM_ATOM) - 1 + 1 + electronCount(CHLORINE_ATOM) !== 28) throw new Error("Scene 3: 28 electrons");
if (electronCount(CHLORIDE_ION) !== electronCount(CHLORINE_ATOM) + 1) throw new Error("Scene 3: Cl- must have one more electron");

const Arc: React.FC<{ upto: number; opacity: number }> = ({ upto, opacity }) => (
  <group>
    {Array.from({ length: 40 }, (_, i) => {
      const p = i / 39;
      if (p > upto) return null;
      return (
        <mesh key={i} position={arcPoint(START, END, ARC_H, p)}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color={COLOURS.transferred} transparent opacity={0.9 * opacity} />
        </mesh>
      );
    })}
  </group>
);

// 2D dot-and-cross card (3E): crosses = sodium electrons, dots = chlorine electrons
// (exported so Version B can reuse the same card; `dim` only changes the backdrop colour behind it)
// research (Version B research cut only): module terms in the key, laid out on two lines so nothing is clipped.
// hideNumbers (Viewing 1): no electron arrangements written under the diagrams.
export const DotCross: React.FC<{ t: number; Wd: number; H: number; tall: boolean; dim?: string; research?: boolean; hideNumbers?: boolean }> = ({ t, Wd, H, tall, dim = "rgba(7,13,31,0.6)", research = false, hideNumbers = false }) => {
  const o = k(t, [W.diagram - 0.1, W.diagram + 0.5, 25.8, 26.5], [0, 1, 1, 0]);
  if (o <= 0.001) return null;
  if (tall) return <DotCrossTall t={t} Wd={Wd} H={H} o={o} />;
  const cw = 1320, d = 440, step = 54;
  const left = (Wd - cw) / 2, top = H * 0.07;
  const nucleusR = step * 0.62;
  const rOut = nucleusR * 0.4 + step * 3;
  const ax = 110 + d / 2 + rOut, bx = cw - 110 - d / 2 - rOut, ay = 40 + d / 2;
  const draw = kl(t, [19.6, 20.6], [0, 1]);
  const hl = (at: number) => k(t, [at, at + 0.25, at + 2.2, at + 2.6], [0, 1, 1, 0.25]);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: dim }} />
      <div style={{ position: "absolute", left, top, width: cw, height: 660, background: "#f7f9ff", borderRadius: 26, border: "2px solid #d5dcf0", color: "#1d2340", transform: `scale(${0.96 + 0.04 * o})` }}>
        <div style={{ position: "absolute", left: 110, top: 40 }}>
          <ShellDiagram species={SODIUM_ATOM} size={d} shellStep={step} highlightTransferred={false} />
        </div>
        <div style={{ position: "absolute", left: cw - 110 - d, top: 40 }}>
          <ShellDiagram species={CHLORINE_ATOM} size={d} shellStep={step} />
        </div>
        <svg width={cw} height={660} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <marker id="ah" markerWidth="12" markerHeight="12" refX="7" refY="6" orient="auto">
              <path d="M0,0 L12,6 L0,12 z" fill={COLOURS.diagramNa} />
            </marker>
          </defs>
          <path
            d={`M ${ax + 14} ${ay - 18} Q ${(ax + bx) / 2} ${ay - 230} ${bx - 18} ${ay - 18}`}
            fill="none"
            stroke={COLOURS.diagramNa}
            strokeWidth={5}
            strokeDasharray="1000"
            strokeDashoffset={1000 * (1 - draw)}
            markerEnd={draw > 0.97 ? "url(#ah)" : undefined}
          />
        </svg>
        <div style={{ position: "absolute", left: 110, width: d, top: 40 + d + 4, textAlign: "center", fontSize: 32, fontWeight: 700 }}>{hideNumbers ? "Na" : "Na · 2.8.1"}</div>
        <div style={{ position: "absolute", left: cw - 110 - d, width: d, top: 40 + d + 4, textAlign: "center", fontSize: 32, fontWeight: 700 }}>{hideNumbers ? "Cl" : "Cl · 2.8.7"}</div>
        <div style={{ position: "absolute", left: 0, width: cw, top: research ? 548 : 560, display: "flex", flexDirection: research ? "column" : "row", alignItems: "center", justifyContent: "center", gap: research ? 4 : 28, fontSize: 24, whiteSpace: "nowrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 16px", borderRadius: 14, background: `rgba(255,154,60,${0.25 * hl(W.cross)})`, transform: `scale(${1 + 0.06 * hl(W.cross)})` }}>
            <svg width={34} height={34}><DiagramMark x={17} y={17} origin="Na" s={12} /></svg>
            {research ? (
              <span>= elektron natrium <span style={{ color: "#5b6385" }}>(pangkah · cross = sodium electron)</span></span>
            ) : (
              <span><b>pangkah</b> = elektron natrium <span style={{ color: "#5b6385" }}>(cross = sodium electron)</span></span>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 16px", borderRadius: 14, background: `rgba(139,90,43,${0.25 * hl(W.dot)})`, transform: `scale(${1 + 0.06 * hl(W.dot)})` }}>
            <svg width={34} height={34}><DiagramMark x={17} y={17} origin="Cl" s={12} /></svg>
            {research ? (
              <span>= elektron klorin <span style={{ color: "#5b6385" }}>(titik · dot = chlorine electron)</span></span>
            ) : (
              <span><b>titik</b> = elektron klorin <span style={{ color: "#5b6385" }}>(dot = chlorine electron)</span></span>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 9:16 version of the dot-and-cross card: diagrams stacked, S-shaped arrow from Na's cross to Cl's gap
const DotCrossTall: React.FC<{ t: number; Wd: number; H: number; o: number }> = ({ t, Wd, H, o }) => {
  const cw = 980, d = 400, step = 48, ch = 1060;
  const nucleusR = step * 0.62;
  const rOut = nucleusR * 0.4 + step * 3;
  const dx = (cw - d) / 2 - 90, naY = 30, clY = 470;
  const a = { x: dx + d / 2 + rOut, y: naY + d / 2 };
  const b = { x: dx + 180 + d / 2 - rOut, y: clY + d / 2 };
  const draw = kl(t, [19.6, 20.6], [0, 1]);
  const hl = (at: number) => k(t, [at, at + 0.25, at + 2.2, at + 2.6], [0, 1, 1, 0.25]);
  const legend = (origin: "Na" | "Cl", at: number, bm: React.ReactNode, en: string, rgb: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 16px", borderRadius: 14, background: `rgba(${rgb},${0.25 * hl(at)})`, transform: `scale(${1 + 0.06 * hl(at)})`, fontSize: 26 }}>
      <svg width={34} height={34}><DiagramMark x={17} y={17} origin={origin} s={12} /></svg>
      <span>{bm} <span style={{ color: "#5b6385", fontSize: 22 }}>({en})</span></span>
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "rgba(7,13,31,0.6)" }} />
      <div style={{ position: "absolute", left: (Wd - cw) / 2, top: H * 0.1, width: cw, height: ch, background: "#f7f9ff", borderRadius: 26, border: "2px solid #d5dcf0", color: "#1d2340", transform: `scale(${0.96 + 0.04 * o})` }}>
        <div style={{ position: "absolute", left: dx, top: naY }}>
          <ShellDiagram species={SODIUM_ATOM} size={d} shellStep={step} highlightTransferred={false} />
        </div>
        <div style={{ position: "absolute", left: dx + 180, top: clY }}>
          <ShellDiagram species={CHLORINE_ATOM} size={d} shellStep={step} />
        </div>
        <div style={{ position: "absolute", left: dx + d + 10, top: naY + d / 2 - 60, fontSize: 32, fontWeight: 700 }}>Na · 2.8.1</div>
        <div style={{ position: "absolute", left: 40, top: clY + d / 2 + 120, fontSize: 32, fontWeight: 700 }}>Cl · 2.8.7</div>
        <svg width={cw} height={ch} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <marker id="ah2" markerWidth="12" markerHeight="12" refX="7" refY="6" orient="auto">
              <path d="M0,0 L12,6 L0,12 z" fill={COLOURS.diagramNa} />
            </marker>
          </defs>
          <path
            d={`M ${a.x + 16} ${a.y + 10} C ${a.x + 200} ${a.y + 160}, ${b.x - 260} ${b.y - 220}, ${b.x - 22} ${b.y - 4}`}
            fill="none"
            stroke={COLOURS.diagramNa}
            strokeWidth={5}
            strokeDasharray="1200"
            strokeDashoffset={1200 * (1 - draw)}
            markerEnd={draw > 0.97 ? "url(#ah2)" : undefined}
          />
        </svg>
        <div style={{ position: "absolute", left: 0, width: cw, top: 905, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          {legend("Na", W.cross, <><b>pangkah</b> = elektron natrium</>, "cross = sodium electron", "255,154,60")}
          {legend("Cl", W.dot, <><b>titik</b> = elektron klorin</>, "dot = chlorine electron", "139,90,43")}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene3: React.FC<SceneProps> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W: Wd, H, tall } = useT(3);
  const TS = twoShot(true);
  const cam: Cam = tall ? camAt(t, [
    [0, TS],
    [0.6, TS],
    [3.4, frame(NA_X + 2.6, ATOM_Y, 31, 0.38)],
    [DEPART, frame(NA_X + 2.6, ATOM_Y, 31, 0.38)],
    [6.6, TS],
    [11.9, TS],
    [13.6, frame(CL_X - 1.6, ATOM_Y, 30, 0.4)],
    [17.6, frame(CL_X - 1.6, ATOM_Y, 29.5, 0.4)],
    [19.0, TS],
    [27, TS],
  ]) : camAt(t, [
    [0, TWO_SHOT],
    [0.6, TWO_SHOT],
    [3.4, { x: NA_X + 3.6, y: ATOM_Y - 0.6, d: 19 }],
    [DEPART, { x: NA_X + 3.6, y: ATOM_Y - 0.6, d: 19 }],
    [6.6, TWO_SHOT],
    [11.9, TWO_SHOT],
    [13.6, { x: CL_X - 2.4, y: ATOM_Y - 0.7, d: 18 }],
    [17.6, { x: CL_X - 2.4, y: ATOM_Y - 0.7, d: 17.5 }],
    [19.0, TWO_SHOT],
    [27, TWO_SHOT],
  ]);

  const p = k(t, [DEPART, LAND], [0, 1]);
  const flying = t >= DEPART && t < LAND;
  const landed = t >= LAND;
  const e = landed ? END : arcPoint(START, END, ARC_H, p);
  const ring = t >= DEPART - 0.05;
  const watchGlow = k(t, [0.8, 1.2, 3.6, DEPART], [0, 1, 1, 0.3]) * (0.65 + 0.35 * Math.sin(rt * 7));
  const arcO = k(t, [DEPART, DEPART + 0.2, 11.5, 12.2], [0, 1, 1, 0.0]);
  const goldPulse = k(t, [W.gold, W.gold + 0.3, 17.8, 18.5], [0, 1, 1, 0]) * (0.6 + 0.4 * Math.sin((t - W.gold) * 5));
  const own = k(t, [LAND - 0.25, LAND], [0, 1]);
  const ownPos: [number, number, number] = [
    CL_X + OWN_START[0] + (OWN_END[0] - OWN_START[0]) * own,
    ATOM_Y + OWN_START[1] + (OWN_END[1] - OWN_START[1]) * own,
    0,
  ];
  const landFlash = k(t, [LAND - 0.05, LAND + 0.1, LAND + 0.7], [0, 1, 0]);
  const naCount = t >= DEPART ? 10 : 11;
  const clCount = landed ? 18 : 17;
  const naPx = toPx(cam, Wd, H, NA_X, ATOM_Y);
  const clPx = toPx(cam, Wd, H, CL_X, ATOM_Y);
  const ePx = toPx(cam, Wd, H, START[0], START[1]);

  return (
    <Background>
      <Stage3D cam={cam}>
        <group position={[NA_X, ATOM_Y, 0]}>
          <Atom3D species={SODIUM_ATOM} hideElectron={isNaValence} />
        </group>
        {landed ? (
          <group position={[CL_X, ATOM_Y, 0]}>
            <Atom3D species={CHLORIDE_ION} sizeMul={CL_ATOM_MUL} boundaryR={shellRadius(CHLORINE_ATOM, 2) + 0.32} showChargeBadge={false}
              electronGlow={(q) => (q.origin === "Na" ? goldPulse : 0)} />
          </group>
        ) : (
          <>
            <group position={[CL_X, ATOM_Y, 0]}>
              <Atom3D species={CHLORINE_ATOM} hideElectron={isClW} />
            </group>
            <Electron3D position={ownPos} />
            {/* the travelling electron (the same one that left sodium) */}
            <Electron3D position={e as [number, number, number]} transferred={ring} scale={flying ? 1.25 : 1} glow={flying ? 0.6 : watchGlow} />
          </>
        )}
        <Arc upto={t < DEPART ? 0 : p} opacity={arcO} />
        {landFlash > 0.01 ? (
          <group position={[END[0], END[1], 0.2]}>
            <Glow color={COLOURS.transferred} size={1.5 + 2 * landFlash} opacity={0.7 * landFlash} />
          </group>
        ) : null}
      </Stage3D>

      {/* 3A */}
      <Label t={t} at={W.watch + 0.1} until={DEPART + 0.3} left={ePx.left} top={ePx.top - 190}>
        <Title title="Perhatikan elektron ini!" sub="(Watch this electron!)" colour={COLOURS.electron} size={0.95} />
        <div style={{ fontSize: 50, color: COLOURS.electron, marginTop: -6 }}>↓</div>
      </Label>
      {/* electron counters (the same 28 electrons all the time) */}
      <Label t={t} at={DEPART - 0.4} until={W.title + 0.1} left={naPx.left} top={H * (tall ? 0.2 : 0.13)}>
        <Title size={0.85} title={<>Na</>} stats={<span style={{ display: "inline-block", transform: `scale(${t >= DEPART ? popIn(t, DEPART) : 1})` }}>{naCount} e⁻</span>} />
      </Label>
      <Label t={t} at={DEPART - 0.4} until={W.title + 0.1} left={clPx.left} top={H * (tall ? 0.2 : 0.13)}>
        <Title size={0.85} title={<>Cl</>} stats={<span style={{ display: "inline-block", transform: `scale(${landed ? popIn(t, LAND) : 1})` }}>{clCount} e⁻</span>} />
      </Label>
      <Label t={t} at={DEPART} until={LAND + 0.3} left={Wd * 0.5} top={H * 0.13}>
        <Title size={0.75} title={<span style={{ color: COLOURS.transferred }}>dalam perjalanan: 1 e⁻</span>} sub="(in transit: 1 electron)" />
      </Label>
      <Label t={t} at={LAND + 0.2} until={11.6} left={Wd * 0.5} top={H * (tall ? 0.58 : 0.72)}>
        <div style={{ fontSize: 24, color: COLOURS.muted, background: "rgba(7,13,31,0.6)", padding: "4px 14px", borderRadius: 8 }}>
          Jumlah elektron tetap 28 – tiada yang hilang (total stays 28 – none lost)
        </div>
      </Label>
      {/* 3C */}
      <Label t={t} at={W.title} until={11.7} left={Wd * 0.5} top={H * 0.15}>
        <CardBox>
          <div style={{ fontSize: 50, fontWeight: 700, color: COLOURS.transferred }}>Pemindahan elektron</div>
          <div style={{ fontSize: 28, color: COLOURS.muted }}>(Electron transfer)</div>
          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 10, fontSize: 32, fontWeight: 700 }}>
            <span style={{ opacity: t > W.moved ? 1 : 0, transform: `scale(${popIn(t, W.moved)})`, display: "inline-block", color: "#7dffb0" }}>
              ✓ dipindahkan <span style={{ fontSize: 22, color: COLOURS.muted, fontWeight: 500 }}>(transferred)</span>
            </span>
            <span style={{ opacity: t > W.notShared ? 1 : 0, transform: `scale(${popIn(t, W.notShared)})`, display: "inline-block", color: "#ff9a9a" }}>
              ✗ bukan dikongsi <span style={{ fontSize: 22, color: COLOURS.muted, fontWeight: 500 }}>(not shared)</span>
            </span>
          </div>
        </CardBox>
      </Label>
      {/* 3D */}
      <Label t={t} at={W.gold + 0.2} until={18.7} left={Wd * (tall ? 0.5 : 0.3)} top={H * (tall ? 0.16 : 0.2)}>
        <CardBox>
          <div style={{ fontSize: 36, fontWeight: 700 }}>
            <span style={{ color: COLOURS.transferred }}>Penanda emas</span> = elektron yang sama
          </div>
          <div style={{ fontSize: 24, color: COLOURS.muted }}>(Gold marker = the same electron)</div>
          <div style={{ marginTop: 12, opacity: k(t, [W.same, W.same + 0.4], [0, 1]), display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 14 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ width: 26, height: 26, borderRadius: "50%", background: COLOURS.electron, boxShadow: `0 0 14px ${COLOURS.electron}`, border: i === 0 ? `3px solid ${COLOURS.transferred}` : "none" }} />
            ))}
            <span style={{ fontSize: 28, fontWeight: 700 }}>semua elektron serupa</span>
            <span style={{ fontSize: 22, color: COLOURS.muted }}>(all electrons are identical)</span>
          </div>
        </CardBox>
      </Label>

      <DotCross t={t} Wd={Wd} H={H} tall={tall} />

      {subs ? <Subtitles cues={sceneCues(3, subCues(tall))} tall={tall} /> : null}
      {audio ? (
        <>
          <Voice scene={3} />
          {music ? <SceneMusic seconds={SCENE3_SECONDS} startAt={43} /> : null}
          <Sfx
            scene={3}
            cues={[
              [W.watch, "sparkle", 0.12],
              [DEPART - 0.1, "whoosh", 0.24],
              [LAND - 0.05, "pop", 0.2],
              [W.title, "chime", 0.12],
              [W.moved, "tick", 0.2],
              [W.notShared, "tick", 0.2],
              [W.gold, "sparkle", 0.12],
              [W.diagram - 0.2, "whoosh", 0.14],
              [W.cross, "tick", 0.2],
              [W.dot, "tick", 0.2],
              [25.8, "whoosh", 0.12],
            ]}
          />
        </>
      ) : null}
    </Background>
  );
};
