// Version B · Scene 3 – Pemindahan elektron (Electron transfer), 27 s. Tabletop look.
// Same narration, subtitles, beat times, music and SFX as Version A Scene 3.
// Science (as Version A): the SAME electron visibly travels from the Na model to the gap on the Cl model;
// it never disappears or duplicates; 28 electrons are on the table at every moment (10 + 1 in flight + 17, then 10 + 18).
// The gold marker appears the moment the electron leaves sodium. Transferred, not shared.
import React from "react";
import * as THREE from "three";
import { AbsoluteFill } from "remotion";
import { ElectronPlacement, electronPlacements } from "../components/Atom3D";
import { CHLORIDE_ION, CHLORINE_ATOM, SODIUM_ATOM, electronCount } from "../science/constants";
import { Chem } from "../Chem";
import { fontFamily } from "../fonts";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { SceneMusic, Sfx, Voice, k, popIn, useT } from "../scenes/common";
import { CL_ATOM_MUL, DotCross, isNaValence } from "../scenes/Scene3";
import { useCut } from "./research";
import { MiniKey } from "./ResearchUI";
import { B, GlassElectron, Leader, ModelAtom, TableStage, TCam, lerpCam, project } from "./Tabletop";

export const SCENE3B_SECONDS = 27;

const DEPART = 3.95;
const LAND = 6.35;
// research Viewing 2: Henti 1 freezes here, just after the landing and before the "after" counts and the 28 note
export const HENTI1_DESIGN_T = 6.62; // = 6.69 s real: in the gap between narration lines 3.2 and 3.3
const Wd = { watch: 0.76, title: 6.84, moved: 9.16, notShared: 10.28, gold: 11.98, same: 15.14, diagram: 18.98, cross: 20.52, dot: 23.18 };

const NA: [number, number, number] = [-4.4, 0, 0];
const CL: [number, number, number] = [4.4, 0, 0];
const HGT = 3.9;
type V3 = [number, number, number];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const isClW = (p: ElectronPlacement) => p.shell === 2 && p.slot === "W";

// transfer geometry (world)
const START = add(add(NA, [0, HGT, 0]), electronPlacements(SODIUM_ATOM).find(isNaValence)!.position);
const clIonW = electronPlacements(CHLORIDE_ION, CL_ATOM_MUL).filter(isClW);
const END = add(add(CL, [0, HGT, 0]), clIonW.find((p) => p.origin === "Na")!.position);
const OWN_START = add(add(CL, [0, HGT, 0]), electronPlacements(CHLORINE_ATOM).find(isClW)!.position);
const OWN_END = add(add(CL, [0, HGT, 0]), clIonW.find((p) => p.origin === "Cl")!.position);
const CTRL: V3 = [(START[0] + END[0]) / 2, Math.max(START[1], END[1]) + 2.6, 1.2]; // same arc as the approved style frame
const bez = (t: number): V3 => [0, 1, 2].map((i) => (1 - t) ** 2 * START[i] + 2 * (1 - t) * t * CTRL[i] + t * t * END[i]) as V3;

// self-checks: 10 + 1 + 17 = 28 during the flight; Cl- has exactly one more electron than Cl
if (electronCount(SODIUM_ATOM) - 1 + 1 + electronCount(CHLORINE_ATOM) !== 28) throw new Error("Scene 3B: 28 electrons");
if (electronCount(CHLORIDE_ION) !== electronCount(CHLORINE_ATOM) + 1) throw new Error("Scene 3B: Cl- must have one more electron");

// ---- camera (design time) ------------------------------------------------------------------------
const C = (x: number, y: number, z: number, tx: number, ty: number, fov = 32): TCam => ({ pos: [x, y, z], target: [tx, ty, 0], fov });
const TWO = C(0, 4.6, 16.5, 0, 3.9); // where Scene 2 ended (approved style frame 2)
const KEYS: [number, TCam][] = [
  [0, TWO],
  [0.6, TWO],
  [3.4, C(-2.4, 4.8, 13.0, -2.0, 4.1)],
  [DEPART, C(-2.4, 4.8, 13.0, -2.0, 4.1)],
  [6.6, C(0, 5.5, 18.4, 0, 4.1)], // a little wider and lower so the title card clears the rings
  [11.9, C(0, 5.5, 18.4, 0, 4.1)],
  [13.6, C(2.4, 4.6, 11.6, 1.9, 4.0)], // closer on the chlorine: the gold-marked electron
  [17.6, C(2.6, 4.6, 11.0, 2.1, 4.0)],
  [19.0, TWO],
  [27, TWO],
];
const camAt = (t: number): TCam => {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [t0, a] = KEYS[i];
  const [t1, b] = KEYS[i + 1];
  return lerpCam(a, b, k(t, [t0, t1], [0, 1]));
};

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", padding: "14px 28px", borderLeft: `3px solid ${B.gold}`, background: "rgba(20,12,6,0.66)", ...style }}>{children}</div>
);

