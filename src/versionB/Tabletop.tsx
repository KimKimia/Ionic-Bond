// Version B "tabletop" look (inspired by the owner's reference video 3: physical models on a dark
// wooden table, warm studio light, thin white leader-line labels). Same science code as Version A:
// electron positions come from electronPlacements(), sizes from displayScale, lattice from LATTICE.
import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { COLOURS, LATTICE, Species } from "../science/constants";
import { ELECTRON_RADIUS, ElectronPlacement, electronPlacements, shellRadius, TextSprite, WORLD_UNIT } from "../components/Atom3D";
import { fontFamily } from "../fonts";

// ---- palette (Version B) ------------------------------------------------------------------------
export const B = {
  bg: "#0b0806",
  sodium: "#c9a2ff", // keeps Version A's colour identity (purple Na, green Cl) as glossy ceramic
  chlorine: "#45d69a",
  electron: COLOURS.electron,
  gold: COLOURS.transferred,
  wire: "#d9dde3",
  label: "#f5f3ee",
  muted: "#b9b1a6",
};

// ---- camera ------------------------------------------------------------------------------------
export type TCam = { pos: [number, number, number]; target: [number, number, number]; fov: number };
export const lerpCam = (a: TCam, b: TCam, p: number): TCam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * p) as [number, number, number],
  target: a.target.map((v, i) => v + (b.target[i] - v) * p) as [number, number, number],
  fov: a.fov + (b.fov - a.fov) * p,
});
const makeCam = (c: TCam, W: number, H: number) => {
  const cam = new THREE.PerspectiveCamera(c.fov, W / H, 0.1, 300);
  cam.position.set(...c.pos);
  cam.lookAt(...c.target);
  cam.updateMatrixWorld();
  return cam;
};
// Project a world point to screen pixels (for HTML labels that stay attached to the models).
export const project = (c: TCam, W: number, H: number, p: [number, number, number]) => {
  const v = new THREE.Vector3(...p).project(makeCam(c, W, H));
  return { left: (v.x * 0.5 + 0.5) * W, top: (-v.y * 0.5 + 0.5) * H };
};

const Rig: React.FC<{ c: TCam }> = ({ c }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    camera.fov = c.fov;
    camera.position.set(...c.pos);
    camera.lookAt(...c.target);
    camera.updateProjectionMatrix();
  });
  return null;
};

// ---- wooden table (procedural texture, no downloads) -------------------------------------------
const woodTexture = () => {
  const S = 1024;
  const cv = document.createElement("canvas");
  cv.width = S;
  cv.height = S;
  const g = cv.getContext("2d")!;
  const planks = 4;
  const ph = S / planks;
  // deterministic pseudo-random
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let p = 0; p < planks; p++) {
    const base = [58 + rnd() * 14, 34 + rnd() * 8, 20 + rnd() * 6];
    for (let y = 0; y < ph; y++) {
      for (let x = 0; x < S; x += 2) {
        const yy = p * ph + y;
        const grain =
          Math.sin((y + Math.sin(x * 0.004 + p * 3) * 22 + Math.sin(x * 0.019 + p) * 5) * 0.21) * 0.5 +
          Math.sin((y + Math.sin(x * 0.0023 + p * 7) * 40) * 0.05) * 0.5;
        const k = 0.78 + grain * 0.16 + (rnd() - 0.5) * 0.06;
        g.fillStyle = `rgb(${base[0] * k},${base[1] * k},${base[2] * k})`;
        g.fillRect(x, yy, 2, 1);
      }
    }
    // plank seam
    g.fillStyle = "rgba(0,0,0,0.55)";
    g.fillRect(0, p * ph, S, 3);
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; // seamless tiling
  t.repeat.set(2, 2);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
let WOOD: THREE.Texture | null = null;

export const Table: React.FC = () => {
  const map = useMemo(() => (WOOD ??= woodTexture()), []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[90, 60]} />
      <meshPhysicalMaterial map={map} roughness={0.5} clearcoat={0.35} clearcoatRoughness={0.35} envMapIntensity={0.3} />
    </mesh>
  );
};

