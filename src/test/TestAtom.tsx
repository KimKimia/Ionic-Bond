// Stage 1 technical test: one 3D sodium atom (Bohr-style shells 2.8.1).
// Purpose: check visual quality and measure render speed on this machine.
// Electrons are drawn at fixed positions on shell rings (a diagram convention),
// NOT orbiting like planets.
import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily } from "../fonts";
import { COLOURS, SODIUM_ATOM, shellCounts } from "../science/constants";

const SHELL_RADII = [1.15, 1.95, 2.75];

const CameraRig: React.FC<{ frame: number; total: number }> = ({ frame, total }) => {
  const { camera } = useThree();
  const t = interpolate(frame, [0, total], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
  });
  const angle = interpolate(t, [0, 1], [-0.7, -0.28]);
  const dist = interpolate(t, [0, 1], [14, 11]);
  camera.position.set(1.4 + Math.sin(angle) * dist, 2.4 - t * 1.2, Math.cos(angle) * dist);
  camera.lookAt(1.4, 0, 0);
  return null;
};

const Glow: React.FC<{ color: string; size: number; opacity: number }> = ({ color, size, opacity }) => {
  // Soft additive halo used to make electrons and the nucleus glow.
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <sprite scale={[size, size, size]}>
      <spriteMaterial
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </sprite>
  );
};

const Electron: React.FC<{ position: [number, number, number]; pulse: number; appear: number }> = ({
  position,
  pulse,
  appear,
}) => (
  <group position={position} scale={appear}>
    <mesh>
      <sphereGeometry args={[0.13, 32, 32]} />
      <meshStandardMaterial
        color={COLOURS.electron}
        emissive={COLOURS.electron}
        emissiveIntensity={0.55}
        roughness={0.35}
      />
    </mesh>
    <Glow color={COLOURS.electron} size={0.7 + pulse * 0.12} opacity={0.6} />
  </group>
);

const Shell: React.FC<{ radius: number; appear: number }> = ({ radius, appear }) => (
  <mesh rotation={[0, 0, 0]}>
    <torusGeometry args={[radius, 0.018, 16, 200]} />
    <meshBasicMaterial color={COLOURS.shell} transparent opacity={0.55 * appear} />
  </mesh>
);

const SodiumAtom3D: React.FC<{ frame: number }> = ({ frame }) => {
  const shellAppear = (i: number) =>
    interpolate(frame, [10 + i * 12, 28 + i * 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const electronAppear = (i: number) =>
    interpolate(frame, [30 + i * 12, 42 + i * 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(2)),
    });
  const pulse = (Math.sin(frame / 9) + 1) / 2;

  return (
    <group position={[2.6, 0, 0]} rotation={[-0.12, 0, 0]}>
      {/* Nucleus: 11 protons (shown as one labelled core, as in KSSM diagrams) */}
      <mesh>
        <sphereGeometry args={[0.62, 64, 64]} />
        <meshPhysicalMaterial
          color={COLOURS.sodium}
          emissive={COLOURS.sodium}
          emissiveIntensity={0.35}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.15}
        />
      </mesh>
      <Glow color={COLOURS.sodium} size={2.4} opacity={0.45} />

      {shellCounts(SODIUM_ATOM).map((count, shellIndex) => {
        const r = SHELL_RADII[shellIndex];
        return (
          <group key={shellIndex}>
            <Shell radius={r} appear={shellAppear(shellIndex)} />
            {Array.from({ length: count }).map((_, e) => {
              // Evenly spaced fixed positions; single valence electron sits on the right.
              const a = (e / count) * Math.PI * 2 + (count === 2 ? Math.PI / 2 : count === 1 ? 0 : Math.PI / 8);
              return (
                <Electron
                  key={e}
                  position={[Math.cos(a) * r, Math.sin(a) * r, 0]}
                  pulse={pulse}
                  appear={electronAppear(shellIndex)}
                />
              );
            })}
          </group>
        );
      })}
    </group>
  );
};

const Label: React.FC<{
  frame: number;
  start: number;
  children: React.ReactNode;
  style: React.CSSProperties;
}> = ({ frame, start, children, style }) => {
  const o = interpolate(frame, [start, start + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [start, start + 15], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div style={{ position: "absolute", opacity: o, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};

export const TestAtom: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 45%, #13224a 0%, ${COLOURS.background} 70%)`,
        fontFamily,
      }}
    >
      <ThreeCanvas width={width} height={height} camera={{ fov: 35, near: 0.1, far: 100 }}>
        <CameraRig frame={frame} total={durationInFrames} />
        <ambientLight intensity={0.35} />
        <pointLight position={[6, 6, 8]} intensity={120} color="#ffffff" />
        <pointLight position={[-6, -3, 4]} intensity={40} color="#6aa8ff" />
        <SodiumAtom3D frame={frame} />
      </ThreeCanvas>

      <Label frame={frame} start={20} style={{ left: 120, top: 110, color: COLOURS.label }}>
        <div style={{ fontSize: 64, fontWeight: 700 }}>Atom Natrium</div>
        <div style={{ fontSize: 34, fontWeight: 500, opacity: 0.75 }}>(Sodium atom), Na</div>
      </Label>
      <Label frame={frame} start={75} style={{ left: 120, top: 300, color: COLOURS.label }}>
        <div style={{ fontSize: 30, fontWeight: 500, opacity: 0.75 }}>Susunan elektron</div>
        <div style={{ fontSize: 60, fontWeight: 700, color: COLOURS.electron }}>2.8.1</div>
      </Label>
      <Label frame={frame} start={100} style={{ left: 120, top: 450, color: COLOURS.label }}>
        <div style={{ fontSize: 30, fontWeight: 500, opacity: 0.75 }}>Proton: 11 · Elektron: 11</div>
      </Label>
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 30,
          color: "#ffffff55",
          fontSize: 22,
        }}
      >
        UJIAN TEKNIKAL / TECHNICAL TEST
      </div>
    </AbsoluteFill>
  );
};
