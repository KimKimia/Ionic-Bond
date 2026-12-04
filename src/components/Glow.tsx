import React, { useMemo } from "react";
import * as THREE from "three";

let cached: THREE.CanvasTexture | null = null;
const glowTexture = () => {
  if (cached) return cached;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.5)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  cached = new THREE.CanvasTexture(c);
  return cached;
};

// Soft additive halo used to make electrons and nuclei glow (no post-processing needed).
export const Glow: React.FC<{ color: string; size: number; opacity?: number }> = ({
  color,
  size,
  opacity = 0.6,
}) => {
  const map = useMemo(glowTexture, []);
  return (
    <sprite scale={[size, size, size]}>
      <spriteMaterial
        map={map}
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </sprite>
  );
};
