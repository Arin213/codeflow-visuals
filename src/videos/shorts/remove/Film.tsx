/* ==================================================================
 * SHORT 6 — delete does not delete. 1080×1920, ~23s.
 * Frame 0 carries the whole shock: the hole and the length of 3.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { RemoveScenes } from "./scenes";
import { REMOVE } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_REMOVE = REMOVE[REMOVE.length - 1].e + 48;

export const ShortRemove: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={REMOVE}
      mix="short-remove-mix.wav"
      n="08 · 04"
      topic="DELETE"
      eyebrow="THE METHOD THAT LIES"
      title={"This deletes\nnothing."}
      color={CORAL}
      stages={["DELETE", "HOLE", "LOOPS", "SPLICE"]}
      marks={[0, 2, 3, 5]}
      outroFrame={REMOVE[REMOVE.length - 1].e + 14}
    >
      <RemoveScenes f={f} L={REMOVE} />
    </ShortShell>
  );
};