// ---- stage -------------------------------------------------------------------------------------
// fx: x position the key light (and its shadow area) follows, so long camera moves along the table keep shadows.
const KeyLight: React.FC<{ fx: number }> = ({ fx }) => {
  const target = useMemo(() => new THREE.Object3D(), []);
  return (
    <>
      <primitive object={target} position={[fx, 0, 0]} />
      <directionalLight
        target={target}
        position={[fx - 9, 16, 9]}
        intensity={3.2}
        color="#ffe2c0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-radius={6}
        shadow-bias={-0.0004}
      />
    </>
  );
};

export const TableStage: React.FC<{ c: TCam; W: number; H: number; children: React.ReactNode; fx?: number }> = ({ c, W, H, children, fx = 0 }) => (
  <ThreeCanvas width={W} height={H} shadows camera={{ fov: c.fov, position: c.pos, near: 0.1, far: 300 }} gl={{ toneMapping: THREE.ACESFilmicToneMapping }}>
    <Rig c={c} />
    <color attach="background" args={[B.bg]} />
    <fog attach="fog" args={[B.bg, 22, 52]} />
    <ambientLight intensity={0.18} />
    {/* warm key light from top-left with soft shadows */}
    <KeyLight fx={fx} />
    {/* cool rim from behind */}
    <directionalLight position={[6, 14, -10]} intensity={0.9} color="#bcd4ff" />
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={2.2} position={[-6, 8, 6]} scale={[10, 4, 1]} color="#ffe6cc" />
      <Lightformer form="rect" intensity={0.9} position={[8, 6, 2]} rotation={[0, -Math.PI / 3, 0]} scale={[5, 4, 1]} color="#dfe8ff" />
      <Lightformer form="rect" intensity={0.35} position={[0, 3, -10]} scale={[20, 6, 1]} color="#ffe9d6" />
    </Environment>
    <Table />
    {children}
  </ThreeCanvas>
);

// ---- model atom on a display stand -------------------------------------------------------------
const ceramic = (colour: string, glow = 0) => (
  <meshPhysicalMaterial color={colour} roughness={0.22} clearcoat={1} clearcoatRoughness={0.08} sheen={0.6} sheenColor="#ffffff" emissive={colour} emissiveIntensity={0.08 + glow} />
);
const WireMat: React.FC<{ glow?: number; opacity?: number }> = ({ glow = 0, opacity = 1 }) => (
  <meshPhysicalMaterial color={glow > 0.01 ? "#fff4d6" : B.wire} metalness={1} roughness={0.28} emissive="#ffd890" emissiveIntensity={glow * 0.8} transparent={opacity < 1} opacity={opacity} />
);

export const GlassElectron: React.FC<{ position: [number, number, number]; scale?: number; glow?: number; marker?: number }> = ({ position, scale = 1, glow = 0, marker = 0 }) => (
  <group position={position} scale={scale}>
    <mesh castShadow>
      <sphereGeometry args={[ELECTRON_RADIUS * 1.15, 32, 24]} />
      <meshPhysicalMaterial color={B.electron} roughness={0.04} metalness={0} clearcoat={1} clearcoatRoughness={0.02} emissive={B.electron} emissiveIntensity={0.35 + glow * 1.4} ior={1.5} specularIntensity={1} />
    </mesh>
    {marker > 0.01 ? (
      <mesh rotation={[Math.PI / 2.4, 0, 0.2]}>
        <torusGeometry args={[ELECTRON_RADIUS * 1.9, 0.028 * marker, 12, 48]} />
        <meshPhysicalMaterial color={B.gold} metalness={1} roughness={0.2} emissive={B.gold} emissiveIntensity={0.5} />
      </mesh>
    ) : null}
  </group>
);

