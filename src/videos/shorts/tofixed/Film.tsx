/* ==================================================================
 * SHORT 6 — toFixed(). 1080×1920, 29s. Hook in the first frame:
 * one line of code, one answer that looks wrong.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail, TitleBlock } from "../../video-7-shorts/parts";
import { ToFixedScenes } from "./scenes";
import { TOFIXED, type Line } from "./timing";
import { GOLD } from "../../video-7-http/lesson";

export const DUR_TOFIXED = TOFIXED[TOFIXED.length - 1].e + 48;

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

export const ShortToFixed: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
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
    </Shell>
  );
};
