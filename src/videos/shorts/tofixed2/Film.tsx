/* ==================================================================
 * SHORT 5b — toFixed, rebuilt. No title card: frame 0 is the hook.
 * 128bpm punch bed. Vertical 1080×1920.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail } from "../../video-7-shorts/parts";
import { ToFixedScenes } from "./scenes";
import { TOFIXED2, type Line } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_TOFIXED2 = TOFIXED2[TOFIXED2.length - 1].e + 48;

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
  color: string;
  stages: string[];
  marks: number[];
  outroFrame: number;
  children: React.ReactNode;
}> = ({ f, L, mix, n, topic, color, stages, marks, outroFrame, children }) => (
  <AbsoluteFill style={{ background: "#080E15" }}>
    <Audio src={staticFile(mix)} />
    <Frame>
      <g transform={`translate(0 ${-26 * op(f, 40, 18)})`}>{children}</g>
      <Hud n={n} topic={topic} f={f} color={color} />
      <Captions f={f} lines={L} />
      <Rail f={f} stages={stages} active={activeIdx(f, L, marks)} color={color} />
      <Outro f={f} at={outroFrame} title="JavaScript Visualized" color={color} />
    </Frame>
  </AbsoluteFill>
);

export const ShortToFixed2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
      f={f}
      L={TOFIXED2}
      mix="short-tofixed2-mix.wav"
      n="08 · 05"
      topic="TOFIXED"
      color={CORAL}
      stages={["ANSWER", "STORED", "ROUNDS", "MONEY"]}
      marks={[0, 4, 5, 6]}
      outroFrame={TOFIXED2[TOFIXED2.length - 1].e}
    >
      <ToFixedScenes f={f} L={TOFIXED2} />
    </Shell>
  );
};
