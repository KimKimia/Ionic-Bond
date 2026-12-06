// Version B style frames (stills) for the owner's approval before any scene is produced.
import React from "react";
import { AbsoluteFill } from "remotion";
import { CHLORIDE_ION, CHLORINE_ATOM, LATTICE, SODIUM_ATOM } from "../science/constants";
import { electronPlacements, WORLD_UNIT } from "../components/Atom3D";
import { Chem } from "../Chem";
import { fontFamily } from "../fonts";
import { B, GlassElectron, Leader, ModelAtom, project, TableLattice, TableStage, TCam } from "./Tabletop";

const W = 1920;
const H = 1080;
const NA: [number, number, number] = [-4.4, 0, 0];
const CL: [number, number, number] = [4.4, 0, 0];
const HGT = 3.9;

const Title: React.FC<{ top: string; sub?: React.ReactNode }> = ({ top, sub }) => (
  <div style={{ position: "absolute", left: 80, top: 64, fontFamily, color: B.label }}>
    <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 3 }}>{top}</div>
    {sub ? <div style={{ fontSize: 24, color: B.muted, marginTop: 6 }}>{sub}</div> : null}
  </div>
);
const Tag: React.FC = () => (
  <div style={{ position: "absolute", right: 70, top: 70, fontFamily, color: B.muted, fontSize: 20, letterSpacing: 1 }}>Version B · style frame (not final)</div>
);

// museum-style caption under each model's stand
const Placard: React.FC<{ at: { left: number; top: number }; name: React.ReactNode; info: string }> = ({ at, name, info }) => (
  <div style={{ position: "absolute", left: at.left - 300, top: at.top + 18, width: 600, textAlign: "center", fontFamily, color: B.label }}>
    <div style={{ fontSize: 30, fontWeight: 600 }}>{name}</div>
    <div style={{ fontSize: 22, color: B.muted, marginTop: 2 }}>{info}</div>
  </div>
);

const add = (a: [number, number, number], b: [number, number, number]): [number, number, number] => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ---------------- Frame 1: meet the atoms (Scene 2) ----------------
const CAM1: TCam = { pos: [0, 5.6, 18.5], target: [0, 3.3, 0], fov: 32 };
export const StyleAtoms: React.FC = () => {
  const naOuter = electronPlacements(SODIUM_ATOM).find((p) => p.shell === 2)!;
  const naV = project(CAM1, W, H, add(add(NA, [0, HGT, 0]), naOuter.position));
  const naBase = project(CAM1, W, H, add(NA, [0, 0, 1.2]));
  const clBase = project(CAM1, W, H, add(CL, [0, 0, 1.2]));
  return (
    <AbsoluteFill style={{ background: B.bg }}>
      <TableStage c={CAM1} W={W} H={H}>
        <ModelAtom species={SODIUM_ATOM} position={NA} height={HGT} electronGlow={(p) => (p.shell === 2 ? 0.8 : 0)} shellGlow={[0, 0, 0.6]} />
        <ModelAtom species={CHLORINE_ATOM} position={CL} height={HGT} />
      </TableStage>
      <Title top="KENALI ATOM" sub="Meet the atoms" />
      <Leader from={naV} to={{ left: naV.left + 70, top: naV.top - 120 }} size={28}>
        <div>1 elektron valens</div>
        <div style={{ fontSize: 20, color: B.muted }}>(1 valence electron)</div>
      </Leader>
      <Placard at={naBase} name={<>Atom natrium, <Chem>Na</Chem></>} info="11 p⁺ · 11 e⁻ · 2.8.1" />
      <Placard at={clBase} name={<>Atom klorin, <Chem>Cl</Chem></>} info="17 p⁺ · 17 e⁻ · 2.8.7" />
      <Tag />
    </AbsoluteFill>
  );
};

