/* ==================================================================
 * SHORT 6 — toFixed(). 1080×1920, 29s. Hook in the first frame:
 * one line of code, one answer that looks wrong.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { ToFixedScenes } from "./scenes";
import { TOFIXED } from "./timing";
import { GOLD } from "../../video-7-http/lesson";

export const DUR_TOFIXED = TOFIXED[TOFIXED.length - 1].e + 48;

export const ShortToFixed: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={TOFIXED}
      mix="short-tofixed-mix.wav"
      n="08 · 05"
      topic="TOFIXED"
      eyebrow="THE ROUNDING THAT LIES"
      title={"One point\nzero zero five."}
      color={GOLD}
      stages={["ANSWER", "STORED", "BINARY", "MONEY"]}
      marks={[0, 2, 4, 6]}
      outroFrame={TOFIXED[TOFIXED.length - 1].e}
    >
      <ToFixedScenes f={f} L={TOFIXED} />
    </ShortShell>
  );
};
