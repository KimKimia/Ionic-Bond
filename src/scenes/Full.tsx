// The full film (16:9): Scenes 1-7 + end card = 164 s. One continuous music bed under all scenes.
import React from "react";
import { Audio, Series, interpolate, staticFile, useVideoConfig } from "remotion";
import { Scene1, SCENE1_SECONDS } from "./Scene1";
import { Scene2, SCENE2_SECONDS } from "./Scene2";
import { Scene3, SCENE3_SECONDS } from "./Scene3";
import { Scene4, SCENE4_SECONDS } from "./Scene4";
import { Scene5, SCENE5_SECONDS } from "./Scene5";
import { Scene6, SCENE6_SECONDS } from "./Scene6";
import { Scene7, SCENE7_SECONDS, EndCard, END_SECONDS } from "./Scene7";

export const PARTS = [
  { C: Scene1, s: SCENE1_SECONDS },
  { C: Scene2, s: SCENE2_SECONDS },
  { C: Scene3, s: SCENE3_SECONDS },
  { C: Scene4, s: SCENE4_SECONDS },
  { C: Scene5, s: SCENE5_SECONDS },
  { C: Scene6, s: SCENE6_SECONDS },
  { C: Scene7, s: SCENE7_SECONDS },
  { C: EndCard, s: END_SECONDS },
];
export const FULL_SECONDS = PARTS.reduce((a, p) => a + p.s, 0);
if (FULL_SECONDS !== 164 || FULL_SECONDS >= 180) throw new Error(`Full length must be 164 s (got ${FULL_SECONDS})`);

export const Full: React.FC = () => {
  const { fps } = useVideoConfig();
  const T = FULL_SECONDS * fps;
  return (
    <>
      <Series>
        {PARTS.map(({ C, s }, i) => (
          <Series.Sequence key={i} durationInFrames={s * fps}>
            <C music={false} />
          </Series.Sequence>
        ))}
      </Series>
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
