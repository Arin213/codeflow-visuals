/* ==================================================================
 * SHORT 5 — sort(). 1080×1920, 28s. Built to the short-form-video
 * skill: hook text in the first frame, a change every 2–3s, 120 BPM
 * bed, loop cut right after the payoff.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail, TitleBlock } from "../../video-7-shorts/parts";
import { SortScenes } from "./scenes";
import { SORT, type Line } from "./timing";
import { GOLD } from "../../video-7-http/lesson";

export const DUR_SORT = SORT[SORT.length - 1].e + 12;

const activeIdx = (f: number, L: Line[], marks: number[]) => {
  let k = 0;
  marks.forEach((m, i) => {
    if (f >= L[m].s) k = i;
  });
  return k;
};

const Shell: React.FC<{
  f: number;
  L: Line[];
  mix: string;
  n: string;
  topic: string;
  eyebrow: string;
  title: string;
  color: string;
  stages: string[];
  marks: number[];
  outroAt: number;
  children: React.ReactNode;
}> = ({ f, L, mix, n, topic, eyebrow, title, color, stages, marks, outroAt, children }) => (
  <AbsoluteFill style={{ background: "#080E15" }}>
    <Audio src={staticFile(mix)} />
    <Frame>
      <g transform={`translate(0 ${-26 * op(f, 52, 20)})`}>{children}</g>
      <TitleBlock f={f} eyebrow={eyebrow} title={title} color={color} hold={24} />
      <Hud n={n} topic={topic} f={f} color={color} />
      <Captions f={f} lines={L} />
      <Rail f={f} stages={stages} active={activeIdx(f, L, marks)} color={color} />
      <Outro f={f} at={L[outroAt].s} title="JavaScript Visualized" color={color} />
    </Frame>
  </AbsoluteFill>
);

export const ShortSort: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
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
    </Shell>
  );
};
