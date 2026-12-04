// 2D electron arrangement diagram (dot-and-cross), drawn as SVG.
// Follows the KSSM convention used in the teacher's module:
//   sodium electrons = crosses (x), chlorine electrons = dots,
//   ions drawn inside square brackets with the charge at the top right.
// Shell spacing is fixed (diagram convention) - relative SIZE is shown in the 3D models.
import React from "react";
import { COLOURS, Origin, Slot, Species } from "../science/constants";
import { fontFamily } from "../fonts";

const SLOT_ANGLE: Record<Slot, number> = { E: 0, N: -Math.PI / 2, W: Math.PI, S: Math.PI / 2 }; // SVG y points down

export const DiagramMark: React.FC<{ x: number; y: number; origin: Origin; s: number; highlight?: boolean }> = ({
  x,
  y,
  origin,
  s,
  highlight,
}) => (
  <g>
    {highlight ? <circle cx={x} cy={y} r={s * 1.25} fill="none" stroke={COLOURS.transferred} strokeWidth={s * 0.35} /> : null}
    {origin === "Na" ? (
      <g stroke={COLOURS.diagramNa} strokeWidth={s * 0.38} strokeLinecap="round">
        <line x1={x - s * 0.7} y1={y - s * 0.7} x2={x + s * 0.7} y2={y + s * 0.7} />
        <line x1={x - s * 0.7} y1={y + s * 0.7} x2={x + s * 0.7} y2={y - s * 0.7} />
      </g>
    ) : (
      <circle cx={x} cy={y} r={s * 0.62} fill={COLOURS.diagramCl} />
    )}
  </g>
);

export type ShellDiagramProps = {
  species: Species;
  size: number; // px, width of the square drawing area
  shellStep?: number; // px between shells (keep identical for all species in one view)
  highlightTransferred?: boolean;
  hide?: (shell: number, slot: Slot, index: number) => boolean;
  ink?: string;
};

export const ShellDiagram: React.FC<ShellDiagramProps> = ({
  species,
  size,
  shellStep = size * 0.13,
  highlightTransferred = true,
  hide,
  ink = "#1d2340",
}) => {
  const c = size / 2;
  const element = species.id.startsWith("Na") ? "Na" : "Cl";
  const nucleusR = shellStep * 0.62;
  const mark = shellStep * 0.21;
  const outerR = shellStep * species.shells.length + nucleusR * 0.4;
  const isIon = species.charge !== 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: "visible" }}>
      <circle
        cx={c}
        cy={c}
        r={nucleusR}
        fill={element === "Na" ? "#d9c6ff" : "#bff2da"}
        stroke={ink}
        strokeWidth={1.5}
      />
      <text
        x={c}
        y={c + nucleusR * 0.32}
        textAnchor="middle"
        fontFamily={fontFamily}
        fontWeight={700}
        fontSize={nucleusR * 0.85}
        fill={ink}
      >
        {element}
      </text>
      {species.shells.map((layout, i) => {
        const r = nucleusR * 0.4 + shellStep * (i + 1);
        return (
          <g key={i}>
            <circle cx={c} cy={c} r={r} fill="none" stroke={ink} strokeWidth={1.6} />
            {(Object.keys(layout) as Slot[]).flatMap((slot) => {
              const list = layout[slot] ?? [];
              const spread = (mark * 1.35) / r;
              return list.map((origin, k) => {
                if (hide?.(i, slot, k)) return null;
                const a = SLOT_ANGLE[slot] + (list.length === 2 ? (k === 0 ? -spread : spread) : 0);
                return (
                  <DiagramMark
                    key={`${slot}${k}`}
                    x={c + Math.cos(a) * r}
                    y={c + Math.sin(a) * r}
                    origin={origin}
                    s={mark}
                    highlight={highlightTransferred && species.id === "Cl-" && origin === "Na"}
                  />
                );
              });
            })}
          </g>
        );
      })}
      {isIon ? (
        <g stroke={ink} strokeWidth={2.2} fill="none">
          <path d={`M ${c - outerR + 14} ${c - outerR - 6} h -18 v ${2 * outerR + 12} h 18`} />
          <path d={`M ${c + outerR - 14} ${c - outerR - 6} h 18 v ${2 * outerR + 12} h -18`} />
          <text
            x={c + outerR + 12}
            y={c - outerR + 10}
            fontFamily={fontFamily}
            fontWeight={700}
            fontSize={shellStep * 0.55}
            fill={ink}
            stroke="none"
          >
            {species.charge > 0 ? "+" : "−"}
          </text>
        </g>
      ) : null}
    </svg>
  );
};
