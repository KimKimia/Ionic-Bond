import React from "react";
import { Composition, Still } from "remotion";
import { TestAtom } from "./test/TestAtom";
import { ContinuitySheetA, ContinuitySheetB } from "./reference/ContinuitySheet";
import { MascotConcepts } from "./reference/MascotConcepts";
import { Keyframe } from "./storyboard/Keyframe";
import { Board } from "./storyboard/Board";
import { Scene1, SCENE1_SECONDS } from "./scenes/Scene1";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Stage 1 technical test only - not part of the final video */}
      <Composition id="TestAtom" component={TestAtom} durationInFrames={150} fps={30} width={1920} height={1080} />
      {/* Stage 2 reference images */}
      <Still id="ContinuitySheetA" component={ContinuitySheetA} width={1920} height={1080} />
      <Still id="ContinuitySheetB" component={ContinuitySheetB} width={1920} height={1080} />
      <Still id="MascotConcepts" component={MascotConcepts} width={1920} height={1080} />
      {/* Scene production */}
      <Composition id="Scene1" component={Scene1} durationInFrames={SCENE1_SECONDS * 30} fps={30} width={1920} height={1080} />
      {/* Stage 4 storyboard */}
      <Still id="KF16" component={Keyframe} width={1920} height={1080} defaultProps={{ id: "2A", guides: true }} />
      <Still id="KF9" component={Keyframe} width={1080} height={1920} defaultProps={{ id: "2A", guides: true }} />
      <Still id="Board" component={Board} width={1920} height={1080} defaultProps={{ scene: 1 }} />
    </>
  );
};
