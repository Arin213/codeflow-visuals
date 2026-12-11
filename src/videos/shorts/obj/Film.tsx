/* ==================================================================
 * SHORT 7 — object identity. 1080×1920, 29s. Built to the strategy
 * sheet: no title card, frame 0 is the contradiction, code 48 /
 * result 56, one problem, one payoff.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { ObjScenes } from "./scenes";
import { OBJ } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_OBJ = OBJ[OBJ.length - 1].e + 48;

export const ShortObj: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={OBJ}
      mix="short-obj-mix.wav"
      n="08 · 08"
      topic="OBJECTS"
      color={CORAL}
      stages={["COMPARE", "ADDRESS", "SAME", "RULE"]}
      marks={[0, 3, 5, 7]}
      outroFrame={OBJ[OBJ.length - 1].e + 18}
    >
      <ObjScenes f={f} L={OBJ} />
    </ShortShell>
  );
};
