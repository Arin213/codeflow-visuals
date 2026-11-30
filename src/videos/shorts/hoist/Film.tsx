/* ==================================================================
 * SHORT 4 — hoisting. 1080×1920, 36s, built to the short-form-video
 * skill: hook text inside the first frame, a change every 2–3s,
 * 120 BPM bed, loop cut right after the payoff.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail, TitleBlock } from "../../video-7-shorts/parts";
import { HoistScenes } from "./scenes";
import { HOIST, type Line } from "./timing";
import { MINT } from "../../video-7-http/lesson";

export const DUR_HOIST = HOIST[HOIST.length - 1].e + 12;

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

export const ShortHoist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell
      f={f}
      L={HOIST}
      mix="short-hoist-mix.wav"
      n="08 · 01"
      topic="HOISTING"
      eyebrow="THE 30-SECOND INTERVIEW ANSWER"
      title={"Three lines.\nThree\nanswers."}
      color={MINT}
      stages={["HOIST", "VAR", "TDZ", "ORDER"]}
      marks={[0, 2, 3, 5, 8]}
      outroAt={9}
    >
      <HoistScenes f={f} L={HOIST} />
    </Shell>
  );
};