export type ModelAtomProps = {
  species: Species;
  position: [number, number, number]; // base of the stand on the table
  height?: number; // nucleus height above the table
  sizeMul?: number;
  hideElectron?: (p: ElectronPlacement, i: number) => boolean;
  electronGlow?: (p: ElectronPlacement, i: number) => number;
  shellGlow?: number[];
  shellOpacity?: number[];
  marker?: boolean; // gold band on the electron that came from Na (only in Cl-)
  badge?: number; // charge badge opacity
  stand?: number;
  frosted?: number; // opacity of the frosted size sphere
  electronAppear?: (p: ElectronPlacement, i: number) => number; // 0..1 scale, for building the model
  nucleusAppear?: number; // 0..1 scale of the nucleus
  nucleusGlow?: number;
};

export const ModelAtom: React.FC<ModelAtomProps> = ({ species, position, height = 3.9, sizeMul = 1, hideElectron, electronGlow, shellGlow, shellOpacity, marker = true, badge = 1, stand = 1, frosted = 0, electronAppear, nucleusAppear = 1, nucleusGlow = 0 }) => {
  const el = species.id.startsWith("Na") ? "Na" : "Cl";
  const colour = el === "Na" ? B.sodium : B.chlorine;
  const nr = el === "Na" ? 0.42 : 0.46;
  const R = species.displayScale * WORLD_UNIT * sizeMul;
  const placements = electronPlacements(species, sizeMul);
  return (
    <group position={position}>
      {stand > 0.01 ? (
        <group scale={[1, 1, 1]}>
          {/* turned walnut base + brass rod, like a museum model */}
          <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.95, 1.05, 0.18, 48]} />
            <meshPhysicalMaterial color="#2a1a10" roughness={0.35} clearcoat={0.8} />
          </mesh>
          <mesh position={[0, (height - R) / 2 + 0.09, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.06, height - R - 0.18 + 0.02, 16]} />
            <meshPhysicalMaterial color="#c9a25a" metalness={1} roughness={0.3} />
          </mesh>
        </group>
      ) : null}
      <group position={[0, height, 0]}>
        {nucleusAppear > 0.001 ? (
          <group scale={nucleusAppear}>
            <mesh castShadow>
              <sphereGeometry args={[nr, 64, 48]} />
              {ceramic(colour, nucleusGlow * 0.6)}
            </mesh>
            <TextSprite text={el} size={0.9} position={[0, 0, nr + 0.06]} color="#ffffff" />
          </group>
        ) : null}
        {species.shells.map((_, i) => {
          const so = shellOpacity?.[i] ?? 1;
          if (so <= 0.001) return null;
          const sg = shellGlow?.[i] ?? 0;
          return (
            <mesh key={i} castShadow>
              <torusGeometry args={[shellRadius(species, i) * sizeMul, 0.032 + 0.02 * sg, 14, 200]} />
              <WireMat glow={sg} opacity={so} />
            </mesh>
          );
        })}
        {placements.map((p, i) =>
          hideElectron?.(p, i) || (electronAppear?.(p, i) ?? 1) <= 0.001 ? null : (
            <GlassElectron key={i} position={p.position} scale={electronAppear?.(p, i) ?? 1} glow={electronGlow?.(p, i) ?? 0} marker={marker && species.id === "Cl-" && p.origin === "Na" ? 1 : 0} />
          ),
        )}
        {frosted > 0.001 ? (
          <mesh>
            <sphereGeometry args={[R + 0.3, 64, 48]} />
            <meshPhysicalMaterial color={colour} transparent opacity={frosted} roughness={0.6} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        ) : null}
        {species.charge !== 0 && badge > 0.001 ? (
          <group position={[(R + 0.3) * 0.74, (R + 0.3) * 0.74, 0.3]}>
            {/* disc facing the camera (cylinder axis turned from y to z) */}
            <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.42, 0.42, 0.12, 40]} />
              <meshPhysicalMaterial color={species.charge > 0 ? COLOURS.positive : COLOURS.negative} roughness={0.25} clearcoat={1} transparent opacity={badge} />
            </mesh>
            <TextSprite text={species.charge > 0 ? "+" : "−"} size={0.9} position={[0, 0, 0.1]} color="#ffffff" opacity={badge} />
          </group>
        ) : null}
      </group>
    </group>
  );
};

