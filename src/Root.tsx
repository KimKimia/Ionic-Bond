import React from "react";
import { Composition } from "remotion";
import { TestAtom } from "./test/TestAtom";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Stage 1 technical test only - not part of the final video */}
      <Composition
        id="TestAtom"
        component={TestAtom}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
