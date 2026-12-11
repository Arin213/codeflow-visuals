/* ==================================================================
 * SHORT 4 — hoisting. 1080×1920, 36s, built to the short-form-video
 * skill: hook text inside the first frame, a change every 2–3s,
 * 120 BPM bed, loop cut right after the payoff.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { HoistScenes } from "./scenes";
import { HOIST } from "./timing";
import { MINT } from "../../video-7-http/lesson";

export const DUR_HOIST = HOIST[HOIST.length - 1].e + 12;

export const ShortHoist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={HOIST}
      mix="short-hoist-mix.wav"
      n="08 · 01"
      topic="HOISTING"
      eyebrow="THE 30-SECOND INTERVIEW ANSWER"
      title={"Three lines.\nThree\nanswers."}
      color={MINT}
      stages={["HOIST", "VAR", "TDZ", "ORDER"]}
      marks={[0, 2, 3, 5, 8]}
      outroAt={9}
    >
      <HoistScenes f={f} L={HOIST} />
    </ShortShell>
  );
};
