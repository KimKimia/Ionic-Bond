// Research version (Version B v1.0): overlays used only when the cut is "v1" or "v2" (see research.ts).
//  - HentiCard: the module's pause question over a frozen frame (Viewing 2).
//  - MiniKey: small 2D "how to draw it" inset (x = sodium electron, dot = chlorine electron) during the 3D transfer.
//  - LayerView: one flat layer of the NaCl lattice, true ion sizes, to show the 1 : 1 ratio and 4 + 2 = 6 neighbours.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ShellDiagram, DiagramMark } from "../components/ShellDiagram";
import { CHLORINE_ATOM, COLOURS, LATTICE, SODIUM_ATOM } from "../science/constants";
import { fontFamily } from "../fonts";
import { k } from "../scenes/common";
import { B } from "./Tabletop";

import { HENTI_SECONDS } from "./research";
export { HENTI_SECONDS };

export const HENTI: Record<1 | 2 | 3, { bm: string[]; en: string[]; tip?: string }> = {
  1: {
    bm: ["Ke manakah elektron bertanda emas pergi?", "Berapakah jumlah elektron sebelum dan selepas?"],
    en: ["Where did the gold-marked electron go?", "What is the total number of electrons before and after?"],
  },
  2: {
    bm: ["Kira proton dan elektron, kemudian tentukan cas setiap ion."],
    en: ["Count the protons and electrons, then work out the charge of each ion."],
    tip: "Cas = proton − elektron   (Charge = protons − electrons)",
  },
  3: {
    bm: ["Berapakah jiran bercas berlawanan bagi setiap ion?", "Adakah garam terdiri daripada pasangan ion yang berasingan?"],
    en: ["How many oppositely charged neighbours does each ion have?", "Is salt made of separate ion pairs?"],
  },
};

