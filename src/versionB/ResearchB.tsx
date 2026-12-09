// Research version (Version B v1.0): the two cuts for the owner's student modules (docs/research-version-plan.md).
//  - Viewing 1 (R1-Full, 164 s): same film, sound off for narration, no subtitles, written answers hidden.
//  - Viewing 2 (R2-Full, 179 s): narration + subtitles, and three 5 s Henti cards over frozen frames:
//      Henti 1 just after the electron lands (Scene 3), Henti 2 at the Scene 3/4 cut (before the counts are spoken),
//      Henti 3 after the lattice is built (Scene 6, before "each ion is surrounded by six...").
//    Each answer appears only after its card. The music pauses during the cards (it follows the film's own time).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, Series, interpolate, staticFile, useVideoConfig } from "remotion";
import { CutCtx, Cut } from "./research";
import { HENTI_SECONDS, HentiCard, HentiFrame } from "./ResearchUI";
import { FullB, FULLB_SECONDS, PARTS_B } from "./FullB";
import { HENTI1_DESIGN_T } from "./Scene3B";
import { HENTI3_DESIGN_T } from "./Scene6B";
import { realT } from "../scenes/timewarp";

const FPS = 30;
type SceneC = React.FC<{ music?: boolean; subs?: boolean; audio?: boolean }>;
type Seg =
  | { kind: "scene"; C: SceneC; a: number; b: number; film0: number } // scene-local frames [a, b); film0 = scene start in the 164 s film
  | { kind: "henti"; n: 1 | 2 | 3; C: SceneC; at: number }; // freeze the scene at local frame `at`

const H1 = Math.round(realT(3, HENTI1_DESIGN_T) * FPS);
const H3 = Math.round(realT(6, HENTI3_DESIGN_T) * FPS);

const buildV2 = (): Seg[] => {
  const segs: Seg[] = [];
  let film0 = 0;
  PARTS_B.forEach(({ C, s }, i) => {
    const n = s * FPS;
    const scene = i + 1; // PARTS_B: Scene1B ... Scene7B, then the end card
    const split = scene === 3 ? H1 : scene === 6 ? H3 : null;
    if (split !== null) {
      segs.push({ kind: "scene", C, a: 0, b: split, film0 });
      segs.push({ kind: "henti", n: scene === 3 ? 1 : 3, C, at: split - 1 });
      segs.push({ kind: "scene", C, a: split, b: n, film0 });
    } else segs.push({ kind: "scene", C, a: 0, b: n, film0 });
    if (scene === 3) segs.push({ kind: "henti", n: 2, C, at: n - 1 });
    film0 += n;
  });
  return segs;
};
export const SEGS_V2 = buildV2();
export const R2_SECONDS = FULLB_SECONDS + 3 * HENTI_SECONDS;
if (SEGS_V2.filter((x) => x.kind === "henti").length !== 3) throw new Error("Viewing 2: three Henti cards");
if (SEGS_V2.reduce((s, x) => s + (x.kind === "scene" ? x.b - x.a : HENTI_SECONDS * FPS), 0) !== R2_SECONDS * FPS) throw new Error("Viewing 2 length");

// the approved film's music envelope, as a function of film time (frames)
const T = FULLB_SECONDS * FPS;
const env = (f: number) =>
  interpolate(f, [0, 15, 13.9 * FPS, 14.5 * FPS, T - 3 * FPS, T - 2.2 * FPS, T - 0.8 * FPS, T], [0, 1, 1, 0.75, 0.75, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const ViewingTwo: React.FC = () => {
  const { fps } = useVideoConfig();
  let out = 0;
  const music: React.ReactNode[] = [];
  const parts = SEGS_V2.map((seg, i) => {
    if (seg.kind === "henti") {
      const node = (
        <Series.Sequence key={i} durationInFrames={HENTI_SECONDS * fps}>
          <HentiFrame>
            <Freeze frame={seg.at}>
              <seg.C music={false} subs={false} audio={false} />
            </Freeze>
          </HentiFrame>
          <HentiCard n={seg.n} />
          <Audio src={staticFile("audio/sfx/chime.wav")} volume={0.12} />
        </Series.Sequence>
      );
      out += HENTI_SECONDS * fps;
      return node;
    }
    const len = seg.b - seg.a;
    const nearHenti = (j: number) => SEGS_V2[j]?.kind === "henti";
    const fadeIn = nearHenti(i - 1) ? 8 : 0;
    const fadeOut = nearHenti(i + 1) ? 8 : 0;
    const c0 = seg.film0 + seg.a;
    music.push(
      <Sequence key={`m${i}`} from={out} durationInFrames={len}>
        <Audio
          src={staticFile("audio/music/bed.ogg")}
          startFrom={c0}
          volume={(f) => env(c0 + f) * (fadeIn ? Math.min(1, f / fadeIn) : 1) * (fadeOut ? Math.min(1, (len - f) / fadeOut) : 1)}
        />
      </Sequence>,
    );
    out += len;
    return (
      <Series.Sequence key={i} durationInFrames={len}>
        {/* start the scene part-way through: its voice, subtitles and effects carry on from the same point */}
        <Sequence from={-seg.a}>
          <seg.C music={false} />
        </Sequence>
      </Series.Sequence>
    );
  });
  return (
    <CutCtx.Provider value="v2">
      <AbsoluteFill style={{ background: "#0b0806" }}>
        <Series>{parts}</Series>
        {music}
      </AbsoluteFill>
    </CutCtx.Provider>
  );
};

export const ViewingOne: React.FC = () => (
  <CutCtx.Provider value="v1">
    <FullB />
  </CutCtx.Provider>
);

// single scenes of either cut (checks, recap pictures)
export const withCut = (cut: Cut, C: SceneC): SceneC => {
  const Wrapped: SceneC = (props) => (
    <CutCtx.Provider value={cut}>
      <C {...props} />
    </CutCtx.Provider>
  );
  return Wrapped;
};
export const SCENES_B: { id: string; C: SceneC; s: number }[] = PARTS_B.map((p, i) => ({ id: i < 7 ? `Scene${i + 1}` : "EndCard", C: p.C, s: p.s }));
