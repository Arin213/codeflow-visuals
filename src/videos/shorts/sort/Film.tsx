/* ==================================================================
 * SHORT 5 — sort(). 1080×1920, 28s. Built to the short-form-video
 * skill: hook text in the first frame, a change every 2–3s, 120 BPM
 * bed, loop cut right after the payoff.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { SortScenes } from "./scenes";
import { SORT } from "./timing";
import { GOLD } from "../../video-7-http/lesson";

export const DUR_SORT = SORT[SORT.length - 1].e + 12;

export const ShortSort: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={SORT}
      mix="short-sort-mix.wav"
      n="08 · 02"
      topic="SORT"
      eyebrow="THE METHOD THAT LIES"
      title={"This sorts\nwrong."}
      color={GOLD}
      stages={["SORT", "STRING", "LETTERS", "FIX"]}
      marks={[0, 2, 3, 6]}
      outroAt={7}
    >
      <SortScenes f={f} L={SORT} />
    </ShortShell>
  );
};
