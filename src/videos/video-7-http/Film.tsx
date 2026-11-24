/* ==================================================================
 * Video #7 — "How an HTTP Request Travels" — the film.
 *
 *   V7Film   1920×1080 — the full ~6:50 film
 *
 * Shell: dotted field, chapter header, SVG stage, nine-stage rail with
 * a travelling marker (the arrow that follows the explanation), and
 * burned-in captions from the same SENT table the scenes are built on.
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ADURATION, SENT } from "./timing";
import {
  BG, clamp0, GOLD, ICE, MINT, MIX, MUTED, RAIL, SCENES, sceneAt, UI,
} from "./lesson";
import { clamp01, H, SvgStage, W } from "./stage";
import {
  Breakdown, CaseA, CaseB, Db, Dns, Hook, Outro, Quiz, Recap, Render,
  Request, Response, Rtt, Security, ServerScene, Tcp, Tls, Url,
} from "./scenes";

/* ---------------- backdrop ---------------- */
const Field: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080}>
      <defs>
        <pattern id="dots" width={34} height={34} patternUnits="userSpaceOnUse">
          <circle cx={1.5} cy={1.5} r={1.2} fill="rgba(220,231,240,0.10)" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="28%" r="62%">
          <stop offset="0%" stopColor="rgba(94,234,212,0.10)" />
          <stop offset="60%" stopColor="rgba(94,234,212,0.02)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={BG} />
      <rect width={1920} height={1080} fill="url(#glow)" />
      <rect width={1920} height={1080} fill="url(#dots)" />
    </svg>
  </AbsoluteFill>
);

/* ---------------- header ---------------- */
const Header: React.FC<{ f: number }> = ({ f }) => {
  const sc = sceneAt(f);
  const i = SCENES.indexOf(sc);
  const p = clamp01((f - sc.from) / 18);
  return (
    <>
      <div style={{ position: "absolute", left: 44, top: 26, width: 1400 }}>
        <div style={{ fontFamily: UI, fontSize: 14, letterSpacing: 2.6, color: MUTED, fontWeight: 600 }}>
          {sc.chapter}
        </div>
        <div
          style={{
            fontFamily: UI, fontSize: 32, fontWeight: 600, color: ICE, marginTop: 6,
            opacity: p, transform: `translateY(${(1 - p) * 8}px)`,
          }}
        >
          {sc.title}
        </div>
      </div>
      <div style={{ position: "absolute", right: 44, top: 34, fontFamily: UI, fontSize: 15, color: MUTED, letterSpacing: 1.6 }}>
        {String(i + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 3, width: 1920 * (f / ADURATION), background: MINT, opacity: 0.8 }} />
    </>
  );
};

/* ---------------- nine-stage rail ---------------- */
const railX = (i: number) => 240 + i * 180;

const Rail: React.FC<{ f: number }> = ({ f }) => {
  const sc = sceneAt(f);
  const idx = SCENES.indexOf(sc);
  const prev = idx > 0 ? SCENES[idx - 1].rail : sc.rail;
  const k = clamp01((f - sc.from) / 22);
  const x = railX(prev) + (railX(sc.rail) - railX(prev)) * k;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={railX(0)} y1={858} x2={railX(8)} y2={858} stroke="rgba(220,231,240,0.16)" strokeWidth={1.4} />
        <line x1={railX(0)} y1={858} x2={x} y2={858} stroke={MINT} strokeWidth={1.8} opacity={0.75} />
        <polygon points="-7,-12 7,-12 0,-2" fill={GOLD} transform={`translate(${x} 858)`} />
        {RAIL.map((r, i) => {
          const on = i === sc.rail;
          return (
            <g key={r}>
              <circle cx={railX(i)} cy={858} r={on ? 5.5 : 3.5} fill={on ? GOLD : "rgba(220,231,240,0.35)"} />
              <text
                x={railX(i)} y={884} textAnchor="middle" fontFamily={UI} fontSize={11.5}
                letterSpacing={1.1} fill={on ? GOLD : MUTED} fontWeight={on ? 700 : 400}
              >
                {r}
              </text>
            </g>
          );
        })}
      </svg>
    </>
  );
};

/* ---------------- captions ---------------- */
const sentAt = (f: number) => {
  let lo = 0;
  let hi = SENT.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (SENT[mid].s <= f) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

const Captions: React.FC<{ f: number }> = ({ f }) => {
  const i = sentAt(f);
  const s = SENT[i];
  const o = interpolate(f, [s.s - 2, s.s + 6], [0, 1], clamp0);
  return (
    <div
      style={{
        position: "absolute", left: 200, top: 906, width: 1520, textAlign: "center",
        fontFamily: UI, fontSize: 28, lineHeight: 1.42, color: ICE, fontWeight: 500,
        opacity: o, textShadow: "0 2px 18px rgba(0,0,0,0.9)",
      }}
    >
      {s.text}
    </div>
  );
};

/* ---------------- stage router ---------------- */
const Scene: React.FC<{ f: number }> = ({ f }) => {
  const id = sceneAt(f).id;
  switch (id) {
    case "hook": return <Hook f={f} />;
    case "url": return <Url f={f} />;
    case "dns": return <Dns f={f} />;
    case "tcp": return <Tcp f={f} />;
    case "tls": return <Tls f={f} />;
    case "request": return <Request f={f} />;
    case "server": return <ServerScene f={f} />;
    case "db": return <Db f={f} />;
    case "security": return <Security f={f} />;
    case "response": return <Response f={f} />;
    case "render": return <Render f={f} />;
    case "rtt": return <Rtt f={f} />;
    case "breakdown": return <Breakdown f={f} />;
    case "caseA": return <CaseA f={f} />;
    case "caseB": return <CaseB f={f} />;
    case "recap": return <Recap f={f} />;
    case "quiz": return <Quiz f={f} />;
    default: return <Outro f={f} />;
  }
};

export const V7Film: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Field />
      <Audio src={staticFile(MIX)} />
      <Header f={f} />
      <div style={{ position: "absolute", left: 40, top: 112, width: W, height: H }}>
        <SvgStage>
          <Scene f={f} />
        </SvgStage>
      </div>
      <Rail f={f} />
      <Captions f={f} />
    </AbsoluteFill>
  );
};

export const DUR_FILM = ADURATION;