// While a card is up, the frozen frame shrinks into the upper part of the screen so that EVERY electron and ion stays
// visible above the card (students count from it), then grows back as the card closes.
export const HENTI_FRAME_SCALE = 0.66;
export const HentiFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const p = k(t, [0, 0.45, HENTI_SECONDS - 0.45, HENTI_SECONDS], [0, 1, 1, 0]);
  const sc = 1 - (1 - HENTI_FRAME_SCALE) * p;
  return (
    <AbsoluteFill style={{ background: B.bg }}>
      <AbsoluteFill style={{ transform: `translateY(${18 * p}px) scale(${sc})`, transformOrigin: "50% 0%", borderRadius: 18 * p, overflow: "hidden", boxShadow: p > 0.01 ? `0 0 0 ${2 * p}px ${B.gold}` : "none" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// The module's question, under the shrunk frozen frame.
export const HentiCard: React.FC<{ n: 1 | 2 | 3 }> = ({ n }) => {
  const frame = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  const t = frame / fps;
  const o = k(t, [0, 0.35, HENTI_SECONDS - 0.3, HENTI_SECONDS], [0, 1, 1, 0]);
  const q = HENTI[n];
  return (
    <AbsoluteFill style={{ fontFamily, color: B.label }}>
      <div style={{ position: "absolute", left: (W - 1560) / 2, width: 1560, top: H * 0.705, opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}>
        <div style={{ display: "flex", alignItems: "stretch", background: "rgba(20,12,6,0.94)", border: `2px solid ${B.gold}`, borderRadius: 14, overflow: "hidden" }}>
          <div style={{ background: B.gold, color: "#1a1008", padding: "18px 26px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", minWidth: 170 }}>
            <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1 }}>HENTI {n}</div>
            <div style={{ fontSize: 22, fontWeight: 600 }}>(Pause {n})</div>
          </div>
          <div style={{ padding: "16px 30px", flex: 1 }}>
            {q.bm.map((line, i) => (
              <div key={i} style={{ marginBottom: 6 }}>
                <div style={{ fontSize: 36, fontWeight: 700 }}>{line}</div>
                <div style={{ fontSize: 25, color: "#ffe9a8" }}>{q.en[i]}</div>
              </div>
            ))}
            {q.tip ? <div style={{ fontSize: 26, color: B.muted, marginTop: 4 }}>{q.tip}</div> : null}
          </div>
        </div>
        {/* 5 s bar: the teacher presses pause for a longer discussion */}
        <div style={{ height: 6, marginTop: 10, background: "rgba(255,255,255,0.15)", borderRadius: 3 }}>
          <div style={{ height: 6, width: `${Math.min(100, (t / HENTI_SECONDS) * 100)}%`, background: B.gold, borderRadius: 3 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Small "how to draw it" key during the 3D transfer. The 3D electrons stay identical (they are);
// the x / dot convention is only a way to keep track of where each electron came from when drawing.
export const MiniKey: React.FC<{ o: number; left: number; top: number; scale?: number }> = ({ o, left, top, scale = 1 }) => {
  if (o <= 0.001) return null;
  const d = 170, step = 20, cw = 470;
  const rOut = step * 0.62 * 0.4 + step * 3;
  const ax = 20 + d / 2 + rOut, bx = cw - 20 - d / 2 - rOut, ay = 48 + d / 2;
  return (
    <div style={{ position: "absolute", left, top, width: cw, height: 300, opacity: o, transform: `scale(${scale})`, transformOrigin: "0 0", background: "#f7f9ff", borderRadius: 16, border: "2px solid #d5dcf0", color: "#1d2340", fontFamily, boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 8, textAlign: "center", fontSize: 22, fontWeight: 700 }}>
        Cara melukis <span style={{ fontWeight: 500, color: "#5b6385" }}>(how to draw it)</span>
      </div>
      <div style={{ position: "absolute", left: 20, top: 48 }}>
        <ShellDiagram species={SODIUM_ATOM} size={d} shellStep={step} highlightTransferred={false} />
      </div>
      <div style={{ position: "absolute", left: cw - 20 - d, top: 48 }}>
        <ShellDiagram species={CHLORINE_ATOM} size={d} shellStep={step} />
      </div>
      <svg width={cw} height={300} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <marker id="mk" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={COLOURS.diagramNa} />
          </marker>
        </defs>
        <path d={`M ${ax + 6} ${ay - 8} Q ${(ax + bx) / 2} ${ay - 90} ${bx - 8} ${ay - 8}`} fill="none" stroke={COLOURS.diagramNa} strokeWidth={3} markerEnd="url(#mk)" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 236, display: "flex", justifyContent: "center", gap: 22, fontSize: 19 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <svg width={22} height={22}><DiagramMark x={11} y={11} origin="Na" s={8} /></svg> elektron natrium
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <svg width={22} height={22}><DiagramMark x={11} y={11} origin="Cl" s={8} /></svg> elektron klorin
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 264, textAlign: "center", fontSize: 16, color: "#5b6385" }}>(× sodium electron · • chlorine electron)</div>
    </div>
  );
};

// One flat layer (6 x 6) of the rock-salt lattice seen from above. True relative sizes: ions touch along the rows
// (Na+-Cl- distance = r(Na+) + r(Cl-)), Cl- ions do not touch each other. 18 Na+ and 18 Cl-: equal numbers.
// The centre-ish Na+ shows its 4 neighbours in this layer; 2 more sit directly above and below (4 + 2 = 6).
const LN = 6;
export const LAYER_COUNTS = (() => {
  let na = 0, cl = 0;
  for (let i = 0; i < LN; i++) for (let j = 0; j < LN; j++) ((i + j) % 2 === 0 ? na++ : cl++);
  return { na, cl };
})();
if (LAYER_COUNTS.na !== LAYER_COUNTS.cl) throw new Error("LayerView: equal numbers of Na+ and Cl-");

export const LayerView: React.FC<{ o: number; left: number; top: number; t: number; numbers: boolean; six: number }> = ({ o, left, top, t, numbers, six }) => {
  if (o <= 0.001) return null;
  const cell = 66;
  const rCl = (cell * 1) / (1 + LATTICE.ionRadiusRatio); // rNa + rCl = cell
  const rNa = rCl * LATTICE.ionRadiusRatio;
  const size = cell * LN;
  const pad = (cell - 0) / 2;
  const ci = 2, cj = 2; // a Na+ near the middle
  const isNb = (i: number, j: number) => Math.abs(i - ci) + Math.abs(j - cj) === 1;
  return (
    <div style={{ position: "absolute", left, top, width: 500, opacity: o, fontFamily, color: B.label, display: "flex", flexDirection: "column", alignItems: "center", whiteSpace: "nowrap" }}>
      <div style={{ textAlign: "center", fontSize: 26, fontWeight: 700 }}>Satu lapisan</div>
      <div style={{ textAlign: "center", fontSize: 19, color: B.muted, marginBottom: 6 }}>(one layer, seen from above)</div>
      <svg width={size + 40} height={size + 40} style={{ background: "rgba(20,12,6,0.78)", borderRadius: 14, border: "1px solid #4a3524" }}>
        <defs>
          <radialGradient id="gNa" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f3eaff" />
            <stop offset="45%" stopColor={B.sodium} />
            <stop offset="100%" stopColor="#6b4aa0" />
          </radialGradient>
          <radialGradient id="gCl" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#e6fff3" />
            <stop offset="45%" stopColor={B.chlorine} />
            <stop offset="100%" stopColor="#1d7a52" />
          </radialGradient>
        </defs>
        {Array.from({ length: LN * LN }, (_, n) => {
          const i = n % LN, j = Math.floor(n / LN);
          const na = (i + j) % 2 === 0;
          const x = 20 + pad + i * cell, y = 20 + pad + j * cell;
          const lit = (i === ci && j === cj) || isNb(i, j);
          const dim = 1 - 0.65 * six * (lit ? 0 : 1);
          return (
            <g key={n} opacity={dim}>
              {lit && six > 0.01 ? <circle cx={x} cy={y} r={(na ? rNa : rCl) + 5} fill="none" stroke={B.gold} strokeWidth={3} opacity={six} /> : null}
              <circle cx={x} cy={y} r={na ? rNa : rCl} fill={na ? "url(#gNa)" : "url(#gCl)"} />
            </g>
          );
        })}
        {six > 0.01
          ? [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy], q) => (
              <line key={q} x1={20 + pad + ci * cell + dx * rNa} y1={20 + pad + cj * cell + dy * rNa} x2={20 + pad + (ci + dx) * cell - dx * rCl} y2={20 + pad + (cj + dy) * cell - dy * rCl} stroke={B.gold} strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" opacity={six} />
            ))
          : null}
      </svg>
      <div style={{ display: "flex", justifyContent: "center", gap: 18, fontSize: 22, marginTop: 6 }}>
        <span style={{ color: B.sodium, fontWeight: 700 }}>● Na⁺{numbers ? ` × ${LAYER_COUNTS.na}` : ""}</span>
        <span style={{ color: B.chlorine, fontWeight: 700 }}>● Cl⁻{numbers ? ` × ${LAYER_COUNTS.cl}` : ""}</span>
      </div>
      {numbers ? (
        <>
          <div style={{ textAlign: "center", fontSize: 24, fontWeight: 700, color: B.gold, opacity: k(t, [0, 1], [1, 1]) }}>sama banyak → 1 : 1</div>
          <div style={{ textAlign: "center", fontSize: 18, color: B.muted }}>(equal numbers → 1 : 1)</div>
          <div style={{ textAlign: "center", fontSize: 21, marginTop: 6, opacity: six }}>
            <b style={{ color: B.gold }}>4</b> dalam lapisan + <b style={{ color: B.gold }}>2</b> (atas & bawah) = <b style={{ color: B.gold }}>6</b>
          </div>
          <div style={{ textAlign: "center", fontSize: 18, color: B.muted, opacity: six }}>(4 in the layer + 2 above & below = 6)</div>
        </>
      ) : null}
    </div>
  );
};
