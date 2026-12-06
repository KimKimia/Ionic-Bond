// Version B: the NaCl lattice model used in Scenes 5–6. Always a 7 x 7 x 7 grid whose CENTRE stays fixed in space
// (so the ion pair from Scene 5 never jumps while the lattice is built around it); ions are revealed with `appear`.
// The model sits on a walnut-and-brass stand like the atom models. Ions are drawn smaller than touching
// ("expanded view") so the centre ion and its neighbours stay visible. No sticks between ions: attraction only.
import React from "react";
import { LATTICE } from "../science/constants";
import { B } from "./Tabletop";

export const LAT_N = 7;
export const LAT_S = 1.0; // centre-to-centre spacing (world units)
export const LAT_ION_SCALE = 0.75;
export const LAT_R_CL = LAT_S * 0.5 * LAT_ION_SCALE;
export const LAT_R_NA = LAT_R_CL * LATTICE.ionRadiusRatio;
export const LAT_CENTRE: [number, number, number] = [0, 3.5, 0]; // a 7-layer lattice then just reaches the table
export const LAT_ROT0 = 0.6;

const H = (LAT_N - 1) / 2;
export const latLocal = (i: number, j: number, k: number): [number, number, number] => [(i - H) * LAT_S, (j - H) * LAT_S, (k - H) * LAT_S];
export const latIsNa = (i: number, j: number, k: number) => Math.abs(i + j + k - 3 * H) % 2 === 0; // centre ion is Na+
export const manh = (i: number, j: number, k: number) => Math.abs(i - H) + Math.abs(j - H) + Math.abs(k - H);
export const cheb = (i: number, j: number, k: number) => Math.max(Math.abs(i - H), Math.abs(j - H), Math.abs(k - H));
// the ion pair kept from Scene 5: the centre Na+ and its +x Cl- neighbour
export const isPair = (i: number, j: number, k: number) => j === H && k === H && (i === H || i === H + 1);
// world position of a lattice site for a given rotation about the vertical axis
export const latWorld = (i: number, j: number, k: number, rotY: number): [number, number, number] => {
  const [x, y, z] = latLocal(i, j, k);
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  return [LAT_CENTRE[0] + c * x + s * z, LAT_CENTRE[1] + y, LAT_CENTRE[2] - s * x + c * z];
};

export const LatticeB: React.FC<{
  rotY: number;
  appear: (i: number, j: number, k: number) => number;
  highlight?: number; // glow the centre ion + its 6 neighbours, dim the rest
  opacityOf?: (i: number, j: number, k: number) => number;
  stand?: number; // 0..1: the stand grows up from the table
  rodTop?: number; // height the brass rod reaches (bottom of the lowest ion it holds)
}> = ({ rotY, appear, highlight = 0, opacityOf, stand = 1, rodTop = LAT_CENTRE[1] - LAT_S }) => {
  const items: React.ReactNode[] = [];
  for (let i = 0; i < LAT_N; i++)
    for (let j = 0; j < LAT_N; j++)
      for (let k = 0; k < LAT_N; k++) {
        const a = appear(i, j, k);
        if (a <= 0.001) continue;
        const na = latIsNa(i, j, k);
        const m = manh(i, j, k);
        const lit = m <= 1;
        const op = (lit ? 1 : 1 - 0.88 * highlight) * (opacityOf ? opacityOf(i, j, k) : 1);
        if (op <= 0.01) continue;
        const col = na ? B.sodium : B.chlorine;
        items.push(
          <mesh key={`${i}-${j}-${k}`} position={latLocal(i, j, k)} scale={a} castShadow={op > 0.6} receiveShadow>
            <sphereGeometry args={[na ? LAT_R_NA : LAT_R_CL, 36, 24]} />
            <meshPhysicalMaterial
              color={col}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.1}
              emissive={col}
              emissiveIntensity={0.06 + (lit ? 0.4 * highlight : 0)}
              transparent={op < 1}
              opacity={op}
              depthWrite={op > 0.6}
            />
          </mesh>,
        );
      }
  return (
    <group>
      {stand > 0.001 ? (
        <group position={[LAT_CENTRE[0], 0, LAT_CENTRE[2]]} scale={[1, stand, 1]}>
          <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.0, 1.1, 0.18, 48]} />
            <meshPhysicalMaterial color="#2a1a10" roughness={0.35} clearcoat={0.8} />
          </mesh>
          <mesh position={[0, rodTop / 2 + 0.05, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.06, rodTop - 0.1, 16]} />
            <meshPhysicalMaterial color="#c9a25a" metalness={1} roughness={0.3} />
          </mesh>
        </group>
      ) : null}
      <group position={LAT_CENTRE} rotation={[0, rotY, 0]}>
        {items}
      </group>
    </group>
  );
};

// dotted gold lines from the centre ion to its 6 neighbours (the attraction acts in all directions)
export const SixLines: React.FC<{ rotY: number; o: number }> = ({ rotY, o }) =>
  o <= 0.01 ? null : (
    <group position={LAT_CENTRE} rotation={[0, rotY, 0]}>
      {(
        [
          [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
        ] as [number, number, number][]
      ).map((d, n) =>
        Array.from({ length: 5 }, (_, q) => {
          const f = (q + 1.2) / 6.4;
          return (
            <mesh key={`${n}-${q}`} position={[d[0] * LAT_S * f, d[1] * LAT_S * f, d[2] * LAT_S * f]}>
              <sphereGeometry args={[0.03, 10, 8]} />
              <meshBasicMaterial color={B.gold} transparent opacity={o} />
            </mesh>
          );
        }),
      )}
    </group>
  );
