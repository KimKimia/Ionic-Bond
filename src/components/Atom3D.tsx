// 3D atom / ion model built ONLY from src/science/constants.ts.
// - Bohr-style shell rings are an educational representation, not real orbits:
//   electrons sit at fixed diagram positions (pairs at N/E/S/W like the KSSM diagrams).
// - The translucent sphere shows the relative SIZE of the particle.
// - The nucleus never changes size: proton number does not change when ions form.
import React, { useMemo } from "react";
import * as THREE from "three";
import { COLOURS, Origin, Slot, Species } from "../science/constants";
import { Glow } from "./Glow";
import { fontFamily, useFontsReady } from "../fonts";

export const WORLD_UNIT = 2.9; // outer-shell radius of the sodium atom in world units
export const ELECTRON_RADIUS = 0.13;
const NUCLEUS_RADIUS: Record<string, number> = { Na: 0.42, Cl: 0.46 };
const SLOT_ANGLE: Record<Slot, number> = { E: 0, N: Math.PI / 2, W: Math.PI, S: (3 * Math.PI) / 2 };

export type ElectronPlacement = {
  shell: number;
  slot: Slot;
  indexInSlot: number;
  origin: Origin;
  position: [number, number, number];
};

export const shellRadius = (s: Species, shell: number) =>
  ((shell + 1) / s.shells.length) * s.displayScale * WORLD_UNIT;

// Positions of every electron (used by scenes to animate a specific electron).
// sizeMul scales shell radii only (used for the atom -> ion size morph); nucleus and electrons keep their size.
export const electronPlacements = (s: Species, sizeMul = 1): ElectronPlacement[] => {
  const out: ElectronPlacement[] = [];
  s.shells.forEach((layout, shell) => {
    const r = shellRadius(s, shell) * sizeMul;
    (Object.keys(layout) as Slot[]).forEach((slot) => {
      const list = layout[slot] ?? [];
      const spread = 0.17 / r; // constant gap between the two electrons of a pair
      list.forEach((origin, i) => {
        const a = SLOT_ANGLE[slot] + (list.length === 2 ? (i === 0 ? -spread : spread) : 0);
        out.push({ shell, slot, indexInSlot: i, origin, position: [Math.cos(a) * r, Math.sin(a) * r, 0] });
      });
    });
  });
  return out;
};

const textTexture = (text: string, color: string, px = 96, weight = 700) => {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `${weight} ${px}px ${fontFamily}`;
  g.fillText(text, 128, 136);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
};

export const TextSprite: React.FC<{
  text: string;
  color?: string;
  size: number;
  position?: [number, number, number];
  opacity?: number;
}> = ({ text, color = COLOURS.label, size, position = [0, 0, 0], opacity = 1 }) => {
  const ready = useFontsReady();
  const map = useMemo(() => textTexture(text, color), [text, color, ready]);
  return (
    <sprite position={position} scale={[size, size, size]}>
      <spriteMaterial map={map} transparent opacity={opacity} depthWrite={false} />
    </sprite>
  );
};

export const Electron3D: React.FC<{
  position: [number, number, number];
  transferred?: boolean;
  scale?: number;
  pulse?: number;
  glow?: number;
}> = ({ position, transferred = false, scale = 1, pulse = 0, glow = 0 }) => (
  <group position={position} scale={scale}>
    <mesh>
      <sphereGeometry args={[ELECTRON_RADIUS, 32, 32]} />
      <meshStandardMaterial
        color={COLOURS.electron}
        emissive={COLOURS.electron}
        emissiveIntensity={0.55}
        roughness={0.35}
      />
    </mesh>
    <Glow color={COLOURS.electron} size={0.7 + pulse * 0.1} opacity={0.6} />
    {glow > 0.001 ? <Glow color={COLOURS.electron} size={0.9 + glow * 1.0} opacity={0.7 * Math.min(1, glow)} /> : null}
    {transferred ? (
      <>
        <mesh>
          <torusGeometry args={[ELECTRON_RADIUS * 1.9, 0.022, 12, 48]} />
          <meshBasicMaterial color={COLOURS.transferred} />
        </mesh>
        <Glow color={COLOURS.transferred} size={1.0} opacity={0.45} />
      </>
    ) : null}
  </group>
);

