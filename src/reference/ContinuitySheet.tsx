// Scientific Continuity Sheet - reference images (not part of the video).
// Rendered from the SAME components and constants the scenes will use.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Atom3D } from "../components/Atom3D";
import { ShellDiagram } from "../components/ShellDiagram";
import { Lattice3D, centralCoordination } from "../components/Lattice3D";
import { Chem } from "../Chem";
import { fontFamily } from "../fonts";
import {
  ALL_SPECIES,
  CHLORIDE_ION,
  CHLORINE_ATOM,
  COLOURS,
  LATTICE,
  SODIUM_ATOM,
  SODIUM_ION,
  electronCount,
} from "../science/constants";
import { DiagramMark } from "../components/ShellDiagram";

const Page: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 35%, ${COLOURS.backgroundGlow} 0%, ${COLOURS.background} 75%)`,
      fontFamily,
      color: COLOURS.label,
    }}
  >
    <div style={{ position: "absolute", left: 48, top: 26, fontSize: 30, fontWeight: 700 }}>{title}</div>
    <div style={{ position: "absolute", right: 48, top: 32, fontSize: 20, color: COLOURS.muted }}>
      Lembaran Kesinambungan Saintifik · Draf untuk kelulusan
    </div>
    {children}
  </AbsoluteFill>
);

const X = [-9.6, -3.4, 2.6, 8.9];

export const ContinuitySheetA: React.FC = () => (
  <Page title="A · Atom dan ion (Atoms and ions) – saiz relatif & susunan elektron">
    <div style={{ position: "absolute", left: 0, top: 96, width: 1920, height: 500 }}>
      <ThreeCanvas
        width={1920}
        height={500}
        orthographic
        camera={{ zoom: 72, position: [0, 0, 40], near: 0.1, far: 200 }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[0, 6, 20]} intensity={300} />
        {[SODIUM_ATOM, CHLORINE_ATOM, SODIUM_ION, CHLORIDE_ION].map((s, i) => (
          <group key={s.id} rotation={[-0.18, 0.22, 0]} position={[X[i], 0, 0]}>
            <Atom3D species={s} />
          </group>
        ))}
      </ThreeCanvas>
    </div>
    {ALL_SPECIES.map((s, i) => {
      const left = 960 + X[i] * 72 - 190;
      const order = [SODIUM_ATOM, CHLORINE_ATOM, SODIUM_ION, CHLORIDE_ION][i];
      return (
        <div key={s.id} style={{ position: "absolute", left, top: 588, width: 380, textAlign: "center" }}>
          <div style={{ fontSize: 30, fontWeight: 700 }}>
            {order.nameBM}, <Chem>{order.symbol}</Chem>
          </div>
          <div style={{ fontSize: 20, color: COLOURS.muted }}>({order.nameEN})</div>
          <div style={{ fontSize: 22, marginTop: 6 }}>
            Proton {order.protons} · Elektron {electronCount(order)} · Cas{" "}
            {order.charge === 0 ? "0" : order.charge > 0 ? "+1" : "−1"}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: COLOURS.electron }}>{order.arrangement}</div>
          <div style={{ fontSize: 17, color: COLOURS.muted }}>
            jejari rujukan {order.radiusPm} pm · skala paparan {order.displayScale.toFixed(2)}
          </div>
        </div>
      );
    })}
    {/* 2D dot-and-cross panel */}
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        top: 786,
        height: 272,
        background: "#f7f8fc",
        borderRadius: 18,
        color: "#1d2340",
        display: "flex",
        alignItems: "center",
        padding: "0 30px",
        gap: 6,
      }}
    >
      <ShellDiagram species={SODIUM_ATOM} size={250} shellStep={34} />
      <div style={{ fontSize: 40, fontWeight: 700 }}>+</div>
      <ShellDiagram species={CHLORINE_ATOM} size={250} shellStep={34} />
      <svg width={70} height={30} style={{ margin: "0 6px" }}><path d="M2 15 H58 M46 4 L64 15 L46 26" stroke="#1d2340" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <ShellDiagram species={SODIUM_ION} size={250} shellStep={34} />
      <div style={{ width: 20 }} />
      <ShellDiagram species={CHLORIDE_ION} size={250} shellStep={34} />
      <div style={{ marginLeft: 24, fontSize: 19, lineHeight: 1.45, width: 470 }}>
        <div style={{ fontWeight: 700, fontSize: 21, marginBottom: 4 }}>Rajah susunan elektron (gaya modul)</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width={22} height={22}><DiagramMark x={11} y={11} origin="Na" s={8} /></svg> elektron asal natrium
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width={22} height={22}><DiagramMark x={11} y={11} origin="Cl" s={8} /></svg> elektron asal klorin
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width={22} height={22}><DiagramMark x={11} y={11} origin="Na" s={8} highlight /></svg> elektron yang dipindahkan
        </div>
        <div style={{ marginTop: 4, fontSize: 17, color: "#4a5275" }}>
          Semua elektron adalah sama; simbol hanya menunjukkan asal elektron.
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 48, top: 72, fontSize: 18, color: COLOURS.muted }}>
      Model 3D: saiz relatif dimampatkan (tidak mengikut skala sebenar) tetapi semua hubungan saiz adalah betul.
      Gelang petala ialah perwakilan, bukan orbit sebenar.
    </div>
  </Page>
);

export const ContinuitySheetB: React.FC = () => {
  const cn = centralCoordination(5);
  return (
    <Page title="B · Kisi ionik natrium klorida (Ionic lattice) & kunci warna">
      <div style={{ position: "absolute", left: 0, top: 70, width: 1060, height: 1010 }}>
        <ThreeCanvas width={1060} height={1010} camera={{ fov: 30, position: [10.5, 8, 13.5], near: 0.1, far: 200 }}>
          <ambientLight intensity={0.45} />
          <pointLight position={[8, 10, 12]} intensity={420} />
          <pointLight position={[-8, -4, 6]} intensity={120} color="#6aa8ff" />
          <Lattice3D n={5} outerFade={0.1} ionScale={0.85} />
        </ThreeCanvas>
      </div>
      <div style={{ position: "absolute", left: 1110, top: 650, width: 760, height: 400, borderRadius: 18, background: "#0b1530", border: "1px solid #24345f" }}>
        <ThreeCanvas width={760} height={400} camera={{ fov: 30, position: [4.3, 3.0, 5.4], near: 0.1, far: 200 }}>
          <ambientLight intensity={0.45} />
          <pointLight position={[8, 10, 12]} intensity={300} />
          <Lattice3D n={3} highlightCentre outerFade={1} dimOthers={0.07} />
        </ThreeCanvas>
        <div style={{ position: "absolute", left: 20, top: 14, fontSize: 21, fontWeight: 700 }}>
          1 ion <Chem>Na^+</Chem> + 6 jiran <Chem>Cl^-</Chem> terdekat
        </div>
      </div>
      <div style={{ position: "absolute", left: 1110, top: 100, width: 760, fontSize: 21, lineHeight: 1.42 }}>
        <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 10 }}>Struktur garam batu (rock-salt)</div>
        <div>
          • Ion <Chem>Na^+</Chem> dan <Chem>Cl^-</Chem> bersilih ganti dalam tiga dimensi.
        </div>
        <div>
          • Setiap ion dikelilingi oleh <b>{cn}</b> ion bercas berlawanan (semakan kod: {cn} = {LATTICE.coordinationNumber}).
        </div>
        <div>
          • Nisbah saiz <Chem>Na^+</Chem> : <Chem>Cl^-</Chem> = 102 : 181 pm ≈ {LATTICE.ionRadiusRatio.toFixed(2)}.
        </div>
        <div>• Tiada "batang" antara ion – ikatan ion bukan perkongsian elektron.</div>
        <div>• Lapisan luar pudar: kisi berterusan ke semua arah.</div>
        <div>
          • Nisbah ringkas 1 : 1, maka formula <b>NaCl</b> (bukan molekul).
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, margin: "18px 0 6px" }}>Kunci warna (colour key)</div>
        {[
          [COLOURS.sodium, "Natrium: nukleus & ion natrium (ungu)"],
          [COLOURS.chlorine, "Klorin: nukleus & ion klorida (hijau)"],
          [COLOURS.electron, "Elektron (semua elektron, sentiasa sian)"],
          [COLOURS.transferred, "Penanda elektron dipindahkan / tarikan (emas)"],
          [COLOURS.positive, "Tanda cas positif (+)"],
          [COLOURS.negative, "Tanda cas negatif (\u2212)"],
        ].map(([c, t]) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 14, margin: "6px 0" }}>
            <div style={{ width: 24, height: 24, borderRadius: 12, background: c, boxShadow: `0 0 14px ${c}` }} />
            <div style={{ fontSize: 22 }}>{t.replace("⁺", "+").replace("⁻", "−")}</div>
          </div>
        ))}
      </div>
    </Page>
  );
};