// ---- lattice block on the table ----------------------------------------------------------------
export const TableLattice: React.FC<{ n?: number; spacing?: number; position?: [number, number, number]; highlight?: number; appear?: (i: number, j: number, k: number) => number; rotY?: number }> = ({
  n = 5,
  spacing = 1.15,
  position = [0, 0, 0],
  highlight = 0,
  appear,
  rotY = 0.6,
}) => {
  const half = (n - 1) / 2;
  const rCl = spacing * 0.5; // touching-ish packing like a real model kit
  const rNa = rCl * LATTICE.ionRadiusRatio;
  const items: React.ReactNode[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      for (let k = 0; k < n; k++) {
        const a = appear ? appear(i, j, k) : 1;
        if (a <= 0.001) continue;
        const isNa = Math.abs(i + j + k - 3 * half) % 2 === 0;
        const isCentre = i === half && j === half && k === half;
        const isNb = Math.abs(i - half) + Math.abs(j - half) + Math.abs(k - half) === 1;
        const dim = highlight > 0 && !isCentre && !isNb ? 1 - 0.85 * highlight : 1;
        items.push(
          <mesh key={`${i}${j}${k}`} position={[(i - half) * spacing, (j - half) * spacing, (k - half) * spacing]} scale={a} castShadow receiveShadow>
            <sphereGeometry args={[isNa ? rNa : rCl, 40, 28]} />
            <meshPhysicalMaterial
              color={isNa ? B.sodium : B.chlorine}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.1}
              emissive={isCentre || isNb ? (isNa ? B.sodium : B.chlorine) : "#000000"}
              emissiveIntensity={(isCentre || isNb ? 0.35 : 0) * highlight}
              transparent={dim < 1}
              opacity={dim}
            />
          </mesh>,
        );
      }
  return (
    <group position={[position[0], position[1] + half * spacing + rCl, position[2]]} rotation={[0, rotY, 0]}>
      {items}
    </group>
  );
};

// ---- HTML label with a thin leader line (reference 3 / 5 style) --------------------------------
export const Leader: React.FC<{
  from: { left: number; top: number };
  to: { left: number; top: number };
  children: React.ReactNode;
  align?: "left" | "right" | "center";
  opacity?: number;
  size?: number;
}> = ({ from, to, children, align = "left", opacity = 1, size = 30 }) => {
  if (opacity <= 0.001) return null;
  const dx = to.left - from.left;
  const dy = to.top - from.top;
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <div style={{ position: "absolute", inset: 0, opacity, fontFamily, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: from.left - 4, top: from.top - 4, width: 8, height: 8, borderRadius: 4, background: B.label }} />
      <div style={{ position: "absolute", left: from.left, top: from.top, width: len, height: 2, background: "rgba(245,243,238,0.85)", transform: `rotate(${ang}deg)`, transformOrigin: "0 50%" }} />
      <div
        style={{
          position: "absolute",
          left: align === "right" ? to.left - 612 : align === "center" ? to.left - 300 : to.left + 12,
          // label above its anchor: the text block ends just above the end of the line
          ...(to.top < from.top ? { bottom: `calc(100% - ${to.top - 8}px)` } : { top: to.top - size * 0.75 }),
          width: 600,
          textAlign: align,
          color: B.label,
          fontSize: size,
          fontWeight: 600,
          letterSpacing: 0.5,
          textShadow: "0 2px 10px rgba(0,0,0,0.8)",
        }}
      >
        {children}
      </div>
    </div>
  );
};
