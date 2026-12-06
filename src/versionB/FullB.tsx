// Version B full film (16:9): Scenes 1–7 + end card = 164 s, the same timeline and continuous music bed as Version A.
import React from "react";
import { Audio, Series, interpolate, staticFile, useVideoConfig } from "remotion";
import { Scene1B, SCENE1B_SECONDS } from "./Scene1B";
import { Scene2B, SCENE2B_SECONDS } from "./Scene2B";
import { Scene3B, SCENE3B_SECONDS } from "./Scene3B";
import { Scene4B, SCENE4B_SECONDS } from "./Scene4B";
import { Scene5B, SCENE5B_SECONDS } from "./Scene5B";
import { Scene6B, SCENE6B_SECONDS } from "./Scene6B";
import { Scene7B, SCENE7B_SECONDS, EndCardB, ENDB_SECONDS } from "./Scene7B";
import { FULL_SECONDS } from "../scenes/Full";

export const PARTS_B = [
  { C: Scene1B, s: SCENE1B_SECONDS },
  { C: Scene2B, s: SCENE2B_SECONDS },
  { C: Scene3B, s: SCENE3B_SECONDS },
  { C: Scene4B, s: SCENE4B_SECONDS },
  { C: Scene5B, s: SCENE5B_SECONDS },
  { C: Scene6B, s: SCENE6B_SECONDS },
  { C: Scene7B, s: SCENE7B_SECONDS },
  { C: EndCardB, s: ENDB_SECONDS },
];
export const FULLB_SECONDS = PARTS_B.reduce((a, p) => a + p.s, 0);
if (FULLB_SECONDS !== FULL_SECONDS) throw new Error(`Version B must match Version A's length (${FULL_SECONDS} s), got ${FULLB_SECONDS}`);

export const FullB: React.FC = () => {
  const { fps } = useVideoConfig();
  const T = FULLB_SECONDS * fps;
  return (
    <>
      <Series>
        {PARTS_B.map(({ C, s }, i) => (
          <Series.Sequence key={i} durationInFrames={s * fps}>
            <C music={false} />
          </Series.Sequence>
        ))}
      </Series>
      {/* same music envelope as Version A's Full */}
      <Audio
        src={staticFile("audio/music/bed.ogg")}
        volume={(f) =>
          interpolate(f, [0, 15, 13.9 * fps, 14.5 * fps, T - 3 * fps, T - 2.2 * fps, T - 0.8 * fps, T], [0, 1, 1, 0.75, 0.75, 1, 1, 0], {
            extrapolateRight: "clamp",
          })
        }
      />
    </>
  );
};
