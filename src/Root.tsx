import React from "react";
import { Composition, Still } from "remotion";
import { TestAtom } from "./test/TestAtom";
import { ContinuitySheetA, ContinuitySheetB } from "./reference/ContinuitySheet";
import { MascotConcepts } from "./reference/MascotConcepts";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Stage 1 technical test only - not part of the final video */}
      <Composition id="TestAtom" component={TestAtom} durationInFrames={150} fps={30} width={1920} height={1080} />
      {/* Stage 2 reference images */}
      <Still id="ContinuitySheetA" component={ContinuitySheetA} width={1920} height={1080} />
      <Still id="ContinuitySheetB" component={ContinuitySheetB} width={1920} height={1080} />
      <Still id="MascotConcepts" component={MascotConcepts} width={1920} height={1080} />
    </>
  );
};