export type Atom3DProps = {
  species: Species;
  position?: [number, number, number];
  showBoundary?: boolean;
  showShells?: boolean;
  showChargeBadge?: boolean;
  markTransferred?: boolean; // gold ring on the electron that came from sodium (in Cl-)
  hideElectron?: (p: ElectronPlacement) => boolean; // scenes animate some electrons separately
  appear?: number; // 0..1 overall fade/scale-in
  pulse?: number;
  // ---- animation controls used by the scenes ----
  sizeMul?: number; // scales shells + boundary only (nucleus/electrons unchanged)
  boundaryR?: number; // override of the boundary sphere radius (atom -> ion morph)
  shellOpacity?: number[]; // per-shell ring opacity factor 0..1
  shellGlow?: number[]; // per-shell extra brightness 0..1 (e.g. when the arrangement is spoken)
  electronAppear?: (p: ElectronPlacement, i: number) => number; // per-electron 0..1 (scale-in)
  electronGlow?: (p: ElectronPlacement, i: number) => number; // per-electron highlight 0..1
  badgeOpacity?: number;
  nucleusGlow?: number;
};

export const Atom3D: React.FC<Atom3DProps> = ({
  species,
  position = [0, 0, 0],
  showBoundary = true,
  showShells = true,
  showChargeBadge = true,
  markTransferred = true,
  hideElectron,
  appear = 1,
  pulse = 0,
  sizeMul = 1,
  boundaryR,
  shellOpacity,
  shellGlow,
  electronAppear,
  electronGlow,
  badgeOpacity = 1,
  nucleusGlow = 0,
}) => {
  const element = species.id.startsWith("Na") ? "Na" : "Cl";
  const colour = element === "Na" ? COLOURS.sodium : COLOURS.chlorine;
  const R = species.displayScale * WORLD_UNIT * sizeMul;
  const BR = boundaryR ?? R + 0.32;
  const placements = electronPlacements(species, sizeMul);

  return (
    <group position={position} scale={appear}>
      {/* Nucleus: same size for atom and ion (protons unchanged) */}
      <mesh>
        <sphereGeometry args={[NUCLEUS_RADIUS[element], 64, 64]} />
        <meshPhysicalMaterial
          color={colour}
          emissive={colour}
          emissiveIntensity={0.35}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.15}
        />
      </mesh>
      <Glow color={colour} size={NUCLEUS_RADIUS[element] * 3.6} opacity={0.4} />
      {nucleusGlow > 0.001 ? <Glow color="#ffffff" size={NUCLEUS_RADIUS[element] * (4 + 3 * nucleusGlow)} opacity={0.55 * Math.min(1, nucleusGlow)} /> : null}
      <TextSprite text={element} size={1.0} position={[0, 0, NUCLEUS_RADIUS[element] + 0.05]} />

      {showShells
        ? species.shells.map((_, i) => {
            const so = shellOpacity?.[i] ?? 1;
            const sg = shellGlow?.[i] ?? 0;
            if (so <= 0.001) return null;
            return (
              <mesh key={i}>
                <torusGeometry args={[shellRadius(species, i) * sizeMul, 0.018 + 0.03 * sg, 16, 220]} />
                <meshBasicMaterial color={sg > 0.01 ? "#d6ecff" : COLOURS.shell} transparent opacity={Math.min(1, (0.55 + 0.45 * sg) * so)} />
              </mesh>
            );
          })
        : null}

      {placements.map((p, i) => {
        if (hideElectron?.(p)) return null;
        const a = electronAppear ? electronAppear(p, i) : 1;
        if (a <= 0.001) return null;
        return (
          <Electron3D
            key={i}
            position={p.position}
            pulse={pulse}
            scale={a}
            glow={electronGlow ? electronGlow(p, i) : 0}
            transferred={markTransferred && species.id === "Cl-" && p.origin === "Na"}
          />
        );
      })}

      {/* Relative size: soft translucent boundary */}
      {showBoundary ? (
        <mesh>
          <sphereGeometry args={[BR, 64, 64]} />
          <meshPhysicalMaterial
            color={colour}
            transparent
            opacity={0.07}
            roughness={0.1}
            transmission={0}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ) : null}

      {showChargeBadge && species.charge !== 0 && badgeOpacity > 0.001 ? (
        <TextSprite
          text={species.charge > 0 ? "+" : "−"}
          color={species.charge > 0 ? COLOURS.positive : COLOURS.negative}
          size={1.6}
          position={[BR * 0.75, BR * 0.75, 0.2]}
          opacity={badgeOpacity}
        />
      ) : null}
    </group>
  );
};
