/* ==================================================================
 * SHORT 6 — delete does not delete. 1080×1920, ~23s.
 * Frame 0 carries the whole shock: the hole and the length of 3.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail, TitleBlock } from "../../video-7-shorts/parts";
import { RemoveScenes } from "./scenes";
import { REMOVE, type Line } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_REMOVE = REMOVE[REMOVE.length - 1].e + 48;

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
  outroFrame: number;
  children: React.ReactNode;
}> = ({ f, L, mix, n, topic, eyebrow, title, color, stages, marks, outroFrame, children }) => (
  <AbsoluteFill style={{ background: "#080E15" }}>
    <Audio src={staticFile(mix)} />
    <Frame>
      <g transform={`translate(0 ${-26 * op(f, 52, 20)})`}>{children}</g>
      <TitleBlock f={f} eyebrow={eyebrow} title={title} color={color} hold={24} />
      <Hud n={n} topic={topic} f={f} color={color} />
      <Captions f={f} lines={L} />
      <Rail f={f} stages={stages} active={activeIdx(f, L, marks)} color={color} />
      <Outro f={f} at={outroFrame} title="JavaScript Visualized" color={color} />
    </Frame>
  </AbsoluteFill>
);

export const ShortRemove: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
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
    </Shell>
  );
};
