// Scene 7 - Rumusan (Recap), 15 s, + EndCard (3 s). Storyboard 7A, 7B, END.
// The recap uses frames rendered from the actual scenes (tools/render_recap.mjs): no new designs.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { SaltCrystals } from "../storyboard/Props";
import { Kanta } from "../reference/MascotConcepts";
import { Chem } from "../Chem";
import { COLOURS } from "../science/constants";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { Background, CardBox, Label, SceneMusic, SceneProps, Sfx, Stage3D, Title, Voice, frame, k, popIn, subCues, useT } from "./common";

export const SCENE7_SECONDS = 15;
export const END_SECONDS = 3;

const STEPS = [
  { img: "atom", bm: "Atom", en: "Atoms", at: 1.82 },
  { img: "transfer", bm: "Pemindahan elektron", en: "Electron transfer", at: 3.02 },
  { img: "ion", bm: "Ion", en: "Ions", at: 4.8 },
  { img: "attraction", bm: "Tarikan elektrostatik", en: "Electrostatic attraction", at: 5.88 },
  { img: "lattice", bm: "Kekisi ion", en: "Ionic lattice", at: 7.6 },
];
const W = { short: 0.7, compound: 9.24, props: 10.64, bonding: 11.72 };

const Chip: React.FC<{ title: React.ReactNode; bm: string; en: string; colour: string; at: number; t: number }> = ({ title, bm, en, colour, at, t }) => (
  <div style={{ textAlign: "center", padding: "10px 22px", borderRadius: 16, background: "rgba(10,20,46,0.85)", border: `2px solid ${colour}`, transform: `scale(${popIn(t, at)})` }}>
    <div style={{ fontSize: 36, fontWeight: 700, color: colour }}>{title}</div>
    <div style={{ fontSize: 24, fontWeight: 700 }}>{bm}</div>
    <div style={{ fontSize: 18, color: COLOURS.muted }}>({en})</div>
  </div>
);

