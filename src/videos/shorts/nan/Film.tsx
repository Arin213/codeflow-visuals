/* ==================================================================
 * SHORT 7 — NaN is not equal to itself. 1080×1920, 26s.
 * No title card: frame 0 is the comparison and its answer.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail } from "../../video-7-shorts/parts";
import { NanScenes } from "./scenes";
import { NAN, type Line } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_NAN = NAN[NAN.length - 1].e + 48;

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
      <g transform={`translate(0 ${-26 * op(f, 52, 20)})`}>{children}</g>
      <Hud n={n} topic={topic} f={f} color={color} />
      <Captions f={f} lines={L} />
      <Rail f={f} stages={stages} active={activeIdx(f, L, marks)} color={color} />
      <Outro f={f} at={outroFrame} title="JavaScript Visualized" color={color} />
    </Frame>
  </AbsoluteFill>
);

export const ShortNan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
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
    </Shell>
  );
};
