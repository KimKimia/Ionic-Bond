// Mascot concept renders (Stage 2 proposals - not final designs).
// Both are built only from simple 3D shapes so they can be animated reliably in code.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { RoundedBox } from "@react-three/drei";
import { Glow } from "../components/Glow";
import { fontFamily } from "../fonts";
import { COLOURS } from "../science/constants";

// Option A - "KANTA": a small floating magnifier robot. Its glass lens "zooms" from the
// everyday world (table salt) into the particle world. It observes; it never pushes electrons.
export const Kanta: React.FC<{ blink?: number; tilt?: number; face?: number }> = ({ blink = 1, tilt = 0, face = 1 }) => (
  <group rotation={[0, tilt, 0]}>
    {/* rim */}
    <mesh>
      <torusGeometry args={[1, 0.16, 32, 96]} />
      <meshPhysicalMaterial color="#ffb347" metalness={0.6} roughness={0.25} clearcoat={1} />
    </mesh>
    {/* glass */}
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.92, 0.92, 0.08, 64]} />
      <meshPhysicalMaterial color="#bfe9ff" transparent opacity={0.35} roughness={0.05} clearcoat={1} />
    </mesh>
    {/* eyes (light panels behind the glass) */}
    {[-0.32, 0.32].map((x) => (
      <group key={x} position={[x, 0.12, 0.06]}>
        <mesh scale={[face, Math.max(0.001, blink * face), face]}>
          <capsuleGeometry args={[0.1, 0.18, 8, 16]} />
          <meshStandardMaterial color="#ffffff" emissive={COLOURS.electron} emissiveIntensity={1.4} />
        </mesh>
      </group>
    ))}
    {/* smile */}
    <mesh position={[0, -0.22, 0.05]} rotation={[0, 0, Math.PI]} scale={Math.max(0.001, face)}>
      <torusGeometry args={[0.2, 0.035, 12, 32, Math.PI]} />
      <meshStandardMaterial color="#ffffff" emissive={COLOURS.electron} emissiveIntensity={1.2} />
    </mesh>
    {/* handle used as a little "tail" */}
    <mesh position={[0.95, -0.95, 0]} rotation={[0, 0, Math.PI / 4]}>
      <capsuleGeometry args={[0.12, 0.7, 8, 16]} />
      <meshPhysicalMaterial color="#ff7a59" roughness={0.35} clearcoat={0.8} />
    </mesh>
    {/* antenna */}
    <mesh position={[0, 1.3, 0]}>
      <cylinderGeometry args={[0.025, 0.025, 0.3, 12]} />
      <meshStandardMaterial color="#ffb347" />
    </mesh>
    <mesh position={[0, 1.5, 0]}>
      <sphereGeometry args={[0.09, 24, 24]} />
      <meshStandardMaterial color="#ffffff" emissive="#ffc94d" emissiveIntensity={1.5} />
    </mesh>
    <group position={[0, 1.5, 0]}>
      <Glow color="#ffc94d" size={0.6} opacity={0.6} />
    </group>
    {/* hover glow */}
    <group position={[0, -1.35, 0]}>
      <Glow color={COLOURS.electron} size={1.4} opacity={0.35} />
    </group>
  </group>
);

// Option B - "KIUB": a grain of table salt (a macroscopic crystal) as a character.
export const Kiub: React.FC = () => (
  <group rotation={[0.25, -0.6, 0]}>
    <RoundedBox args={[1.7, 1.7, 1.7]} radius={0.18} smoothness={6}>
      <meshPhysicalMaterial color="#f4f8ff" roughness={0.15} clearcoat={1} transparent opacity={0.92} />
    </RoundedBox>
    {[-0.35, 0.35].map((x) => (
      <mesh key={x} position={[x, 0.2, 0.86]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial color="#1d2340" />
      </mesh>
    ))}
    <mesh position={[0, -0.25, 0.86]} rotation={[0, 0, Math.PI]}>
      <torusGeometry args={[0.2, 0.04, 12, 32, Math.PI]} />
      <meshStandardMaterial color="#1d2340" />
    </mesh>
  </group>
);

const Card: React.FC<{ left: number; title: string; tag: string; lines: string[]; children: React.ReactNode }> = ({
  left,
  title,
  tag,
  lines,
  children,
}) => (
  <div style={{ position: "absolute", left, top: 110, width: 900, height: 930 }}>
    <div style={{ height: 520, borderRadius: 22, background: "#0b1530", border: "1px solid #24345f", overflow: "hidden" }}>
      {children}
    </div>
    <div style={{ marginTop: 20, fontSize: 40, fontWeight: 700 }}>
      {title} <span style={{ fontSize: 22, color: COLOURS.transferred, marginLeft: 10 }}>{tag}</span>
    </div>
    {lines.map((l) => (
      <div key={l} style={{ fontSize: 23, lineHeight: 1.5, color: COLOURS.label }}>
        • {l}
      </div>
    ))}
  </div>
);

export const MascotConcepts: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 35%, ${COLOURS.backgroundGlow} 0%, ${COLOURS.background} 75%)`,
      fontFamily,
      color: COLOURS.label,
    }}
  >
    <div style={{ position: "absolute", left: 48, top: 30, fontSize: 32, fontWeight: 700 }}>
      Cadangan maskot (konsep awal, bukan reka bentuk akhir)
    </div>
    <Card
      left={40}
      title="A · KANTA"
      tag="DISYORKAN / RECOMMENDED"
      lines={[
        "Robot kanta pembesar terapung – 'zum' dari garam meja ke dunia zarah.",
        "Personaliti: ingin tahu, mesra, sedikit kelakar.",
        "Hanya memerhati & menunjuk – tidak menolak elektron.",
        "Mudah dianimasikan dalam kod; jelas di 16:9 dan 9:16.",
      ]}
    >
      <ThreeCanvas width={900} height={520} camera={{ fov: 30, position: [0, 0.3, 8] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 5, 6]} intensity={160} />
        <pointLight position={[-5, -2, 4]} intensity={60} color="#6aa8ff" />
        <group position={[0, 0.1, 0]} rotation={[0.08, -0.35, 0.06]}>
          <Kanta />
        </group>
      </ThreeCanvas>
    </Card>
    <Card
      left={980}
      title="B · KIUB"
      tag="ALTERNATIF"
      lines={[
        "Sebutir garam (hablur kubus) yang hidup – terus kaitkan dengan NaCl.",
        "Personaliti: periang, sedikit 'drama'.",
        "Risiko: murid mungkin sangka satu kubus = satu molekul NaCl.",
        "Perlu label jelas: hablur ini mengandungi berbilion-bilion ion.",
      ]}
    >
      <ThreeCanvas width={900} height={520} camera={{ fov: 30, position: [0, 0.3, 8] }}>
        <ambientLight intensity={0.55} />
        <pointLight position={[4, 5, 6]} intensity={160} />
        <pointLight position={[-5, -2, 4]} intensity={60} color="#6aa8ff" />
        <Kiub />
      </ThreeCanvas>
    </Card>
  </AbsoluteFill>
);
