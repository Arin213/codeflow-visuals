/* ==================================================================
 * SHORT 5b — toFixed, rebuilt. No title card: frame 0 is the hook.
 * 128bpm punch bed. Vertical 1080×1920.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { ToFixedScenes } from "./scenes";
import { TOFIXED2 } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_TOFIXED2 = TOFIXED2[TOFIXED2.length - 1].e + 48;

export const ShortToFixed2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={TOFIXED2}
      mix="short-tofixed2-mix.wav"
      n="08 · 05"
      topic="TOFIXED"
      color={CORAL}
      stages={["ANSWER", "STORED", "ROUNDS", "MONEY"]}
      marks={[0, 4, 5, 6]}
      outroFrame={TOFIXED2[TOFIXED2.length - 1].e}
    >
      <ToFixedScenes f={f} L={TOFIXED2} />
    </ShortShell>
  );
};
