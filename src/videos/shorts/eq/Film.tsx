/* ==================================================================
 * SHORT 6 — == . 1080×1920, 27s. Hook text in the first frame, a
 * change every 2–3s, 120 BPM bed, loop cut right after the payoff.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { EqScenes } from "./scenes";
import { EQ } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_EQ = EQ[EQ.length - 1].e + 48;

export const ShortEq: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={EQ}
      mix="short-eq-mix.wav"
      n="08 · 03"
      topic="DOUBLE EQUALS"
      eyebrow="THE COMPARISON THAT LIES"
      title={"This is\ntrue."}
      color={CORAL}
      stages={["COMPARE", "FLIP", "ZERO", "STRICT"]}
      marks={[0, 2, 3, 5]}
      outroFrame={EQ[EQ.length - 1].e}
    >
      <EqScenes f={f} L={EQ} />
    </ShortShell>
  );
};
