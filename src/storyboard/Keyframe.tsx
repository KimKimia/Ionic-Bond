// Storyboard key frames (Stage 4). Built from the SAME science components as the final scenes.
// Each frame renders in 16:9 (1920x1080) or 9:16 (1080x1920) from one definition.
import React from "react";
import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Atom3D, Electron3D, ElectronPlacement, shellRadius, WORLD_UNIT } from "../components/Atom3D";
import { ShellDiagram, DiagramMark } from "../components/ShellDiagram";
import { Lattice3D } from "../components/Lattice3D";
import { Glow } from "../components/Glow";
import { Kanta } from "../reference/MascotConcepts";
import { Chem } from "../Chem";
import { fontFamily } from "../fonts";
import {
  CHLORIDE_ION,
  CHLORINE_ATOM,
  COLOURS,
  LATTICE,
  SODIUM_ATOM,
  SODIUM_ION,
  Species,
  electronCount,
} from "../science/constants";
import { ChlorineFlask, Cl2Molecules, ReactionVessel, SaltCrystals, SodiumBlock } from "./Props";
import { KEYFRAMES } from "./frames";
import narration from "../../01-scripts/narration.json";

// ---------- layout ----------
type L = { tall: boolean; W: number; H: number; D: number; k: number; naX: number; clX: number; y: number };
const FOV = 28;
const layout = (W: number, H: number): L => {
  const tall = H > W;
  const D = tall ? 50 : 30;
  const k = H / 2 / Math.tan(((FOV / 2) * Math.PI) / 180) / D; // px per world unit at z = 0
  return tall ? { tall, W, H, D, k, naX: -3.9, clX: 3.0, y: 2.2 } : { tall, W, H, D, k, naX: -5.6, clX: 5.2, y: 1.0 };
};
const px = (l: L, x: number, y: number) => ({ left: l.W / 2 + x * l.k, top: l.H / 2 - y * l.k });

// ---------- science self-check for the transfer frames ----------
const IN_FLIGHT_TOTAL = electronCount(SODIUM_ATOM) - 1 + 1 + electronCount(CHLORINE_ATOM);
if (IN_FLIGHT_TOTAL !== 28) throw new Error("Electron count during transfer must be 28");

// ---------- overlay helpers ----------
const Lbl: React.FC<{
  l: L;
  x: number;
  y: number;
  title: React.ReactNode;
  sub?: React.ReactNode;
  stats?: React.ReactNode;
  colour?: string;
  size?: number;
}> = ({ l, x, y, title, sub, stats, colour = COLOURS.label, size = 1 }) => {
  const p = px(l, x, y);
  const s = (l.tall ? 1.05 : 1) * size;
  return (
    <div style={{ position: "absolute", left: p.left, top: p.top, transform: "translate(-50%, -50%)", textAlign: "center", whiteSpace: "nowrap" }}>
      <div style={{ fontSize: 40 * s, fontWeight: 700, color: colour }}>{title}</div>
      {sub ? <div style={{ fontSize: 26 * s, color: COLOURS.muted }}>{sub}</div> : null}
      {stats ? <div style={{ fontSize: 30 * s, fontWeight: 700, color: COLOURS.electron, marginTop: 4 }}>{stats}</div> : null}
    </div>
  );
};

const Card: React.FC<{ l: L; x: number; y: number; children: React.ReactNode; light?: boolean; width?: number }> = ({
  l,
  x,
  y,
  children,
  light,
  width,
}) => {
  const p = px(l, x, y);
  return (
    <div
      style={{
        position: "absolute",
        left: p.left,
        top: p.top,
        transform: "translate(-50%, -50%)",
        background: light ? "#f7f9ff" : "rgba(10,20,46,0.88)",
        color: light ? "#1d2340" : COLOURS.label,
        border: `2px solid ${light ? "#d5dcf0" : COLOURS.transferred}`,
        borderRadius: 22,
        padding: "18px 30px",
        textAlign: "center",
        width,
      }}
    >
      {children}
    </div>
  );
};

const lineText = (ids: string[]) => {
  const all = narration.scenes.flatMap((s) => s.lines);
  const ls = ids.map((id) => all.find((x) => x.id === id)!).filter(Boolean);
  return { bm: ls.map((x) => x.bm).join(" "), en: ls.map((x) => x.en).join(" ") };
};
// First subtitle cue of a line, split at punctuation like the real SRT (max chars per cue)
const firstCue = (text: string, max: number) => {
  if (text.length <= max) return text;
  const parts = text.split(/(?<=[,:;.?!])\s+/);
  let cue = "";
  for (const p of parts) {
    if ((cue + " " + p).trim().length > max && cue) break;
    cue = (cue + " " + p).trim();
  }
  return cue.length ? cue + " …" : text.slice(0, max) + " …";
};