export const Scene7: React.FC<SceneProps> = ({ music = true, subs = true, audio = true }) => {
  const { t, rt, W: Wd, H, tall } = useT(7);
  const recapO = k(t, [0, 0.3, 8.9, 9.4], [0, 1, 1, 0]);
  const saltO = k(t, [8.9, 9.5], [0, 1]);
  const push = k(t, [9, 15], [0, 1]);
  const blink = Math.abs(((rt * 0.7) % 1) - 0.5) < 0.025 ? 0.15 : 1;
  const hop = t > W.bonding && t < W.bonding + 0.8 ? Math.sin(((t - W.bonding) / 0.8) * Math.PI) * 0.5 : 0;
  const w = tall ? 360 : 330;

  return (
    <Background>
      {/* 7A: five steps light up as they are spoken */}
      <AbsoluteFill style={{ opacity: recapO }}>
        <Label t={t} at={W.short - 0.4} until={9.3} left={Wd * 0.5} top={H * (tall ? 0.13 : 0.17)}>
          <Title title="Ringkasnya" sub="(In short)" colour={COLOURS.transferred} />
        </Label>
        <div style={{ position: "absolute", left: 0, top: H * (tall ? 0.165 : 0.3), width: Wd, display: "flex", flexWrap: tall ? "wrap" : "nowrap", alignItems: "center", justifyContent: "center", gap: tall ? 22 : 10, rowGap: tall ? 14 : undefined }}>
          {STEPS.map((s, i) => {
            const lit = k(t, [s.at - 0.1, s.at + 0.25], [0, 1]);
            return (
              <React.Fragment key={s.img}>
                <div style={{ textAlign: "center", width: w, opacity: 0.28 + 0.72 * lit, transform: `scale(${0.94 + 0.06 * lit + 0.05 * k(t, [s.at, s.at + 0.2, s.at + 0.6], [0, 1, 0])})` }}>
                  <Img
                    src={staticFile(`recap/${s.img}.jpg`)}
                    style={{ width: w, height: (w * 9) / 16, objectFit: "cover", borderRadius: 14, border: `3px solid ${lit > 0.5 ? COLOURS.transferred : "#33416b"}`, boxShadow: lit > 0.5 ? `0 0 24px rgba(255,201,77,${0.35 * lit})` : "none" }}
                  />
                  <div style={{ fontSize: 27, fontWeight: 700, marginTop: 8 }}>
                    {i + 1}. {s.bm}
                  </div>
                  <div style={{ fontSize: 20, color: COLOURS.muted }}>({s.en})</div>
                </div>
                {!tall && i < STEPS.length - 1 ? <div style={{ fontSize: 40, color: COLOURS.transferred, opacity: k(t, [STEPS[i + 1].at - 0.2, STEPS[i + 1].at], [0.2, 1]) }}>→</div> : null}
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* 7B: back to the salt we use every day */}
      <Stage3D cam={tall ? frame(1.3, -1.2, 21 - push * 1.5, 0.45) : { x: 0, y: 0, d: 15.5 - push * 1.2 }} opacity={saltO}>
        <group position={[0.7, -1.5, 0]} rotation={[0.15, rt * 0.08, 0]}>
          <mesh position={[0, -0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[2.4, 64]} />
            <meshStandardMaterial color="#22305a" roughness={0.4} />
          </mesh>
          <SaltCrystals scale={1.0} />
        </group>
        <pointLight position={[0.7, 4, 6]} intensity={160} />
        <group position={tall ? [3.0, -0.4 + Math.sin(rt * 2.2) * 0.08 + hop, 1] : [4.9, 0.1 + Math.sin(rt * 2.2) * 0.08 + hop, 1]} rotation={[0.05, -0.45, -0.08]} scale={tall ? 0.75 : 0.95}>
          <Kanta blink={blink} />
        </group>
      </Stage3D>
      {saltO > 0.001 ? (
        <AbsoluteFill style={{ opacity: saltO }}>
          <Label t={t} at={W.compound} until={15.5} left={Wd * 0.5} top={H * (tall ? 0.135 : 0.12)}>
            <CardBox>
              <div style={{ fontSize: 46, fontWeight: 700 }}>
                Sebatian baharu
                {t > W.props ? <span style={{ display: "inline-block", transform: `scale(${popIn(t, W.props)})` }}>, sifat baharu</span> : null}
              </div>
              <div style={{ fontSize: 24, color: COLOURS.muted }}>(New compound{t > W.props ? ", new properties" : ""})</div>
            </CardBox>
          </Label>
          {tall ? (
            <div style={{ position: "absolute", left: 0, width: Wd, top: H * 0.2, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, opacity: k(t, [W.props, W.props + 0.3], [0, 1]) }}>
              <Chip t={t} at={W.props} title={<Chem>Na</Chem>} bm="logam reaktif" en="reactive metal" colour={COLOURS.sodium} />
              <div style={{ fontSize: 40, fontWeight: 700 }}>+</div>
              <Chip t={t} at={W.props + 0.25} title={<Chem>Cl_2</Chem>} bm="gas beracun" en="toxic gas" colour={COLOURS.chlorine} />
              <div style={{ fontSize: 50, color: COLOURS.transferred, opacity: k(t, [W.props + 0.4, W.props + 0.7], [0, 1]) }}>→</div>
              <div style={{ opacity: k(t, [W.props + 0.6, W.props + 0.9], [0, 1]) }}>
                <Chip t={t} at={W.props + 0.6} title={<Chem>NaCl</Chem>} bm="garam meja" en="table salt" colour="#ffffff" />
              </div>
            </div>
          ) : null}
          <div style={{ position: "absolute", left: Wd * 0.04, top: H * 0.3, display: tall ? "none" : "flex", flexDirection: "column", gap: 14, opacity: k(t, [W.props, W.props + 0.3], [0, 1]) }}>
            <Chip t={t} at={W.props} title={<Chem>Na</Chem>} bm="logam reaktif" en="reactive metal" colour={COLOURS.sodium} />
            <Chip t={t} at={W.props + 0.25} title={<Chem>Cl_2</Chem>} bm="gas beracun" en="toxic gas" colour={COLOURS.chlorine} />
          </div>
          <div style={{ position: "absolute", display: tall ? "none" : undefined, left: Wd * 0.04 + 250, top: H * 0.43, fontSize: 60, color: COLOURS.transferred, opacity: k(t, [W.props + 0.4, W.props + 0.7], [0, 1]) }}>→</div>
          <div style={{ position: "absolute", display: tall ? "none" : undefined, left: Wd * 0.04 + 330, top: H * 0.38, opacity: k(t, [W.props + 0.6, W.props + 0.9], [0, 1]) }}>
            <Chip t={t} at={W.props + 0.6} title={<Chem>NaCl</Chem>} bm="garam meja" en="table salt" colour="#ffffff" />
          </div>
          <Label t={t} at={W.bonding} until={15.5} left={Wd * 0.5} top={H * (tall ? 0.6 : 0.33)}>
            <div style={{ fontSize: 68, fontWeight: 700, color: COLOURS.transferred, textShadow: "0 0 24px rgba(0,0,0,0.7)", transform: `scale(${popIn(t, W.bonding, 0.45)})` }}>
              Itulah ikatan ion!
            </div>
            <div style={{ fontSize: 30, color: COLOURS.label }}>(That's ionic bonding!)</div>
          </Label>
        </AbsoluteFill>
      ) : null}

      {subs ? <Subtitles cues={sceneCues(7, subCues(tall))} tall={tall} /> : null}
      {audio ? (
        <>
          <Voice scene={7} />
          {music ? <SceneMusic seconds={SCENE7_SECONDS} startAt={146} /> : null}
          <Sfx
            scene={7}
            cues={[
              ...STEPS.map((s): [number, string, number] => [s.at, "tick", 0.22]),
              [8.9, "whoosh", 0.16],
              [W.compound, "sparkle", 0.12],
              [W.props + 0.6, "pop", 0.14],
              [W.bonding, "chime", 0.16],
              [W.bonding + 0.1, "blip", 0.14],
            ]}
          />
        </>
      ) : null}
    </Background>
  );
};

// End card: title only, no voice credit (owner's decision).
export const EndCard: React.FC<SceneProps> = () => {
  const { t } = useT();
  const o = k(t, [0, 0.5, 2.5, 3.0], [0, 1, 1, 0]);
  return (
    <Background>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", opacity: o }}>
        <div style={{ fontSize: 96, fontWeight: 700, transform: `translateY(${k(t, [0, 0.6], [20, 0])}px)` }}>Ikatan Ion</div>
        <div style={{ fontSize: 42, color: COLOURS.muted }}>(Ionic Bonding)</div>
        <div style={{ width: 160, height: 4, background: COLOURS.transferred, borderRadius: 2, margin: "26px 0" }} />
        <div style={{ fontSize: 38, color: COLOURS.transferred, fontWeight: 700 }}>Kimia Tingkatan 4 KSSM</div>
        <div style={{ fontSize: 28, color: COLOURS.muted }}>(Form 4 KSSM Chemistry)</div>
      </AbsoluteFill>
    </Background>
  );
};
