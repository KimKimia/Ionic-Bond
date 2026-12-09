// Version B · Scene 7 – Rumusan (Recap), 15 s, + end card (3 s). Tabletop look.
// Same narration, subtitles, beat times, music and SFX as Version A Scene 7.
// The recap panels are frames rendered from the actual Version B scenes (tools/render_recap.mjs B): no new designs.
// 7B pulls back out of the salt on the bench from Scene 1 (the reverse of the opening zoom).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Chem } from "../Chem";
import { COLOURS } from "../science/constants";
import { fontFamily } from "../fonts";
import { Subtitles, sceneCues } from "../components/Subtitles";
import { SceneMusic, Sfx, Voice, k, popIn, useT } from "../scenes/common";
import { DeskMagnifier, SaltDish } from "./Scene1B";
import { B, TableStage, TCam, lerpCam } from "./Tabletop";
import { RESEARCH_LINES, RESEARCH_VERSION, useCut } from "./research";

export const SCENE7B_SECONDS = 15;
export const ENDB_SECONDS = 3;

const STEPS = [
  { img: "atom", bm: "Atom", en: "Atoms", at: 1.82 },
  { img: "transfer", bm: "Pemindahan elektron", en: "Electron transfer", at: 3.02 },
  { img: "ion", bm: "Ion", en: "Ions", at: 4.8 },
  { img: "attraction", bm: "Tarikan elektrostatik", en: "Electrostatic attraction", at: 5.88 },
  { img: "lattice", bm: "Kekisi ion", en: "Ionic lattice", at: 7.6 },
];
const Wd = { short: 0.7, compound: 9.24, props: 10.64, bonding: 11.72 };

const SALT_X = 1.6;
const C = (x: number, y: number, z: number, tx: number, ty: number, fov = 32): TCam => ({ pos: [x, y, z], target: [tx, ty, 0], fov });
const CLOSE = C(SALT_X, 0.85, 0.9, SALT_X, 0.45, 40); // inside the magnifier, as at the end of Scene 1
const WIDE = C(0.4, 4.1, 13.5, 0.4, 2.2); // table low in frame: room for the text above the magnifier

const Chip: React.FC<{ title: React.ReactNode; bm: string; en: string; colour: string; at: number; t: number }> = ({ title, bm, en, colour, at, t }) => (
  <div style={{ textAlign: "center", padding: "10px 22px", background: "rgba(20,12,6,0.82)", borderLeft: `3px solid ${colour}`, transform: `scale(${popIn(t, at)})` }}>
    <div style={{ fontSize: 36, fontWeight: 700, color: colour }}>{title}</div>
    <div style={{ fontSize: 24, fontWeight: 700 }}>{bm}</div>
    <div style={{ fontSize: 18, color: B.muted }}>({en})</div>
  </div>
);

