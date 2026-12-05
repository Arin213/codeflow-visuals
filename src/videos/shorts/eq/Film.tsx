/* ==================================================================
 * SHORT 6 — == . 1080×1920, 27s. Hook text in the first frame, a
 * change every 2–3s, 120 BPM bed, loop cut right after the payoff.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail, TitleBlock } from "../../video-7-shorts/parts";
import { EqScenes } from "./scenes";
import { EQ, type Line } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_EQ = EQ[EQ.length - 1].e + 48;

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

export const ShortEq: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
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
    </Shell>
  );
};
