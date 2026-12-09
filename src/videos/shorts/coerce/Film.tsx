/* ==================================================================
 * SHORT 6 — coercion. 1080×1920, 33s. Hook lands on frame 0: two
 * rows, same inputs, contradictory results. Series shape matches the
 * sort and toFixed shorts so the channel reads as one thing.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail, TitleBlock } from "../../video-7-shorts/parts";
import { CoerceScenes } from "./scenes";
import { COERCE, type Line } from "./timing";
import { CORAL } from "../../video-7-http/lesson";

export const DUR_COERCE = COERCE[COERCE.length - 1].e + 48;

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

export const ShortCoerce: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
      f={f}
      L={COERCE}
      mix="short-coerce-mix.wav"
      n="08 · 06"
      topic="COERCION"
      eyebrow="THE OPERATOR THAT LIES"
      title={"Same inputs.\nTwo answers."}
      color={CORAL}
      stages={["INPUTS", "PLUS", "MINUS", "RULE"]}
      marks={[0, 4, 5, 6]}
      outroFrame={COERCE[COERCE.length - 1].e}
    >
      <CoerceScenes f={f} L={COERCE} />
    </Shell>
  );
};
