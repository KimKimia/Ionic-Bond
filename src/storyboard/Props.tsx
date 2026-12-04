// Macroscopic props for Scene 1 and the recap (stylised, original designs).
import React from "react";
import { RoundedBox } from "@react-three/drei";
import { Glow } from "../components/Glow";

// Freshly cut sodium: dull grey-white tarnished outside, shiny silver cut face.
export const SodiumBlock: React.FC = () => (
  <group rotation={[0.35, -0.6, 0]}>
    <RoundedBox args={[2.6, 1.4, 1.6]} radius={0.12} smoothness={4}>
      <meshStandardMaterial color="#b9bdc4" roughness={0.75} metalness={0.2} />
    </RoundedBox>
    {/* cut face */}
    <mesh position={[1.31, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[1.45, 1.2]} />
      <meshStandardMaterial color="#eef2f8" emissive="#aab4c6" emissiveIntensity={0.35} metalness={0.35} roughness={0.18} />
    </mesh>
    {/* white tile */}
    <mesh position={[0, -0.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[6, 4.2]} />
      <meshStandardMaterial color="#f2f4f8" roughness={0.6} />
    </mesh>
  </group>
);

// Sealed round-bottom flask containing yellow-green chlorine gas (Cl2).
export const ChlorineFlask: React.FC<{ molecules?: boolean }> = ({ molecules = false }) => (
  <group>
    <mesh position={[0, -0.4, 0]}>
      <sphereGeometry args={[1.75, 64, 64]} />
      <meshPhysicalMaterial color="#e8f4ff" transparent opacity={0.22} roughness={0.05} clearcoat={1} depthWrite={false} />
    </mesh>
    <mesh position={[0, -0.4, 0]}>
      <sphereGeometry args={[1.62, 48, 48]} />
      <meshStandardMaterial color="#dcf26b" emissive="#b8d84a" emissiveIntensity={0.25} transparent opacity={0.45} depthWrite={false} />
    </mesh>
    <mesh position={[0, 1.75, 0]}>
      <cylinderGeometry args={[0.42, 0.42, 1.6, 40, 1, true]} />
      <meshPhysicalMaterial color="#e8f4ff" transparent opacity={0.25} roughness={0.05} depthWrite={false} />
    </mesh>
    <mesh position={[0, 2.62, 0]}>
      <cylinderGeometry args={[0.48, 0.4, 0.4, 32]} />
      <meshStandardMaterial color="#2b2f3a" roughness={0.6} />
    </mesh>
    {molecules ? <Cl2Molecules /> : null}
  </group>
);

// Small cubic salt crystals (macroscopic grains).
const GRAINS: [number, number, number, number, number][] = [
  [0, 0, 0, 0.9, 0.3],
  [1.0, -0.15, 0.4, 0.7, 0.9],
  [-1.05, -0.2, 0.3, 0.75, 1.6],
  [0.45, 0.62, -0.2, 0.6, 2.2],
  [-0.45, 0.55, 0.5, 0.55, 0.6],
  [0.2, -0.3, 1.1, 0.6, 1.1],
  [-0.2, -0.32, -0.9, 0.65, 2.8],
];
export const SaltCrystals: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <group scale={scale}>
    {GRAINS.map(([x, y, z, s, r], i) => (
      <RoundedBox key={i} args={[s, s, s]} radius={0.05} smoothness={3} position={[x, y, z]} rotation={[r * 0.3, r, r * 0.2]}>
        <meshPhysicalMaterial color="#f7faff" roughness={0.2} clearcoat={1} transparent opacity={0.93} />
      </RoundedBox>
    ))}
  </group>
);

// Sealed reaction vessel with a stylised yellow flash (sodium burns with a yellow-orange flame).
export const ReactionVessel: React.FC<{ flash?: number; crystals?: number; gas?: number }> = ({ flash = 1, crystals = 1, gas = 1 }) => (
  <group>
    <mesh>
      <cylinderGeometry args={[1.6, 1.6, 3.2, 64, 1, true]} />
      <meshPhysicalMaterial color="#e8f4ff" transparent opacity={0.18} roughness={0.05} side={2} depthWrite={false} />
    </mesh>
    <mesh position={[0, 1.65, 0]}>
      <cylinderGeometry args={[1.7, 1.7, 0.18, 64]} />
      <meshStandardMaterial color="#2b2f3a" />
    </mesh>
    <mesh position={[0, -0.2, 0]}>
      <sphereGeometry args={[1.25, 48, 48]} />
      <meshStandardMaterial color="#c9e95b" transparent opacity={0.25 * gas} depthWrite={false} />
    </mesh>
    {flash > 0.001 ? (
      <group position={[0, -0.6, 0]}>
        <Glow color="#ffd34d" size={3.6 * flash} opacity={0.9 * Math.min(1, flash)} />
        <Glow color="#ff9a3c" size={2.0 * flash} opacity={0.9 * Math.min(1, flash)} />
      </group>
    ) : null}
    {crystals > 0.001 ? (
      <group position={[0, -1.35, 0]}>
        <SaltCrystals scale={0.45 * crystals} />
      </group>
    ) : null}
  </group>
);

// Cl2 molecules: two chlorine atoms joined (a molecule, not single Cl atoms)
export const Cl2Molecules: React.FC = () => (
  <group>
    {[
      [-0.6, -0.1, 0.0, 0.4],
      [0.5, -0.7, 0.1, 1.2],
      [0.2, 0.5, 0.2, 2.1],
      [-0.4, -0.95, 0.0, 0.9],
      [0.85, 0.15, -0.1, 2.6],
      [-0.75, 0.6, 0.1, 1.7],
    ].map(([x, y, z, r], i) => (
      <group key={i} position={[x, y, z]} rotation={[0, 0, r]}>
        {[-0.13, 0.13].map((dx) => (
          <mesh key={dx} position={[dx, 0, 0]}>
            <sphereGeometry args={[0.17, 24, 24]} />
            <meshStandardMaterial color="#3ddc97" emissive="#3ddc97" emissiveIntensity={0.3} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);