// Subtitle placeholder + safe-zone guides (storyboard only).
const Subs: React.FC<{ l: L; ids: string[] }> = ({ l, ids }) => {
  if (!ids.length) return null;
  const full = lineText(ids);
  const bm = firstCue(full.bm, l.tall ? 34 : 60);
  const en = firstCue(full.en, l.tall ? 40 : 72);
  const top = l.tall ? l.H * 0.66 : l.H * 0.8;
  const width = l.tall ? l.W * 0.8 : l.W * 0.84;
  return (
    <div style={{ position: "absolute", left: (l.W - width) / 2 - (l.tall ? l.W * 0.04 : 0), top, width, textAlign: "center" }}>
      <span style={{ fontSize: l.tall ? 40 : 38, fontWeight: 700, background: "rgba(0,0,0,0.6)", padding: "4px 14px", lineHeight: 1.45, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
        {bm}
      </span>
      <br />
      <span style={{ fontSize: l.tall ? 32 : 30, color: "#ffe9a8", background: "rgba(0,0,0,0.6)", padding: "3px 12px", lineHeight: 1.6, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
        {en}
      </span>
    </div>
  );
};

const Guides: React.FC<{ l: L }> = ({ l }) =>
  l.tall ? (
    <>
      {/* areas usually covered by app buttons/captions in TikTok / Reels / Shorts */}
      <div style={{ position: "absolute", left: 0, top: 0, width: l.W, height: l.H * 0.1, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 14px, transparent 14px 28px)" }} />
      <div style={{ position: "absolute", left: 0, bottom: 0, width: l.W, height: l.H * 0.2, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 14px, transparent 14px 28px)" }} />
      <div style={{ position: "absolute", right: 0, top: l.H * 0.45, width: l.W * 0.13, height: l.H * 0.35, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 14px, transparent 14px 28px)" }} />
      <div style={{ position: "absolute", left: 24, bottom: 18, fontSize: 22, color: "rgba(255,255,255,0.35)" }}>zon UI aplikasi (app UI zone)</div>
    </>
  ) : null;

// ---------- 3D helpers ----------
const ROT: [number, number, number] = [-0.16, 0.2, 0];
const outerShell = (s: Species) => s.shells.length - 1;
const isNaValence = (p: ElectronPlacement) => p.shell === 2 && p.slot === "E";
const isClGap = (p: ElectronPlacement) => p.shell === 2 && p.slot === "W";

const Lights: React.FC = () => (
  <>
    <ambientLight intensity={0.45} />
    <pointLight position={[0, 8, 22]} intensity={420} />
    <pointLight position={[-14, -6, 10]} intensity={120} color="#6aa8ff" />
  </>
);

const Scene3D: React.FC<{ l: L; children: React.ReactNode; z?: number }> = ({ l, children, z }) => (
  <AbsoluteFill>
    <ThreeCanvas width={l.W} height={l.H} camera={{ fov: FOV, position: [0, 0, z ?? l.D], near: 0.1, far: 400 }}>
      <Lights />
      {children}
    </ThreeCanvas>
  </AbsoluteFill>
);

// gold arc from Na's valence position to Cl's gap
const arcPoint = (a: number[], b: number[], h: number, t: number): [number, number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t + Math.sin(Math.PI * t) * h,
  0,
];
const Arc: React.FC<{ a: number[]; b: number[]; h: number; upto: number }> = ({ a, b, h, upto }) => (
  <group>
    {Array.from({ length: 34 }, (_, i) => {
      const t = i / 33;
      const done = t <= upto;
      return (
        <mesh key={i} position={arcPoint(a, b, h, t)}>
          <sphereGeometry args={[done ? 0.05 : 0.03, 10, 10]} />
          <meshBasicMaterial color={COLOURS.transferred} transparent opacity={done ? 0.95 : 0.35} />
        </mesh>
      );
    })}
  </group>
);

// Chlorine's gap after arrival: its own W electron + the transferred one, drawn as a pair
const ArrivedPair: React.FC<{ clX: number; s: Species; ring: boolean }> = ({ clX, s, ring }) => {
  const r = shellRadius(s, outerShell(s));
  const sp = 0.17 / r;
  const at = (a: number): [number, number, number] => [clX + Math.cos(a) * r, Math.sin(a) * r, 0];
  return (
    <>
      <Electron3D position={at(Math.PI - sp)} />
      <Electron3D position={at(Math.PI + sp)} transferred={ring} />
    </>
  );
};

// Dashed outline = original atom size (so it is not mistaken for an extra shell)
const GhostRing: React.FC<{ x: number; r: number }> = ({ x, r }) => (
  <group position={[x, 0, 0]}>
    {Array.from({ length: 56 }, (_, i) => (
      <mesh key={i}>
        <ringGeometry args={[r - 0.03, r + 0.03, 6, 1, (i / 56) * Math.PI * 2, (Math.PI * 2) / 56 * 0.55]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
      </mesh>
    ))}
  </group>
);

const IonSphere: React.FC<{ na: boolean; x: number; y?: number; scale?: number }> = ({ na, x, y = 0, scale = 1 }) => {
  const rCl = 1.25 * 0.36 * 2.6 * scale;
  const r = na ? rCl * LATTICE.ionRadiusRatio : rCl;
  const c = na ? COLOURS.sodium : COLOURS.chlorine;
  return (
    <group position={[x, y, 0]}>
      <mesh>
        <sphereGeometry args={[r, 48, 48]} />
        <meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={0.25} roughness={0.3} clearcoat={0.8} />
      </mesh>
    </group>
  );
};

const FieldLines: React.FC<{ a: number; b: number }> = ({ a, b }) => (
  <group>
    {[-1.3, -0.65, 0, 0.65, 1.3].map((h, j) =>
      Array.from({ length: 15 }, (_, i) => {
        const t = (i + 1) / 16;
        return (
          <mesh key={`${j}-${i}`} position={[a + (b - a) * t, h * (1 - 0.45 * Math.sin(Math.PI * t)), 0]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color={COLOURS.transferred} />
          </mesh>
        );
      }),
    )}
  </group>
);

const STEP = [
  { id: "2A", bm: "Atom", en: "Atom" },
  { id: "3B", bm: "Pemindahan elektron", en: "Electron transfer" },
  { id: "4C", bm: "Ion", en: "Ions" },
  { id: "5A", bm: "Tarikan elektrostatik", en: "Electrostatic attraction" },
  { id: "6C", bm: "Kisi ionik", en: "Ionic lattice" },
];

// ---------- the frames ----------
const Frame: React.FC<{ id: string; l: L }> = ({ id, l }) => {
  const { naX, clX, y, tall } = l;
  const naR = SODIUM_ATOM.displayScale * WORLD_UNIT + 0.32;
  const clR = CHLORINE_ATOM.displayScale * WORLD_UNIT + 0.32;
  const top = tall ? 7.2 : 5.6; // label row (world y)
  const safety = (
    <div style={{ position: "absolute", left: tall ? 40 : 60, top: tall ? l.H * 0.115 : 50, fontSize: tall ? 26 : 24, color: "#ffd0b0", background: "rgba(120,40,10,0.55)", padding: "6px 14px", borderRadius: 10 }}>
      ⚠ Demonstrasi makmal sahaja – jangan cuba sendiri (Lab demonstration only – do not try this)
    </div>
  );
  const Na = (o: Partial<React.ComponentProps<typeof Atom3D>> = {}) => (
    <group position={[naX, y, 0]} rotation={ROT}>
      <Atom3D species={SODIUM_ATOM} {...o} />
    </group>
  );
  const Cl = (o: Partial<React.ComponentProps<typeof Atom3D>> = {}) => (
    <group position={[clX, y, 0]} rotation={ROT}>
      <Atom3D species={CHLORINE_ATOM} {...o} />
    </group>
  );
  const naLabel = <Lbl l={l} x={naX} y={top} title={<>Atom natrium, <Chem>Na</Chem></>} sub="(Sodium atom)" stats="11 p⁺ · 11 e⁻ · 2.8.1" />;
  const clLabel = <Lbl l={l} x={clX} y={top} title={<>Atom klorin, <Chem>Cl</Chem></>} sub="(Chlorine atom)" stats="17 p⁺ · 17 e⁻ · 2.8.7" />;

  switch (id) {
    case "1A":
      return (
        <>
          <Scene3D l={l}>
            <group position={[0, tall ? 1.5 : 0.6, 0]} scale={tall ? 1.7 : 2.0}>
              <SodiumBlock />
            </group>
          </Scene3D>
          <Lbl l={l} x={tall ? 0 : -6.5} y={tall ? 6.5 : 4.6} title={<>Natrium, <Chem>Na</Chem></>} sub="(Sodium) – logam reaktif" />
          {safety}
        </>
      );
    case "1B":
      return (
        <>
          <Scene3D l={l}>
            <group position={[tall ? 0 : -1.5, tall ? 1.4 : 0.6, 0]} scale={tall ? 1.6 : 1.7}>
              <ChlorineFlask />
            </group>
            <group position={tall ? [3.6, -2.8, 2] : [7.2, 1.4, 0]} scale={tall ? 1.3 : 1.6}>
              <mesh>
                <circleGeometry args={[1.45, 64]} />
                <meshBasicMaterial color="#0b1530" />
              </mesh>
              <mesh>
                <ringGeometry args={[1.45, 1.55, 64]} />
                <meshBasicMaterial color={COLOURS.transferred} />
              </mesh>
              <group position={[0, 0.3, 0.2]} scale={0.95}>
                <Cl2Molecules />
              </group>
            </group>
          </Scene3D>
          <Lbl l={l} x={tall ? 0 : -1.5} y={tall ? 7 : 5.4} title={<>Klorin, <Chem>Cl_2</Chem></>} sub="(Chlorine) – gas kuning kehijauan" />
          <Lbl l={l} x={tall ? 3.6 : 7.2} y={tall ? -5.5 : -1.6} size={0.65} title={<>molekul <Chem>Cl_2</Chem></>} sub="(Cl₂ molecules)" />
          {safety}
        </>
      );
    case "1C":
      return (
        <>
          <Scene3D l={l}>
            <group position={[0, tall ? 1.2 : 0.4, 0]} scale={tall ? 1.6 : 1.5}>
              <ReactionVessel />
            </group>
          </Scene3D>
          <Lbl l={l} x={0} y={tall ? 6.4 : 5.6} title={<>Natrium klorida, <Chem>NaCl</Chem></>} sub="(Sodium chloride) – garam meja" />
          {safety}
        </>
      );
    case "1D":
      return (
        <>
          <Scene3D l={l}>
            <group position={[tall ? -1.2 : -2.5, tall ? -0.6 : -0.6, 0]} scale={tall ? 1.4 : 1.5}>
              <SaltCrystals />
            </group>
            <group position={tall ? [1.6, 3.4, 2] : [3.2, 1.6, 2]} rotation={[0.1, -0.5, 0.25]} scale={tall ? 1.6 : 1.7}>
              <Kanta />
            </group>
            {[1, 2, 3].map((i) => (
              <mesh key={i} position={[tall ? -1.2 : -2.5, tall ? -0.6 : -0.6, -1]}>
                <ringGeometry args={[1.6 * i, 1.6 * i + 0.06, 96]} />
                <meshBasicMaterial color={COLOURS.electron} transparent opacity={0.5 / i} />
              </mesh>
            ))}
          </Scene3D>
          <div style={{ position: "absolute", ...px(l, tall ? 3.8 : 6.0, tall ? 6.4 : 5.2), fontSize: 110, fontWeight: 700, color: COLOURS.transferred }}>?</div>
          <Lbl l={l} x={0} y={tall ? -2.9 : -3.6} size={0.8} title="Zum masuk ke dunia zarah" sub="(Zooming into the particle world)" colour={COLOURS.electron} />
        </>
      );
    case "2A":
      return (
        <>
          <Scene3D l={l}>
            {Na()}
            <group position={[clX, y, 0]} rotation={ROT}>
              <Atom3D species={CHLORINE_ATOM} appear={0.98} showBoundary={false} pulse={0} />
            </group>
          </Scene3D>
          <AbsoluteFill style={{ background: `linear-gradient(90deg, transparent 52%, rgba(7,13,31,0.72) 60%)` }} />
          {naLabel}
        </>
      );
    case "2B":
      return (
        <>
          <Scene3D l={l}>
            {Na({ pulse: 4 })}
            <group position={[naX + 2.9 * Math.cos(0.2), y, 0.2]}>
              <Glow color={COLOURS.electron} size={2.2} opacity={0.9} />
            </group>
          </Scene3D>
          {naLabel}
          <Lbl l={l} x={naX + (tall ? 3.6 : 5.6)} y={y - (tall ? 4.2 : 0)} title="Elektron valens" sub="(Valence electron) – 1" colour={COLOURS.electron} size={0.85} />
        </>
      );
    case "2C":
      return (
        <>
          <Scene3D l={l}>
            {Na()}
            {Cl({ pulse: 3 })}
          </Scene3D>
          {naLabel}
          {clLabel}
          <Lbl l={l} x={clX} y={y - clR - (tall ? 1.3 : 1.0)} size={0.75} title="7 elektron valens" sub="(7 valence electrons)" colour={COLOURS.electron} />
        </>
      );
    case "2D":
      return (
        <>
          <Scene3D l={l}>
            {Na()}
            {Cl()}
            <group position={tall ? [0, -3.4, 3] : [0, -2.4, 3]} rotation={[0.1, 0.4, -0.2]} scale={tall ? 1.1 : 1.0}>
              <Kanta />
            </group>
          </Scene3D>
          <Card l={l} x={0} y={tall ? 7.6 : 5.9}>
            <div style={{ fontSize: tall ? 38 : 34, fontWeight: 700 }}>Model sahaja – elektron tidak beredar di gelang sebenar</div>
            <div style={{ fontSize: tall ? 26 : 24, color: COLOURS.muted }}>(A model only – electrons do not really travel on rings)</div>
            <div style={{ fontSize: tall ? 24 : 22, color: COLOURS.muted, marginTop: 6 }}>Saiz relatif – tidak mengikut skala sebenar (relative size, not to scale)</div>
          </Card>
        </>
      );
    case "3A":
      return (
        <>
          <Scene3D l={l} z={l.D * 0.62}>
            {Na()}
            <group position={[naX + 2.9 * Math.cos(0.2), y, 0.2]}>
              <Glow color={COLOURS.electron} size={2.6} opacity={1} />
            </group>
            {Cl({ appear: 1 })}
          </Scene3D>
          <Lbl l={l} x={tall ? -0.6 : -1.4} y={tall ? 6.2 : 4.4} title="Perhatikan elektron ini!" sub="(Watch this electron!)" colour={COLOURS.electron} size={0.9} />
        </>
      );
    case "3B":
    case "3C":
    case "3D": {
      const a = [naX + shellRadius(SODIUM_ATOM, 2), y];
      const b = [clX - shellRadius(CHLORINE_ATOM, 2), y];
      const flying = id === "3B";
      return (
        <>
          <Scene3D l={l} z={id === "3D" ? l.D * 0.8 : undefined}>
            <group position={[naX, y, 0]}>
              <Atom3D species={SODIUM_ATOM} hideElectron={isNaValence} />
            </group>
            <group position={[clX, y, 0]}>
              <Atom3D species={CHLORINE_ATOM} hideElectron={flying ? undefined : isClGap} />
            </group>
            <Arc a={a} b={b} h={tall ? 1.0 : 2.0} upto={flying ? 0.55 : 1} />
            {flying ? (
              <Electron3D position={arcPoint(a, b, tall ? 1.0 : 2.0, 0.55)} transferred scale={1.25} />
            ) : (
              <group position={[0, y, 0]}>
                <ArrivedPair clX={clX} s={CHLORINE_ATOM} ring />
              </group>
            )}
          </Scene3D>
          {id === "3B" ? (
            <Lbl l={l} x={0} y={tall ? 6.4 : 5.6} size={0.8} title="Na: 10 · dalam perjalanan: 1 · Cl: 17" sub="(electrons on screen: 28 in total)" colour={COLOURS.transferred} />
          ) : null}
          {id === "3C" ? (
            <Card l={l} x={0} y={tall ? 7.2 : 5.7}>
              <div style={{ fontSize: tall ? 46 : 44, fontWeight: 700, color: COLOURS.transferred }}>Pemindahan elektron</div>
              <div style={{ fontSize: tall ? 28 : 26, color: COLOURS.muted }}>(Electron transfer) – dipindahkan, bukan dikongsi</div>
            </Card>
          ) : null}
          {id === "3D" ? (
            <Card l={l} x={tall ? 0 : -3.5} y={tall ? 7.0 : 5.6}>
              <div style={{ fontSize: tall ? 34 : 32, fontWeight: 700 }}>Penanda emas = elektron yang sama</div>
              <div style={{ fontSize: tall ? 25 : 23, color: COLOURS.muted }}>(Gold marker = the same electron; all electrons are identical)</div>
            </Card>
          ) : null}
        </>
      );
    }
    case "3E":
    case "4D": {
      const ions = id === "4D";
      const d = tall ? 330 : 440;
      return (
        <>
          <Scene3D l={l}>
            {ions ? null : (
              <>
                {Na({ appear: 0.9 })}
                {Cl({ appear: 0.9 })}
              </>
            )}
          </Scene3D>
          <AbsoluteFill style={{ background: "rgba(7,13,31,0.55)" }} />
          <Card l={l} x={0} y={tall ? 3.4 : 0.9} light width={tall ? 900 : 1300}>
            <div style={{ display: "flex", flexDirection: tall ? "column" : "row", alignItems: "center", justifyContent: "center", gap: tall ? 10 : 50 }}>
              <div>
                <ShellDiagram species={ions ? SODIUM_ION : SODIUM_ATOM} size={d} shellStep={tall ? 42 : 54} highlightTransferred={false} />
                <div style={{ fontSize: 32, fontWeight: 700 }}>
                  {ions ? <Chem>[Na]^+</Chem> : "Na"} · {ions ? "2.8" : "2.8.1"}
                </div>
              </div>
              <div style={{ fontSize: 60, color: ions ? "#1d2340" : COLOURS.diagramNa, fontWeight: 700 }}>{ions ? "+" : "→"}</div>
              <div>
                <ShellDiagram species={ions ? CHLORIDE_ION : CHLORINE_ATOM} size={d} shellStep={tall ? 42 : 54} />
                <div style={{ fontSize: 32, fontWeight: 700 }}>
                  {ions ? <Chem>[Cl]^-</Chem> : "Cl"} · {ions ? "2.8.8" : "2.8.7"}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 26, marginTop: 8, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
              {ions ? (
                <b>Kedua-dua ion: susunan elektron oktet yang stabil (both ions: stable octet arrangement)</b>
              ) : (
                <>
                  <svg width={30} height={30}>
                    <DiagramMark x={15} y={15} origin="Na" s={11} />
                  </svg>
                  elektron natrium (sodium electron)
                  <svg width={30} height={30}>
                    <DiagramMark x={15} y={15} origin="Cl" s={11} />
                  </svg>
                  elektron klorin (chlorine electron)
                </>
              )}
            </div>
          </Card>
        </>
      );
    }
    case "4A":
    case "4B": {
      const na = id === "4A";
      const s = na ? SODIUM_ION : CHLORIDE_ION;
      const atomR = (na ? SODIUM_ATOM : CHLORINE_ATOM).displayScale * WORLD_UNIT + 0.32;
      const x = tall ? 0 : -3.2;
      return (
        <>
          <Scene3D l={l}>
            <group position={[x, y, 0]} rotation={ROT}>
              <GhostRing x={0} r={atomR} />
              <Atom3D species={s} />
            </group>
          </Scene3D>
          <Lbl
            l={l}
            x={x}
            y={tall ? 7.0 : 5.7}
            title={na ? <>Ion natrium, <Chem>Na^+</Chem></> : <>Ion klorida, <Chem>Cl^-</Chem></>}
            sub={na ? "(Sodium ion) – kation" : "(Chloride ion) – anion"}
            stats={na ? "11 p⁺ · 10 e⁻ · 2.8 · cas +1" : "17 p⁺ · 18 e⁻ · 2.8.8 · cas −1"}
            colour={na ? COLOURS.positive : COLOURS.negative}
          />
          <Card l={l} x={tall ? 0 : 6.2} y={tall ? -2.6 : 1.0}>
            <div style={{ fontSize: 24, color: COLOURS.muted }}>Persamaan setengah (half-equation)</div>
            <div style={{ fontSize: 46, fontWeight: 700, marginTop: 6 }}>
              {na ? (
                <>
                  <Chem>Na</Chem> → <Chem>Na^+</Chem> + <Chem>e^-</Chem>
                </>
              ) : (
                <>
                  <Chem>Cl</Chem> + <Chem>e^-</Chem> → <Chem>Cl^-</Chem>
                </>
              )}
            </div>
            <div style={{ fontSize: 22, color: COLOURS.muted, marginTop: 6 }}>
              {na ? "garis putih = saiz atom asal (white line = original atom size)" : "garis putih = saiz atom asal (white line = original atom size)"}
            </div>
          </Card>
        </>
      );
    }
    case "4C":
      return (
        <>
          <Scene3D l={l}>
            <group position={[naX, y, 0]} rotation={ROT}>
              <GhostRing x={0} r={naR} />
              <Atom3D species={SODIUM_ION} />
            </group>
            <group position={[clX, y, 0]} rotation={ROT}>
              <GhostRing x={0} r={clR} />
              <Atom3D species={CHLORIDE_ION} />
            </group>
          </Scene3D>
          <Lbl l={l} x={naX} y={top} title={<Chem>Na^+</Chem>} sub="mengecil (smaller)" colour={COLOURS.positive} />
          <Lbl l={l} x={clX} y={top} title={<Chem>Cl^-</Chem>} sub="membesar (larger)" colour={COLOURS.negative} />
          <Lbl l={l} x={0} y={y - (tall ? 4.6 : 4.2)} size={0.8} title="Bilangan proton tidak berubah" sub="(Number of protons does not change: 11 and 17)" />
        </>
      );
    case "5A":
    case "5B": {
      const a = tall ? -3.4 : -4.4;
      const b = tall ? 3.6 : 4.6;
      const rNa = SODIUM_ION.displayScale * WORLD_UNIT + 0.32;
      const rCl = CHLORIDE_ION.displayScale * WORLD_UNIT + 0.32;
      return (
        <>
          <Scene3D l={l}>
            <group position={[0, y, 0]} scale={tall ? 0.82 : 1}>
              <group position={[a, 0, 0]} rotation={ROT}>
                <Atom3D species={SODIUM_ION} markTransferred={false} />
              </group>
              <group position={[b, 0, 0]} rotation={ROT}>
                <Atom3D species={CHLORIDE_ION} markTransferred={false} />
              </group>
              <FieldLines a={a + rNa} b={b - rCl} />
            </group>
          </Scene3D>
          {id === "5A" ? (
            <Lbl l={l} x={0} y={tall ? 6.6 : 5.4} title="Saling menarik!" sub="(Attract each other)" colour={COLOURS.transferred} />
          ) : (
            <Card l={l} x={0} y={tall ? 7.2 : 5.6}>
              <div style={{ fontSize: tall ? 44 : 42, fontWeight: 700, color: COLOURS.transferred }}>Tarikan elektrostatik = Ikatan ion</div>
              <div style={{ fontSize: tall ? 26 : 24, color: COLOURS.muted }}>(Electrostatic attraction = Ionic bond)</div>
            </Card>
          )}
        </>
      );
    }
    case "5C":
      return (
        <>
          <Scene3D l={l}>
            <group position={[0, y * 0.8, 0]} rotation={[0.5, -0.6, 0]} scale={tall ? 2.4 : 2.1}>
              <Lattice3D n={3} highlightCentre dimOthers={0} outerFade={1} />
            </group>
          </Scene3D>
          <Lbl l={l} x={0} y={tall ? 6.8 : 5.6} title="Ke semua arah" sub="(In all directions)" colour={COLOURS.transferred} />
          <Lbl l={l} x={tall ? 0 : 7.0} y={tall ? -3.6 : -1.5} size={0.6} title="ion dipermudahkan sebagai sfera" sub="(ions simplified as spheres)" colour={COLOURS.muted} />
        </>
      );
    case "6A":
      return (
        <>
          <Scene3D l={l}>
            <group position={[tall ? -0.4 : -1.5, y, 0]}>
              <IonSphere na x={-1.6} />
              <IonSphere na={false} x={1.4} />
            </group>
            <group position={tall ? [2.8, -2.6, 3] : [5.6, -0.6, 3]} rotation={[0.1, -0.6, 0.15]} scale={1.3}>
              <Kanta />
            </group>
          </Scene3D>
          <Lbl l={l} x={tall ? -0.4 : -1.5} y={tall ? 6.0 : 5.0} title="Satu pasangan ion je? Bukan!" sub="(Just one ion pair? No!)" colour={COLOURS.transferred} size={0.9} />
        </>
      );
    case "6B":
      return (
        <>
          <Scene3D l={l}>
            <group position={[0, y * 0.9, 0]} rotation={[0.45, -0.65, 0]} scale={tall ? 1.5 : 1.45}>
              <Lattice3D n={5} outerFade={1} appear={(i, j, k) => (i + j + k <= 6 ? 1 : 0)} />
            </group>
          </Scene3D>
          <Lbl l={l} x={0} y={tall ? 7.2 : 5.8} size={0.85} title="Lebih sejuta trilion ion" sub="(More than a million trillion ions – repeating in 3D)" />
        </>
      );
    case "6C":
      return (
        <>
          <Scene3D l={l}>
            <group position={[0, y * 0.9, 0]} rotation={[0.45, -0.65, 0]} scale={tall ? 1.5 : 1.45}>
              <Lattice3D n={5} highlightCentre dimOthers={0.07} />
            </group>
          </Scene3D>
          <Card l={l} x={0} y={tall ? 7.3 : 5.8}>
            <div style={{ fontSize: tall ? 44 : 42, fontWeight: 700 }}>Kisi ionik</div>
            <div style={{ fontSize: tall ? 26 : 24, color: COLOURS.muted }}>(Ionic lattice) – setiap ion: 6 jiran bercas berlawanan</div>
          </Card>
        </>
      );
    case "6D":
      return (
        <>
          <Scene3D l={l}>
            <group position={[0, y * 0.9, 0]} rotation={[0.45, -0.65, 0]} scale={tall ? 1.15 : 1.05}>
              <Lattice3D n={7} outerFade={0.12} ionScale={0.9} />
            </group>
          </Scene3D>
          <Card l={l} x={0} y={tall ? 7.3 : 5.8}>
            <div style={{ fontSize: tall ? 46 : 44, fontWeight: 700 }}>
              <Chem>Na^+</Chem> : <Chem>Cl^-</Chem> = 1 : 1 → <span style={{ color: COLOURS.transferred }}>NaCl</span>
            </div>
            <div style={{ fontSize: tall ? 25 : 23, color: COLOURS.muted }}>(ratio in a giant lattice – not a molecule)</div>
          </Card>
        </>
      );
    case "7A": {
      // Same visuals as the scenes (thumbnails of the scene key frames), no new designs.
      const w = tall ? 420 : 330;
      return (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: tall ? "wrap" : "nowrap",
            alignContent: "center",
            alignItems: "center",
            justifyContent: "center",
            gap: tall ? 26 : 12,
            padding: tall ? "220px 60px 700px" : "0 0 190px",
          }}
        >
          {STEP.map((s, i) => (
            <React.Fragment key={s.id}>
              <div style={{ textAlign: "center", width: w }}>
                <Img
                  src={staticFile(`storyboard/kf/16x9/${s.id}.jpg`)}
                  style={{ width: w, height: (w * 9) / 16, objectFit: "cover", borderRadius: 14, border: `2px solid ${COLOURS.transferred}` }}
                />
                <div style={{ fontSize: tall ? 30 : 24, fontWeight: 700, marginTop: 4 }}>
                  {i + 1}. {s.bm}
                </div>
                <div style={{ fontSize: tall ? 21 : 17, color: COLOURS.muted }}>({s.en})</div>
              </div>
              {!tall && i < STEP.length - 1 ? <div style={{ fontSize: 40, color: COLOURS.transferred }}>→</div> : null}
            </React.Fragment>
          ))}
        </AbsoluteFill>
      );
    }
    case "7B":
      return (
        <>
          <Scene3D l={l}>
            <group position={[tall ? -1 : -2.5, tall ? -0.4 : -0.6, 0]} scale={1.5}>
              <SaltCrystals />
            </group>
            <group position={tall ? [1.8, 3.4, 2] : [3.6, 1.4, 2]} rotation={[0.05, -0.4, -0.1]} scale={1.6}>
              <Kanta />
            </group>
          </Scene3D>
          <Card l={l} x={0} y={tall ? 7.4 : 5.8}>
            <div style={{ fontSize: tall ? 46 : 44, fontWeight: 700 }}>Sebatian baharu, sifat baharu</div>
            <div style={{ fontSize: tall ? 26 : 24, color: COLOURS.muted }}>(New compound, new properties) – Itulah ikatan ion!</div>
          </Card>
        </>
      );
    case "END":
      return (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div style={{ fontSize: tall ? 80 : 90, fontWeight: 700 }}>Ikatan Ion</div>
          <div style={{ fontSize: tall ? 40 : 40, color: COLOURS.muted }}>(Ionic Bonding)</div>
          <div style={{ fontSize: tall ? 34 : 34, marginTop: 30, color: COLOURS.transferred }}>Kimia Tingkatan 4 KSSM</div>
          <div style={{ fontSize: tall ? 26 : 26, color: COLOURS.muted }}>(Form 4 KSSM Chemistry)</div>
        </AbsoluteFill>
      );
    default:
      throw new Error(`Unknown keyframe ${id}`);
  }
};

export const Keyframe: React.FC<{ id: string; guides?: boolean }> = ({ id, guides = true }) => {
  const { width, height } = useVideoConfig();
  const l = layout(width, height);
  const info = KEYFRAMES.find((k) => k.id === id);
  if (!info) throw new Error(`No keyframe info for ${id}`);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 40%, ${COLOURS.backgroundGlow} 0%, ${COLOURS.background} 75%)`,
        fontFamily,
        color: COLOURS.label,
      }}
    >
      <Frame id={id} l={l} />
      {id !== "END" ? <Subs l={l} ids={info.lines} /> : null}
      {guides ? <Guides l={l} /> : null}
    </AbsoluteFill>
  );
};