export const Scene7B: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = ({ music = true, subs = true, audio = true }) => {
  const { t, W, H } = useT(7);
  const lab = (at: number, until: number) => k(t, [at, at + 0.35, until - 0.3, until], [0, 1, 1, 0]);
  const recapO = k(t, [0, 0.3, 8.9, 9.4], [0, 1, 1, 0]);
  const tableO = k(t, [8.9, 9.5], [0, 1]);
  const pull = k(t, [9.0, 12.2], [0, 1]);
  const cam = lerpCam(CLOSE, WIDE, 1 - Math.pow(1 - pull, 2.2));
  const w = 330;
  const { cut, research } = useCut();
  // each cut shows recap pictures taken from its own scenes (Viewing 1's carry no written answers)
  const recapDir = cut === "v1" ? "recapR1" : cut === "v2" ? "recapR2" : "recapB";

  return (
    <AbsoluteFill style={{ background: B.bg, fontFamily, color: B.label }}>
      {/* 7A: five steps light up as they are spoken */}
      <AbsoluteFill style={{ opacity: recapO, background: "radial-gradient(ellipse at 50% 60%, #2a1c12 0%, #0b0806 70%)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.13, textAlign: "center", opacity: lab(Wd.short - 0.4, 9.3) }}>
          <div style={{ fontSize: 54, fontWeight: 700, color: B.gold }}>Ringkasnya</div>
          <div style={{ fontSize: 28, color: B.muted }}>(In short)</div>
        </div>
        <div style={{ position: "absolute", left: 0, top: H * 0.33, width: W, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          {STEPS.map((s, i) => {
            const lit = k(t, [s.at - 0.1, s.at + 0.25], [0, 1]);
            return (
              <React.Fragment key={s.img}>
                <div style={{ textAlign: "center", width: w, opacity: 0.28 + 0.72 * lit, transform: `scale(${0.94 + 0.06 * lit + 0.05 * k(t, [s.at, s.at + 0.2, s.at + 0.6], [0, 1, 0])})` }}>
                  <Img
                    src={staticFile(`${recapDir}/${s.img}.jpg`)}
                    style={{ width: w, height: (w * 9) / 16, objectFit: "cover", border: `3px solid ${lit > 0.5 ? B.gold : "#4a3524"}`, boxShadow: lit > 0.5 ? `0 0 24px rgba(255,201,77,${0.35 * lit})` : "none" }}
                  />
                  <div style={{ fontSize: 27, fontWeight: 700, marginTop: 8 }}>
                    {i + 1}. {s.bm}
                  </div>
                  <div style={{ fontSize: 20, color: B.muted }}>({s.en})</div>
                </div>
                {i < STEPS.length - 1 ? <div style={{ fontSize: 40, color: B.gold, opacity: k(t, [STEPS[i + 1].at - 0.2, STEPS[i + 1].at], [0.2, 1]) }}>→</div> : null}
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* 7B: back out of the salt we use every day */}
      {tableO > 0.001 ? (
        <AbsoluteFill style={{ opacity: tableO }}>
          <TableStage c={cam} W={W} H={H} fx={cam.target[0]}>
            <group position={[SALT_X, 0, 0]}>
              <SaltDish />
              <DeskMagnifier />
            </group>
          </TableStage>
          <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(255,240,220,0) 0%, rgba(11,8,6,${k(t, [9.0, 9.9], [1, 0])}) 60%)` }} />
          {/* research: "new compound, new properties" is gone (also cut from the voice); the closing says what the
              ionic bond IS: the attraction between the ions, not the electron transfer */}
          {research ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.05, display: "flex", justifyContent: "center", opacity: lab(Wd.compound, 15.5) }}>
              <div style={{ textAlign: "center", padding: "14px 30px", borderLeft: `3px solid ${B.gold}`, background: "rgba(20,12,6,0.8)", transform: `scale(${0.96 + 0.04 * popIn(t, Wd.compound, 0.5)})` }}>
                <div style={{ fontSize: 44, fontWeight: 700 }}>
                  <span style={{ color: B.gold }}>Ikatan ion</span> = tarikan elektrostatik antara ion bercas berlawanan
                </div>
                <div style={{ fontSize: 24, color: B.muted }}>(Ionic bond = the electrostatic attraction between oppositely charged ions)</div>
                <div style={{ fontSize: 24, marginTop: 8, opacity: k(t, [Wd.compound + 1.2, Wd.compound + 1.6], [0, 1]) }}>
                  Pemindahan elektron menerangkan bagaimana ion terbentuk.{" "}
                  <span style={{ color: B.muted }}>(Electron transfer explains how the ions form.)</span>
                </div>
              </div>
            </div>
          ) : null}
          <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.06, display: research ? "none" : "flex", justifyContent: "center", opacity: lab(Wd.compound, 15.5) }}>
            <div style={{ textAlign: "center", padding: "12px 28px", borderLeft: `3px solid ${B.gold}`, background: "rgba(20,12,6,0.66)" }}>
              <div style={{ fontSize: 46, fontWeight: 700 }}>
                Sebatian baharu
                {t > Wd.props ? <span style={{ display: "inline-block", transform: `scale(${popIn(t, Wd.props)})` }}>, sifat baharu</span> : null}
              </div>
              <div style={{ fontSize: 24, color: B.muted }}>(New compound{t > Wd.props ? ", new properties" : ""})</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: W * 0.04, top: H * 0.27, display: research ? "none" : "flex", flexDirection: "column", gap: 14, opacity: k(t, [Wd.props, Wd.props + 0.3], [0, 1]) }}>
            <Chip t={t} at={Wd.props} title={<Chem>Na</Chem>} bm="logam reaktif" en="reactive metal" colour={B.sodium} />
            <Chip t={t} at={Wd.props + 0.25} title={<Chem>Cl_2</Chem>} bm="gas beracun" en="toxic gas" colour={B.chlorine} />
          </div>
          <div style={{ position: "absolute", left: W * 0.04 + 250, top: H * 0.4, fontSize: 60, color: B.gold, opacity: research ? 0 : k(t, [Wd.props + 0.4, Wd.props + 0.7], [0, 1]) }}>→</div>
          <div style={{ position: "absolute", left: W * 0.04 + 330, top: H * 0.35, opacity: research ? 0 : k(t, [Wd.props + 0.6, Wd.props + 0.9], [0, 1]) }}>
            <Chip t={t} at={Wd.props + 0.6} title={<Chem>NaCl</Chem>} bm="garam meja" en="table salt" colour="#ffffff" />
          </div>
          <div style={{ position: "absolute", left: W * 0.5, top: H * 0.24, width: W * 0.48, textAlign: "center", opacity: lab(Wd.bonding, 15.5) }}>
            <div style={{ fontSize: 68, fontWeight: 700, color: B.gold, textShadow: "0 0 24px rgba(0,0,0,0.8)", transform: `scale(${popIn(t, Wd.bonding, 0.45)})` }}>Itulah ikatan ion!</div>
            <div style={{ fontSize: 30, color: B.label, textShadow: "0 0 12px #000" }}>(That's ionic bonding!)</div>
          </div>
        </AbsoluteFill>
      ) : null}

      {subs ? <Subtitles cues={sceneCues(7, 52, research ? RESEARCH_LINES : undefined)} /> : null}
      {audio ? (
        <>
          <Voice scene={7} />
          {music ? <SceneMusic seconds={SCENE7B_SECONDS} startAt={146} /> : null}
          <Sfx
            scene={7}
            cues={[
              ...STEPS.map((s): [number, string, number] => [s.at, "tick", 0.22]),
              [8.9, "whoosh", 0.16],
              [Wd.compound, "sparkle", 0.12],
              ...(research ? [] : [[Wd.props + 0.6, "pop", 0.14] as [number, string, number]]),
              [Wd.bonding, "chime", 0.16],
              [Wd.bonding + 0.1, "blip", 0.14],
            ]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// End card: title only, no voice credit (owner's decision). Same text as Version A, tabletop colours.
export const EndCardB: React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }> = () => {
  const { t, H } = useT();
  const { research } = useCut();
  const o = k(t, [0, 0.5, 2.5, 3.0], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #2a1c12 0%, #0b0806 70%)", fontFamily, color: B.label }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", opacity: o }}>
        <div style={{ fontSize: 96, fontWeight: 700, transform: `translateY(${k(t, [0, 0.6], [20, 0])}px)` }}>Ikatan Ion</div>
        <div style={{ fontSize: 42, color: B.muted }}>(Ionic Bonding)</div>
        <div style={{ width: 160, height: 3, background: B.gold, margin: "26px 0" }} />
        <div style={{ fontSize: 38, color: B.gold, fontWeight: 700 }}>Kimia Tingkatan 4 KSSM</div>
        <div style={{ fontSize: 28, color: B.muted }}>(Form 4 KSSM Chemistry)</div>
        {research ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.86, fontSize: 22, color: B.muted, lineHeight: 1.5 }}>
            Versi {RESEARCH_VERSION} (Dis 2026) · Fon: Poppins (SIL OFL 1.1) · Muzik & kesan bunyi: asal
            <br />
            (Version {RESEARCH_VERSION}, Dec 2026 · Font: Poppins, SIL Open Font License 1.1 · Music & sound effects: original)
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