// ---------------- Frame 2: electron transfer (Scene 3) ----------------
const CAM2: TCam = { pos: [0, 4.6, 16.5], target: [0, 3.9, 0], fov: 32 };
export const StyleTransfer: React.FC = () => {
  const naOuter = electronPlacements(SODIUM_ATOM).find((p) => p.shell === 2)!;
  const clGap = electronPlacements(CHLORIDE_ION).find((p) => p.origin === "Na")!;
  const a = add(add(NA, [0, HGT, 0]), naOuter.position);
  const b = add(add(CL, [0, HGT, 0]), clGap.position);
  const ctrl: [number, number, number] = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 2.6, 1.2];
  const bez = (t: number): [number, number, number] => [0, 1, 2].map((i) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * ctrl[i] + t * t * b[i]) as [number, number, number];
  const now = 0.56;
  const e = bez(now);
  const eP = project(CAM2, W, H, e);
  return (
    <AbsoluteFill style={{ background: B.bg }}>
      <TableStage c={CAM2} W={W} H={H}>
        <ModelAtom species={SODIUM_ATOM} position={NA} height={HGT} hideElectron={(p) => p.shell === 2} shellOpacity={[1, 1, 0.35]} />
        <ModelAtom species={CHLORINE_ATOM} position={CL} height={HGT} />
        {/* dotted gold path already travelled */}
        {Array.from({ length: 22 }, (_, i) => {
          const t = (i / 22) * now;
          return <GlassElectron key={i} position={bez(t)} scale={0.28} glow={0.2} />;
        })}
        <GlassElectron position={e} scale={1.35} glow={1} marker={1} />
      </TableStage>
      <Title top="PEMINDAHAN ELEKTRON" sub="Electron transfer · dipindahkan, bukan dikongsi" />
      <Leader from={eP} to={{ left: eP.left - 40, top: eP.top - 150 }} align="center" size={28}>
        <div>Penanda emas = elektron yang sama</div>
        <div style={{ fontSize: 20, color: B.muted }}>(gold marker = the same electron)</div>
      </Leader>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, textAlign: "center", fontFamily, color: B.label, fontSize: 26 }}>
        Na 10 e⁻ &nbsp;+&nbsp; 1 e⁻ bergerak &nbsp;+&nbsp; Cl 17 e⁻ &nbsp;=&nbsp; 28 e⁻
      </div>
      <Tag />
    </AbsoluteFill>
  );
};

// ---------------- Frame 3: ionic lattice (Scene 6) ----------------
const CAM3: TCam = { pos: [3.8, 9.0, 20.5], target: [0.9, 2.5, 0], fov: 30 };
const SP = 1.1; // lattice spacing (centre to centre)
const CLUSTER: [number, number, number] = [5.2, 2.8, 0.6];
export const StyleLattice: React.FC = () => {
  const rCl = SP * 0.5;
  const rNa = rCl * LATTICE.ionRadiusRatio;
  const ex = SP * 1.75; // exploded spacing so the centre ion can be seen
  const nb: [number, number, number][] = [
    [ex, 0, 0], [-ex, 0, 0], [0, ex, 0], [0, -ex, 0], [0, 0, ex], [0, 0, -ex],
  ];
  if (nb.length !== LATTICE.coordinationNumber) throw new Error("6 neighbours");
  const c = project(CAM3, W, H, CLUSTER);
  return (
    <AbsoluteFill style={{ background: B.bg }}>
      <TableStage c={CAM3} W={W} H={H}>
        <TableLattice n={5} spacing={SP} position={[-3.2, 0, -0.5]} rotY={0.62} />
        {/* exploded piece: one Na+ and its 6 Cl- neighbours */}
        <group position={CLUSTER} rotation={[0.25, 0.62, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[rNa, 40, 28]} />
            <meshPhysicalMaterial color={B.sodium} roughness={0.2} clearcoat={1} emissive={B.sodium} emissiveIntensity={0.35} />
          </mesh>
          {nb.map((p, i) => (
            <group key={i}>
              <mesh position={p} castShadow>
                <sphereGeometry args={[rCl, 40, 28]} />
                <meshPhysicalMaterial color={B.chlorine} roughness={0.2} clearcoat={1} />
              </mesh>
              {Array.from({ length: 7 }, (_, k) => {
                const f = (k + 1.5) / 9;
                return (
                  <mesh key={k} position={[p[0] * f, p[1] * f, p[2] * f]}>
                    <sphereGeometry args={[0.035, 10, 8]} />
                    <meshBasicMaterial color={B.gold} />
                  </mesh>
                );
              })}
            </group>
          ))}
        </group>
      </TableStage>
      <Title top="KEKISI ION" sub="Ionic lattice · tersusun berulang dalam 3 dimensi" />
      <Leader from={c} to={{ left: c.left + 60, top: c.top - 330 }} align="center" size={26}>
        <div>
          Setiap ion: <b>6</b> ion bercas berlawanan
        </div>
        <div style={{ fontSize: 19, color: B.muted }}>(each ion: 6 oppositely charged neighbours)</div>
      </Leader>
      <div style={{ position: "absolute", left: 80, bottom: 90, fontFamily, color: B.label, fontSize: 30, fontWeight: 600 }}>
        <Chem>Na^+</Chem> : <Chem>Cl^-</Chem> = 1 : 1 → <Chem>NaCl</Chem>
        <div style={{ fontSize: 20, color: B.muted, fontWeight: 500, marginTop: 6 }}>
          <span style={{ color: B.sodium }}>●</span> <Chem>Na^+</Chem> &nbsp; <span style={{ color: B.chlorine }}>●</span> <Chem>Cl^-</Chem> · tiada batang antara ion (no sticks between ions)
        </div>
      </div>
      <Tag />
    </AbsoluteFill>
  );
};
