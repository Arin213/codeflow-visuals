/* ==================================================================
 * SHORT 6 — coercion. 1080×1920, 33s. Hook lands on frame 0: two
 * rows, same inputs, contradictory results. Series shape matches the
 * sort and toFixed shorts so the channel reads as one thing.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { CoerceScenes } from "./scenes";
import { COERCE } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_COERCE = COERCE[COERCE.length - 1].e + 48;

export const ShortCoerce: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={COERCE}
      mix="short-coerce-mix.wav"
      n="08 · 06"
      topic="COERCION"
      eyebrow="THE OPERATOR THAT LIES"
      title={"Same inputs.\nTwo answers."}
      color={CORAL}
      stages={["INPUTS", "PLUS", "MINUS", "RULE"]}
      marks={[0, 4, 5, 6]}
      outroFrame={COERCE[COERCE.length - 1].e}
    >
      <CoerceScenes f={f} L={COERCE} />
    </ShortShell>
  );
};
