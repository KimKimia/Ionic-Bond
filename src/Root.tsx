import React from "react";
import { Composition, Still } from "remotion";
import { TestAtom } from "./test/TestAtom";
import { ContinuitySheetA, ContinuitySheetB } from "./reference/ContinuitySheet";
import { MascotConcepts } from "./reference/MascotConcepts";
import { Keyframe } from "./storyboard/Keyframe";
import { Board } from "./storyboard/Board";
import { Scene1, SCENE1_SECONDS } from "./scenes/Scene1";
import { Scene2, SCENE2_SECONDS } from "./scenes/Scene2";
import { Scene3, SCENE3_SECONDS } from "./scenes/Scene3";
import { Scene4, SCENE4_SECONDS } from "./scenes/Scene4";
import { Scene5, SCENE5_SECONDS } from "./scenes/Scene5";
import { Scene6, SCENE6_SECONDS } from "./scenes/Scene6";
import { Scene7, SCENE7_SECONDS, EndCard, END_SECONDS } from "./scenes/Scene7";
import { Full, FULL_SECONDS } from "./scenes/Full";
import { StyleAtoms, StyleLattice, StyleTransfer } from "./versionB/StyleFrames";
import { Scene1B, SCENE1B_SECONDS } from "./versionB/Scene1B";
import { Scene2B, SCENE2B_SECONDS } from "./versionB/Scene2B";
import { Scene3B, SCENE3B_SECONDS } from "./versionB/Scene3B";
import { Scene4B, SCENE4B_SECONDS } from "./versionB/Scene4B";
import { Scene5B, SCENE5B_SECONDS } from "./versionB/Scene5B";
import { Scene6B, SCENE6B_SECONDS } from "./versionB/Scene6B";
import { Scene7B, SCENE7B_SECONDS, EndCardB, ENDB_SECONDS } from "./versionB/Scene7B";
import { FullB, FULLB_SECONDS } from "./versionB/FullB";
import { R2_SECONDS, SCENES_B, ViewingOne, ViewingTwo, withCut } from "./versionB/ResearchB";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Stage 1 technical test only - not part of the final video */}
      <Composition id="TestAtom" component={TestAtom} durationInFrames={150} fps={30} width={1920} height={1080} />
      {/* Version B (tabletop look): style frames for approval */}
      <Still id="B-Style1-Atoms" component={StyleAtoms} width={1920} height={1080} />
      <Still id="B-Style2-Transfer" component={StyleTransfer} width={1920} height={1080} />
      <Still id="B-Style3-Lattice" component={StyleLattice} width={1920} height={1080} />
      <Composition id="B-Scene1" component={Scene1B} durationInFrames={SCENE1B_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-Scene2" component={Scene2B} durationInFrames={SCENE2B_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-Scene3" component={Scene3B} durationInFrames={SCENE3B_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-Scene4" component={Scene4B} durationInFrames={SCENE4B_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-Scene5" component={Scene5B} durationInFrames={SCENE5B_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-Scene6" component={Scene6B} durationInFrames={SCENE6B_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-Scene7" component={Scene7B} durationInFrames={SCENE7B_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-EndCard" component={EndCardB} durationInFrames={ENDB_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="B-Full" component={FullB} durationInFrames={FULLB_SECONDS * 30} fps={30} width={1920} height={1080} />
      {/* research version (Version B v1.0): Viewing 1 and Viewing 2 for the student modules */}
      <Composition id="R1-Full" component={ViewingOne} durationInFrames={FULLB_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="R2-Full" component={ViewingTwo} durationInFrames={R2_SECONDS * 30} fps={30} width={1920} height={1080} />
      {(["v1", "v2"] as const).flatMap((cut) =>
        SCENES_B.map(({ id, C, s }) => (
          <Composition key={`${cut}${id}`} id={`R${cut[1]}-${id}`} component={withCut(cut, C)} durationInFrames={s * 30} fps={30} width={1920} height={1080} />
        )),
      )}
      {/* Stage 2 reference images */}
      <Still id="ContinuitySheetA" component={ContinuitySheetA} width={1920} height={1080} />
      <Still id="ContinuitySheetB" component={ContinuitySheetB} width={1920} height={1080} />
      <Still id="MascotConcepts" component={MascotConcepts} width={1920} height={1080} />
      {/* Scene production */}
      <Composition id="Scene1" component={Scene1} durationInFrames={SCENE1_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="Scene2" component={Scene2} durationInFrames={SCENE2_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="Scene3" component={Scene3} durationInFrames={SCENE3_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="Scene4" component={Scene4} durationInFrames={SCENE4_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="Scene5" component={Scene5} durationInFrames={SCENE5_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="Scene6" component={Scene6} durationInFrames={SCENE6_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="Scene7" component={Scene7} durationInFrames={SCENE7_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="EndCard" component={EndCard} durationInFrames={END_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="Full" component={Full} durationInFrames={FULL_SECONDS * 30} fps={30} width={1920} height={1080} />
      {/* 9:16 reframed version: same scenes, portrait layouts chosen from the composition size */}
      <Composition id="Full9x16" component={Full} durationInFrames={FULL_SECONDS * 30} fps={30} width={1080} height={1920} />
      <Composition id="Scene1v" component={Scene1} durationInFrames={SCENE1_SECONDS * 30} fps={30} width={1080} height={1920} />
      <Composition id="Scene2v" component={Scene2} durationInFrames={SCENE2_SECONDS * 30} fps={30} width={1080} height={1920} />
      <Composition id="Scene3v" component={Scene3} durationInFrames={SCENE3_SECONDS * 30} fps={30} width={1080} height={1920} />
      <Composition id="Scene4v" component={Scene4} durationInFrames={SCENE4_SECONDS * 30} fps={30} width={1080} height={1920} />
      <Composition id="Scene5v" component={Scene5} durationInFrames={SCENE5_SECONDS * 30} fps={30} width={1080} height={1920} />
      <Composition id="Scene6v" component={Scene6} durationInFrames={SCENE6_SECONDS * 30} fps={30} width={1080} height={1920} />
      <Composition id="Scene7v" component={Scene7} durationInFrames={SCENE7_SECONDS * 30} fps={30} width={1080} height={1920} />
      {/* Stage 4 storyboard */}
      <Still id="KF16" component={Keyframe} width={1920} height={1080} defaultProps={{ id: "2A", guides: true }} />
      <Still id="KF9" component={Keyframe} width={1080} height={1920} defaultProps={{ id: "2A", guides: true }} />
      <Still id="Board" component={Board} width={1920} height={1080} defaultProps={{ scene: 1 }} />
    </>
  );
};
