// Rock-salt (NaCl) ionic lattice.
// - Na+ and Cl- alternate on a simple cubic grid: every ion has 6 oppositely charged nearest neighbours.
// - Ion size ratio Na+ : Cl- = 102 : 181 (Shannon). Ions are drawn smaller than touching ("expanded view")
//   so the inside of the lattice stays visible.
// - NO sticks between ions (sticks suggest covalent bonds). Attraction is shown only as optional
//   dotted lines from one highlighted ion to its 6 neighbours.
// - Outer layer fades out to suggest the lattice continues in all directions.
import React from "react";
import { COLOURS, LATTICE } from "../science/constants";
import { Glow } from "./Glow";

export type Lattice3DProps = {
  n?: number; // ions per edge (odd, so there is a central ion)
  spacing?: number; // distance between neighbouring ion centres
  highlightCentre?: boolean;
  outerFade?: number; // opacity of the outermost layer
  dimOthers?: number; // when highlighting: opacity of ions that are not the centre or its 6 neighbours
  ionScale?: number; // 1 = expanded view default
  appear?: (i: number, j: number, k: number) => number; // per-ion 0..1, for build-up animations
  highlight?: number; // 0..1 animated version of highlightCentre (overrides it when given)
};

export const Lattice3D: React.FC<Lattice3DProps> = ({
  n = 5,
  spacing = 1.25,
  highlightCentre = false,
  outerFade = 0.18,
  dimOthers = 0.06,
  ionScale = 1,
  appear,
  highlight,
}) => {
  const hl = highlight ?? (highlightCentre ? 1 : 0);
  highlightCentre = hl > 0.001;
  const half = (n - 1) / 2;
  const rCl = spacing * 0.36 * ionScale;
  const rNa = rCl * LATTICE.ionRadiusRatio;
  const ions: React.ReactNode[] = [];
  const centre = [half, half, half];

  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      for (let k = 0; k < n; k++) {
        // parity measured from the centre, so the central ion is always Na+
        const isNa = Math.abs(i + j + k - 3 * half) % 2 === 0;
        const outer = [i, j, k].some((v) => v === 0 || v === n - 1);
        const a = appear ? appear(i, j, k) : 1;
        if (a <= 0) continue;
        const isCentre = i === centre[0] && j === centre[1] && k === centre[2];
        const isNeighbour =
          Math.abs(i - centre[0]) + Math.abs(j - centre[1]) + Math.abs(k - centre[2]) === 1;
        const base = outer ? outerFade : 1;
        const opacity =
          highlightCentre && !isCentre && !isNeighbour
            ? base + (dimOthers - base) * hl
            : highlightCentre && isNeighbour
              ? base + (1 - base) * hl
              : base;
        const colour = isNa ? COLOURS.sodium : COLOURS.chlorine;
        ions.push(
          <group key={`${i}-${j}-${k}`} position={[(i - half) * spacing, (j - half) * spacing, (k - half) * spacing]} scale={a}>
            <mesh>
              <sphereGeometry args={[isNa ? rNa : rCl, 40, 40]} />
              <meshPhysicalMaterial
                color={colour}
                emissive={colour}
                emissiveIntensity={isCentre && highlightCentre ? 0.22 + 0.38 * hl : 0.22}
                roughness={0.3}
                clearcoat={0.8}
                transparent={opacity < 1}
                opacity={opacity}
                depthWrite={opacity >= 1}
              />
            </mesh>
            {isCentre && highlightCentre ? <Glow color={colour} size={rCl * 4} opacity={0.5 * hl} /> : null}
          </group>,
        );
      }

  // Dotted attraction lines: highlighted centre ion -> its 6 nearest neighbours
  const dots: React.ReactNode[] = [];
  if (highlightCentre) {
    const dirs = [
      [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
    ];
    dirs.forEach((d, di) => {
      for (let s = 1; s <= 5; s++) {
        const t = s / 6;
        if (t > hl * 1.2) continue; // dots grow outwards from the centre ion
        dots.push(
          <mesh key={`${di}-${s}`} position={[d[0] * spacing * t, d[1] * spacing * t, d[2] * spacing * t]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color={COLOURS.transferred} />
          </mesh>,
        );
      }
    });
  }

  return (
    <group>
      {ions}
      {dots}
    </group>
  );
};

// Self-check helper used by the continuity sheet: count neighbours of the central ion.
export const centralCoordination = (n: number) => {
  const h = (n - 1) / 2;
  let count = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      for (let k = 0; k < n; k++) {
        const dist = Math.abs(i - h) + Math.abs(j - h) + Math.abs(k - h);
        const opposite = Math.abs(i + j + k - 3 * h) % 2 === 1; // centre is Na+, so odd parity = Cl-
        if (dist === 1 && opposite) count++;
      }
  return count;
};
