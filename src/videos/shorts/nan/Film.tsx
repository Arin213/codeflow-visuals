/* ==================================================================
 * SHORT 7 — NaN is not equal to itself. 1080×1920, 26s.
 * No title card: frame 0 is the comparison and its answer.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { NanScenes } from "./scenes";
import { NAN } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_NAN = NAN[NAN.length - 1].e + 48;

export const ShortNan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={NAN}
      mix="short-nan-mix.wav"
      n="08 · 07"
      topic="NaN"
      color={CORAL}
      stages={["COMPARE", "ORIGIN", "INSTANCE", "FIX"]}
      marks={[0, 2, 4, 5]}
      outroFrame={NAN[NAN.length - 1].e}
    >
      <NanScenes f={f} L={NAN} />
    </ShortShell>
  );
};
