/* ==================================================================
 * SHORT 7 — object identity. 1080×1920, 29s. Built to the strategy
 * sheet: no title card, frame 0 is the contradiction, code 48 /
 * result 56, one problem, one payoff.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail } from "../../video-7-shorts/parts";
import { ObjScenes } from "./scenes";
import { OBJ, type Line } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_OBJ = OBJ[OBJ.length - 1].e + 48;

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

export const ShortObj: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
      f={f}
      L={OBJ}
      mix="short-obj-mix.wav"
      n="08 · 08"
      topic="OBJECTS"
      color={CORAL}
      stages={["COMPARE", "ADDRESS", "SAME", "RULE"]}
      marks={[0, 3, 5, 7]}
      outroFrame={OBJ[OBJ.length - 1].e}
    >
      <ObjScenes f={f} L={OBJ} />
    </Shell>
  );
};
