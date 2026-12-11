/* ==================================================================
 * SHORT — JavaScript vs TypeScript. Peter-pattern comparison test:
 * frame-0 hook, numbered sections, verdict ending. 84 s.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { JstsScenes } from "./scenes";
import { JSTS } from "./timing";
import { GOLD } from "../../video-7-http/lesson";

export const DUR_JSTS = JSTS[JSTS.length - 1].e + 48;

export const ShortJsts: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={JSTS}
      mix="short-jsts-mix.wav"
      n="08 · 09"
      topic="JS VS TS"
      color={GOLD}
      stages={["HOOK", "CODE", "TYPES", "EDITOR", "COST", "VERDICT"]}
      marks={[0, 2, 7, 12, 15, 19]}
      outroFrame={JSTS[JSTS.length - 1].e + 18}
    >
      <JstsScenes f={f} L={JSTS} />
    </ShortShell>
  );
};