export const Scene3B: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W, H } = useT(3);
  const cam = camAt(t);
  const P = (p: V3) => project(cam, W, H, p);
  const lab = (at: number, until: number) => k(t, [at, at + 0.35, until - 0.3, until], [0, 1, 1, 0]);
  const { research, v1, v2 } = useCut();
  // counters: full film = as approved; Viewing 1 = hidden; Viewing 2 = only the "before" numbers (11, 17) until the
  // electron leaves; the "after" numbers come in the "10 + 18 = 28" note once Henti 1 is over
  const counterO = v1 ? 0 : v2 ? lab(2.2, DEPART + 0.25) : lab(DEPART - 0.4, Wd.title + 0.1);
  const v2Before = v2 && t < HENTI1_DESIGN_T;

  const p = k(t, [DEPART, LAND], [0, 1]);
  const flying = t >= DEPART && t < LAND;
  const landed = t >= LAND;
  const e = landed ? END : bez(p);
  const marker = t >= DEPART - 0.05 ? 1 : 0;
  const watchGlow = k(t, [0.8, 1.2, 3.6, DEPART], [0, 1, 1, 0.3]) * (0.65 + 0.35 * Math.sin(rt * 7));
  const trailO = k(t, [DEPART, DEPART + 0.2, 11.5, 12.2], [0, 1, 1, 0]);
  const goldPulse = k(t, [Wd.gold, Wd.gold + 0.3, 17.8, 18.5], [0, 1, 1, 0]) * (0.6 + 0.4 * Math.sin((t - Wd.gold) * 5));
  const own = k(t, [LAND - 0.25, LAND], [0, 1]);
  const ownPos: V3 = [0, 1, 2].map((i) => OWN_START[i] + (OWN_END[i] - OWN_START[i]) * own) as V3;
  const landFlash = k(t, [LAND - 0.05, LAND + 0.1, LAND + 0.7], [0, 1, 0]);
  const naCount = t >= DEPART ? 10 : 11;
  const clCount = landed ? 18 : 17;

  const startPx = P(START);
  const endPx = P(END);
  const naTop = P(add(NA, [0, HGT + 3.1, 0]));
  const clTop = P(add(CL, [0, HGT + 3.1, 0]));

  return (
    <AbsoluteFill style={{ background: B.bg, fontFamily, color: B.label }}>
      <TableStage c={cam} W={W} H={H} fx={cam.target[0]}>
        <ModelAtom species={SODIUM_ATOM} position={NA} height={HGT} hideElectron={isNaValence} shellOpacity={[1, 1, landed ? 0.55 : 1]} />
        {landed ? (
          // Cl- drawn at the chlorine ATOM's size: identical to "Cl atom + the arrived electron" (Scene 4 grows it)
          <ModelAtom species={CHLORIDE_ION} position={CL} height={HGT} sizeMul={CL_ATOM_MUL} badge={0} electronGlow={(q) => (q.origin === "Na" ? goldPulse : 0)} />
        ) : (
          <>
            <ModelAtom species={CHLORINE_ATOM} position={CL} height={HGT} hideElectron={isClW} />
            <GlassElectron position={ownPos} />
            {/* the travelling electron: the same one that left sodium */}
            <GlassElectron position={e} scale={flying ? 1.35 : 1} glow={flying ? 0.8 : watchGlow} marker={marker} />
          </>
        )}
        {/* gold beaded path already travelled (not electrons: small metal beads) */}
        {trailO > 0.01
          ? Array.from({ length: 34 }, (_, i) => {
              const q = i / 33;
              if (q > p) return null;
              return (
                <mesh key={i} position={bez(q)}>
                  <sphereGeometry args={[0.045, 10, 8]} />
                  <meshStandardMaterial color={B.gold} emissive={B.gold} emissiveIntensity={0.6} metalness={0.6} roughness={0.3} transparent opacity={trailO} />
                </mesh>
              );
            })
          : null}
        {landFlash > 0.01 ? (
          <group position={END}>
            {/* soft additive glow: three nested shells, brightest in the middle */}
            {[0.18, 0.3, 0.45].map((r, i) => (
              <mesh key={r}>
                <sphereGeometry args={[r * (0.6 + 0.6 * landFlash), 24, 16]} />
                <meshBasicMaterial color={B.gold} transparent opacity={(0.32 - i * 0.09) * landFlash} depthWrite={false} blending={THREE.AdditiveBlending} />
              </mesh>
            ))}
          </group>
        ) : null}
      </TableStage>

      {/* 3A: watch this electron */}
      <Leader from={startPx} to={{ left: startPx.left + 40, top: startPx.top - 150 }} align="center" opacity={lab(Wd.watch + 0.1, DEPART + 0.3)} size={44}>
        <div style={{ color: B.electron }}>Perhatikan elektron ini!</div>
        <div style={{ fontSize: 26, color: B.muted, fontWeight: 500 }}>(Watch this electron!)</div>
      </Leader>

      {/* electron counters: the same 28 electrons all the time */}
      {[
        { at: naTop, name: "Na", n: v2Before ? 11 : naCount, pop: v2 ? 1 : t >= DEPART ? popIn(t, DEPART) : 1 },
        { at: clTop, name: "Cl", n: v2Before ? 17 : clCount, pop: v2 ? 1 : landed ? popIn(t, LAND) : 1 },
      ].map((c) => (
        <div key={c.name} style={{ position: "absolute", left: c.at.left - 200, width: 400, bottom: Math.min(H - c.at.top, H - 110), textAlign: "center", opacity: counterO }}>
          <div style={{ fontSize: 36, fontWeight: 700, textShadow: "0 2px 12px #000" }}>
            <Chem>{c.name}</Chem>
          </div>
          <div style={{ fontSize: 34, display: "inline-block", transform: `scale(${c.pop})` }}>{c.n} e⁻</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.07, textAlign: "center", opacity: lab(DEPART, LAND + 0.3) }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: B.gold, textShadow: "0 2px 12px #000" }}>dalam perjalanan: 1 e⁻</div>
        <div style={{ fontSize: 22, color: B.muted }}>(in transit: 1 electron)</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.72, textAlign: "center", opacity: v1 ? 0 : v2 ? lab(HENTI1_DESIGN_T + 0.05, 11.6) : lab(LAND + 0.2, 11.6) }}>
        <span style={{ fontSize: 24, color: B.muted, background: "rgba(20,12,6,0.6)", padding: "4px 14px" }}>
          10 + 18 = 28 · Jumlah elektron tetap 28 – tiada yang hilang (total stays 28 – none lost)
        </span>
      </div>

      {/* 3C: transferred, not shared */}
      <Card style={{ left: "50%", transform: "translateX(-50%)", top: 30, textAlign: "center", opacity: lab(Wd.title, 11.7) }}>
        <div style={{ fontSize: 46, fontWeight: 700, color: B.gold }}>Pemindahan elektron</div>
        <div style={{ fontSize: 26, color: B.muted }}>(Electron transfer)</div>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 8, fontSize: 30, fontWeight: 700, whiteSpace: "nowrap" }}>
          <span style={{ opacity: t > Wd.moved ? 1 : 0, transform: `scale(${popIn(t, Wd.moved)})`, display: "inline-block", color: "#7dffb0" }}>
            ✓ dipindahkan <span style={{ fontSize: 21, color: B.muted, fontWeight: 500 }}>(transferred)</span>
          </span>
          <span style={{ opacity: t > Wd.notShared ? 1 : 0, transform: `scale(${popIn(t, Wd.notShared)})`, display: "inline-block", color: "#ff9a9a" }}>
            ✗ bukan dikongsi <span style={{ fontSize: 21, color: B.muted, fontWeight: 500 }}>(not shared)</span>
          </span>
        </div>
      </Card>

      {/* 3D: the gold marker only helps us follow the same electron */}
      <Leader from={endPx} to={{ left: endPx.left - 120, top: endPx.top - 170 }} align="right" opacity={lab(Wd.gold + 0.2, 18.7)} size={30}>
        <div style={{ whiteSpace: "nowrap" }}>
          <span style={{ color: B.gold }}>Penanda emas</span> = elektron yang sama
        </div>
        <div style={{ fontSize: 23, color: B.muted, fontWeight: 500 }}>(Gold marker = the same electron)</div>
      </Leader>
      <Card style={{ left: W * 0.05, top: H * 0.44, background: "rgba(20,12,6,0.85)", opacity: lab(Wd.same, 18.7) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{ width: 28, height: 28, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #e9fdff 0%, ${B.electron} 45%, #1b8aa3 100%)`, border: i === 0 ? `3px solid ${B.gold}` : "none" }}
            />
          ))}
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, marginTop: 8 }}>semua elektron serupa</div>
        <div style={{ fontSize: 22, color: B.muted }}>(all electrons are identical)</div>
      </Card>

      {/* 3E: dot-and-cross card (same card as Version A, on a warm backdrop) */}
      <DotCross t={t} Wd={W} H={H} tall={false} dim="rgba(11,8,6,0.62)" research={research} hideNumbers={v1} />
      {/* research: x / dot key during the 3D transfer (the 3D electrons stay identical) */}
      {research ? <MiniKey o={lab(DEPART - 0.6, 11.6)} left={24} top={22} scale={0.84} /> : null}

      {subs ? <Subtitles cues={sceneCues(3, 52)} /> : null}
      {audio ? (
        <>
          {/* same audio as Version A Scene 3 */}
          <Voice scene={3} />
          {music ? <SceneMusic seconds={SCENE3B_SECONDS} startAt={43} /> : null}
          <Sfx
            scene={3}
            cues={[
              [Wd.watch, "sparkle", 0.12],
              [DEPART - 0.1, "whoosh", 0.24],
              [LAND - 0.05, "pop", 0.2],
              [Wd.title, "chime", 0.12],
              [Wd.moved, "tick", 0.2],
              [Wd.notShared, "tick", 0.2],
              [Wd.gold, "sparkle", 0.12],
              [Wd.diagram - 0.2, "whoosh", 0.14],
              [Wd.cross, "tick", 0.2],
              [Wd.dot, "tick", 0.2],
              [25.8, "whoosh", 0.12],
            ]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
