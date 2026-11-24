/* ==================================================================
 * V7 shorts — three 1080×1920 verticals cut from the long-form's canvas,
 * with the owner's cloned voice, a hotter bed, and burned captions.
 *
 *   V7ShortDns       39s  — your browser has no idea where that is
 *   V7ShortTcp       36s  — three messages before anything loads
 *   V7ShortLatency   46s  — fast internet, slow page
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Captions, Frame, Hud, Outro, op, Rail, TitleBlock } from "./parts";
import { DnsScenes, LatencyScenes, TcpScenes } from "./scenes";
import { DNS, LATENCY, TCP, type Line } from "./timing";
import { MINT, CORAL, SKY } from "../video-7-http/lesson";

const end = (L: Line[]) => L[L.length - 1].e + 12;
export const DUR_DNS = end(DNS);
export const DUR_TCP = end(TCP);
export const DUR_LATENCY = end(LATENCY);

const activeIdx = (f: number, L: Line[], marks: number[]) => {
  let k = 0;
  for (let i = 0; i < marks.length; i++) if (f >= L[marks[i]].s) k = i;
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
  outroTitle: string;
  children: React.ReactNode;
}> = ({ f, L, mix, n, topic, eyebrow, title, color, stages, marks, outroAt, outroTitle, children }) => (
  <AbsoluteFill style={{ background: "#080E15" }}>
    <Audio src={staticFile(mix)} />
    <Frame>
      <g transform={`translate(0 ${-26 * op(f, 52, 20)})`}>
        {children}
      </g>
      <TitleBlock f={f} eyebrow={eyebrow} title={title} color={color} hold={24} />
      <Hud n={n} topic={topic} f={f} color={color} />
      <Captions f={f} lines={L} />
      <Rail f={f} stages={stages} active={activeIdx(f, L, marks)} color={color} />
      <Outro f={f} at={L[outroAt].s} title={outroTitle} color={color} />
    </Frame>
  </AbsoluteFill>
);

export const V7ShortDns: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <Shell
    f={f}
    L={DNS}
    mix="short-dns-mix.wav"
    n="07 · 01"
    topic="DNS"
    eyebrow="STAGE 02 / 09"
    title={"Your browser\nhas no idea\nwhere that is"}
    color={SKY}
    stages={["BROWSER", "DNS", "CACHE", "TTL"]}
    marks={[0, 2, 5, 7]}
    outroAt={8}
    outroTitle="How an HTTP Request Travels"
  >
    <DnsScenes f={f} L={DNS} />
  </Shell>
  );
};

export const V7ShortTcp: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <Shell
    f={f}
    L={TCP}
    mix="short-tcp-mix.wav"
    n="07 · 02"
    topic="TCP + TLS"
    eyebrow="STAGES 03–04 / 09"
    title={"Three messages\nbefore anything\nloads"}
    color={MINT}
    stages={["TCP", "SYN", "SYN·ACK", "ACK", "TLS"]}
    marks={[0, 2, 3, 4, 6]}
    outroAt={9}
    outroTitle="How an HTTP Request Travels"
  >
    <TcpScenes f={f} L={TCP} />
  </Shell>
  );
};

export const V7ShortLatency: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <Shell
    f={f}
    L={LATENCY}
    mix="short-latency-mix.wav"
    n="07 · 03"
    topic="LATENCY"
    eyebrow="THE PART NOBODY EXPLAINS"
    title={"Fast internet.\nSlow page.\nWhy?"}
    color={CORAL}
    stages={["DNS", "TCP", "TLS", "REQUEST", "SERVER", "DISTANCE"]}
    marks={[0, 3, 4, 5, 6]}
    outroAt={10}
    outroTitle="How an HTTP Request Travels"
  >
    <LatencyScenes f={f} L={LATENCY} />
  </Shell>
  );
};
