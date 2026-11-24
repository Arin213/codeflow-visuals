/* ==================================================================
 * V7 shorts — the three canvases, laid out VERTICAL-FIRST.
 * Canvas zone is y 220–1140; nothing important below 1140 (captions).
 * Each short is cut to its own cloned-voice timing, so nothing waits.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Arrow, Card, Check, clamp01, ease, op, Packet, Pill, T, Wrap } from "./parts";
import { CORAL, GOLD, ICE, MINT, MUTED, SKY } from "../video-7-http/lesson";

type P = { f: number; L: Line[] };

/* fade a panel in at a line, out when the next one lands */
const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 12);
  if (to === undefined) return a;
  const b = clamp01((f - to) / 10);
  return a * (1 - b);
};

/* ---------------- shared bits ---------------- */
const Box: React.FC<{ x: number; y: number; w: number; h: number; label: string; sub?: string; color?: string; o?: number }> = ({
  x, y, w, h, label, sub, color = MINT, o = 1,
}) => (
  <g opacity={o}>
    <Card x={x} y={y} w={w} h={h} r={26} fill="rgba(13,32,44,0.86)" stroke={`${color}55`} />
    <T x={x + w / 2} y={y + (sub ? h / 2 - 26 : h / 2)} size={34} fill={color} mono weight={700} anchor="middle" spacing={3}>
      {label}
    </T>
    {sub ? (
      <T x={x + w / 2} y={y + h / 2 + 28} size={22} fill={MUTED} anchor="middle">
        {sub}
      </T>
    ) : null}
  </g>
);

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: "start" | "middle" | "end"; o?: number }> = ({
  x, y, children, color = MUTED, size = 22, anchor = "start", o = 1,
}) => (
  <T x={x} y={y} size={size} fill={color} mono anchor={anchor} spacing={3} weight={600} opacity={o}>
    {children}
  </T>
);

/* ==================================================================
 * SHORT 1 — DNS
 * ================================================================== */
export const DnsScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;
  const typed = clamp01((f - 4) / 26);
  const url = "example.com";
  const shown = url.slice(0, Math.round(url.length * typed));
  const lookup = ease(clamp01((f - l(2)) / 24));
  const answer = op(f, l(3), 16);
  const hits = [op(f, l(5), 14), op(f, l(5) + 18, 14), op(f, l(6), 14)];
  const ttlP = clamp01((f - l(7)) / Math.max(1, L[7].e - L[7].s));

  return (
    <>
      {/* ---- panel 1: browser with a URL it cannot resolve ---- */}
      <g opacity={panelOp(f, 0, l(2))}>
        <Card x={90} y={300} w={900} h={560} r={34} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
        <circle cx={150} cy={362} r={8} fill={CORAL} opacity={0.7} />
        <circle cx={180} cy={362} r={8} fill={GOLD} opacity={0.7} />
        <circle cx={210} cy={362} r={8} fill={MINT} opacity={0.7} />
        <Card x={130} y={410} w={820} h={92} r={18} fill="rgba(8,14,21,0.9)" stroke="rgba(94,234,212,0.3)" />
        <T x={172} y={458} size={40} fill={ICE} mono>
          {shown}
          <tspan fill={MINT}>{f % 20 < 10 ? "|" : " "}</tspan>
        </T>
        <T x={540} y={680} size={190} fill={CORAL} weight={800} anchor="middle" opacity={op(f, 26, 12)}>
          ?
        </T>
        <T x={540} y={790} size={30} fill={MUTED} anchor="middle" opacity={op(f, 30, 12)}>
          no address for that name
        </T>
        <Wrap x={540} y={960} w={880} size={28} fill={MUTED} anchor="middle" max={2}>
          a name is not an address
        </Wrap>
      </g>

      {/* ---- panel 2: DNS lookup, top to bottom ---- */}
      <g opacity={panelOp(f, l(2), l(5))}>
        <Card x={120} y={240} w={840} h={186} r={26} fill="rgba(13,32,44,0.9)" stroke={`${SKY}55`} />
        <Label x={152} y={290} color={SKY}>NAME</Label>
        <T x={152} y={352} size={34} fill={ICE} mono>www.example.com</T>

        <Arrow x1={540} y1={446} x2={540} y2={530} p={lookup} color={SKY} width={6} />
        <Packet x1={540} y1={446} x2={540} y2={530} p={(f - l(2)) / 20} color={SKY} r={10} />

        <circle cx={540} cy={690} r={160} fill="rgba(94,234,212,0.07)" stroke={`${MINT}66`} strokeWidth={2.5} />
        <T x={540} y={666} size={58} fill={MINT} mono weight={800} anchor="middle">DNS</T>
        <T x={540} y={722} size={22} fill={MUTED} anchor="middle" spacing={3}>PHONE BOOK</T>

        <g opacity={answer}>
          <Arrow x1={540} y1={862} x2={540} y2={946} p={ease(clamp01((f - l(3)) / 20))} color={GOLD} width={6} />
          <Packet x1={540} y1={862} x2={540} y2={946} p={(f - l(3)) / 20} color={GOLD} r={10} />
          <Card x={120} y={952} w={840} h={176} r={26} fill="rgba(13,32,44,0.9)" stroke={`${GOLD}55`} />
          <Label x={152} y={998} color={GOLD}>IP ADDRESS</Label>
          <T x={152} y={1058} size={34} fill={ICE} mono>93.184.216.34</T>
        </g>
      </g>

      {/* ---- panel 3: caches ---- */}
      <g opacity={panelOp(f, l(5), l(7))}>
        {[
          { y: 250, name: "BROWSER", c: MINT },
          { y: 500, name: "OPERATING SYSTEM", c: SKY },
          { y: 750, name: "DNS RESOLVER", c: GOLD },
        ].map((row, i) => (
          <g key={row.name} opacity={op(f, l(5) + i * 12, 12)}>
            <Card x={90} y={row.y} w={900} h={200} r={26} fill="rgba(13,32,44,0.86)" stroke={`${row.c}44`} />
            <T x={132} y={row.y + 76} size={30} fill={row.c} mono weight={700} spacing={2}>{row.name}</T>
            <T x={132} y={row.y + 136} size={24} fill={MUTED} mono>93.184.216.34 · ttl</T>
            <g opacity={hits[i]}>
              <Check x={906} y={row.y + 100} color={row.c} o={hits[i]} s={1.3} />
              <T x={868} y={row.y + 100} size={24} fill={row.c} mono anchor="end" weight={700}>HIT</T>
            </g>
          </g>
        ))}
        <Wrap x={540} y={1040} w={880} size={30} fill={ICE} anchor="middle" max={2}>
          second visit: no lookup at all
        </Wrap>
      </g>

      {/* ---- panel 4: TTL ---- */}
      <g opacity={panelOp(f, l(7), l(8))}>
        <circle cx={540} cy={620} r={240} fill="none" stroke="rgba(220,231,240,0.10)" strokeWidth={18} />
        <circle
          cx={540}
          cy={620}
          r={240}
          fill="none"
          stroke={ttlP > 0.55 ? MINT : ttlP > 0.25 ? GOLD : CORAL}
          strokeWidth={18}
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 240}
          strokeDashoffset={2 * Math.PI * 240 * ttlP}
          transform="rotate(-90 540 620)"
        />
        <T x={540} y={582} size={30} fill={MUTED} mono anchor="middle" spacing={5}>TIME TO LIVE</T>
        <T x={540} y={668} size={96} fill={ICE} mono anchor="middle" weight={800}>
          {Math.round((1 - ttlP) * 100)}%
        </T>
        <T x={540} y={940} size={34} fill={ttlP > 0.85 ? CORAL : MUTED} anchor="middle" weight={600} opacity={op(f, l(8) - 24, 16)}>
          expired → lookup again
        </T>
      </g>
    </>
  );
};

/* ==================================================================
 * SHORT 2 — TCP handshake + TLS
 * ================================================================== */
export const TcpScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;
  const syn = ease(clamp01((f - l(2)) / 18));
  const synack = ease(clamp01((f - l(3)) / 18));
  const ack = ease(clamp01((f - l(4)) / 18));
  const scene = op(f, l(2), 12);

  return (
    <>
      {/* ---- panel 1 + 2: the handshake, top to bottom ---- */}
      <g opacity={panelOp(f, 0, l(6))}>
        <Box x={110} y={240} w={860} h={210} label="CLIENT" sub="your browser" color={SKY} />
        <Box x={110} y={850} w={860} h={210} label="SERVER" sub="that IP address" color={MINT} o={op(f, 8, 12)} />

        <line x1={540} y1={450} x2={540} y2={850} stroke="rgba(220,231,240,0.12)" strokeWidth={3} strokeDasharray="8 12" opacity={1 - scene} />
        <T x={540} y={650} size={24} fill={MUTED} mono anchor="middle" opacity={1 - scene}>no connection</T>

        {/* SYN — client to server */}
        <g opacity={op(f, l(2), 10)}>
          <Arrow x1={330} y1={458} x2={330} y2={844} p={syn} color={SKY} width={6} />
          <Label x={300} y={620} color={SKY} anchor="end" o={op(f, l(2) + 4, 10)}>SYN</Label>
        </g>
        {/* SYN-ACK — server back to client */}
        <g opacity={op(f, l(3), 10)}>
          <Arrow x1={540} y1={844} x2={540} y2={458} p={synack} color={GOLD} width={6} />
          <Label x={570} y={620} color={GOLD} o={op(f, l(3) + 4, 10)}>SYN·ACK</Label>
        </g>
        {/* ACK — client again */}
        <g opacity={op(f, l(4), 10)}>
          <Arrow x1={756} y1={458} x2={756} y2={844} p={ack} color={MINT} width={6} />
          <Label x={786} y={620} color={MINT} o={op(f, l(4) + 4, 10)}>ACK</Label>
        </g>

        <g opacity={op(f, l(4) + 18, 14)}>
          <Pill x={360} y={1108} label="CONNECTED" color={MINT} size={30} />
        </g>
      </g>

      {/* ---- panel 3: TLS ---- */}
      <g opacity={panelOp(f, l(6), l(9))}>
        <g transform="translate(540 300)">
          <rect x={-110} y={-8} width={220} height={168} rx={24} fill="rgba(245,201,123,0.10)" stroke={`${GOLD}77`} strokeWidth={2.6} />
          <path d="M-56,-8 v-42 a56,56 0 0 1 112,0 v42" fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" opacity={0.32} />
          <path
            d="M-56,-8 v-42 a56,56 0 0 1 112,0 v42"
            fill="none"
            stroke={GOLD}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={230}
            strokeDashoffset={230 * (1 - op(f, l(6), 22))}
          />
          <circle cx={0} cy={76} r={14} fill={GOLD} />
        </g>
        <T x={540} y={560} size={34} fill={GOLD} mono anchor="middle" spacing={6} weight={700}>TLS</T>

        <Card x={110} y={620} w={860} h={170} r={24} fill="rgba(13,32,44,0.86)" stroke={`${CORAL}55`} />
        <Label x={146} y={666} color={CORAL}>PLAIN</Label>
        <T x={146} y={738} size={34} fill={ICE} mono>arin / 123456</T>

        <Arrow x1={540} y1={808} x2={540} y2={880} p={op(f, l(7), 16)} color={MINT} width={6} />

        <Card x={110} y={888} w={860} h={170} r={24} fill="rgba(13,32,44,0.86)" stroke={`${MINT}55`} />
        <Label x={146} y={934} color={MINT}>ENCRYPTED</Label>
        <T x={146} y={1006} size={34} fill={ICE} mono>arin / ••••••</T>

        <g opacity={op(f, l(8) - 30, 14)}>
          <Check x={146} y={1110} color={GOLD} s={1.1} />
          <T x={182} y={1110} size={24} fill={MUTED} mono>certificate proves the server</T>
        </g>
      </g>
    </>
  );
};

/* ==================================================================
 * SHORT 3 — latency
 * ================================================================== */
export const LatencyScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;
  const bars = [
    { name: "DNS", ms: 30, c: SKY },
    { name: "TCP", ms: 100, c: MINT },
    { name: "TLS", ms: 100, c: MINT },
    { name: "REQUEST", ms: 100, c: GOLD },
    { name: "SERVER", ms: 50, c: CORAL },
  ];
  const totalShown = Math.round(
    bars.reduce((acc, b) => acc + b.ms * clamp01((f - l(3) - bars.indexOf(b) * 12) / 20), 0)
  );
  const trip = clamp01((f - l(1)) / Math.max(1, L[1].e - L[1].s));
  const near = op(f, l(9), 20);

  return (
    <>
      {/* ---- panel 1: one round trip, down and back ---- */}
      <g opacity={panelOp(f, 0, l(3))}>
        <circle cx={540} cy={280} r={18} fill={SKY} />
        <T x={540} y={330} size={24} fill={SKY} mono anchor="middle">YOU</T>
        <circle cx={540} cy={1020} r={18} fill={MINT} />
        <T x={540} y={1070} size={24} fill={MINT} mono anchor="middle">SERVER</T>

        <path d="M452,330 C420,560 420,760 452,980" fill="none" stroke={`${MINT}66`} strokeWidth={4} strokeDasharray="9 12" />
        <path d="M640,980 C672,760 672,560 640,330" fill="none" stroke={`${GOLD}55`} strokeWidth={4} strokeDasharray="9 12" />
        <circle cx={452 + 20 * Math.sin(Math.PI * trip)} cy={330 + 650 * trip} r={13} fill={MINT} />

        <Label x={404} y={650} color={MINT} anchor="end">OUT</Label>
        <Label x={676} y={650} color={GOLD}>BACK</Label>
        <T x={540} y={166} size={24} fill={MUTED} mono anchor="middle" spacing={4}>ONE ROUND TRIP</T>
      </g>

      {/* ---- panel 2: the bill ---- */}
      <g opacity={panelOp(f, l(3), l(6))}>
        {bars.map((b, i) => {
          const p = clamp01((f - l(3) - i * 12) / 20);
          const y = 300 + i * 100;
          return (
            <g key={b.name} opacity={op(f, l(3) + i * 12, 10)}>
              <T x={90} y={y} size={26} fill={MUTED} mono>{b.name}</T>
              <rect x={286} y={y - 20} width={b.ms * 5.6} height={40} rx={10} fill={b.c} opacity={0.2 + 0.55 * p} />
              <T x={304 + b.ms * 5.6} y={y} size={26} fill={b.c} mono weight={700}>{b.ms} ms</T>
            </g>
          );
        })}
        <line x1={90} y1={820} x2={990} y2={820} stroke="rgba(220,231,240,0.16)" strokeWidth={2} />
        <T x={90} y={890} size={26} fill={MUTED} mono>TOTAL</T>
        <T x={990} y={890} size={34} fill={ICE} mono anchor="end" weight={800}>{totalShown} ms</T>
        <T x={540} y={1030} size={24} fill={MUTED} mono anchor="middle">before a single pixel</T>
      </g>

      {/* ---- panel 3: far away ---- */}
      <g opacity={panelOp(f, l(6), l(9))}>
        <T x={540} y={176} size={24} fill={MUTED} mono anchor="middle" spacing={5}>DISTANCE</T>
        <circle cx={540} cy={300} r={16} fill={SKY} />
        <T x={540} y={350} size={26} fill={SKY} mono anchor="middle">NEPAL</T>
        <circle cx={540} cy={1000} r={16} fill={MINT} />
        <T x={540} y={1050} size={26} fill={MINT} mono anchor="middle">US</T>
        <path d="M440,320 C380,560 380,760 440,980" fill="none" stroke={`${GOLD}99`} strokeWidth={5} strokeDasharray="11 14" />
        <path d="M640,980 C700,760 700,560 640,320" fill="none" stroke={`${CORAL}77`} strokeWidth={5} strokeDasharray="11 14" />
        <T x={540} y={660} size={24} fill={MUTED} mono anchor="middle">ocean · every trip</T>
        <g opacity={op(f, l(8), 16)}>
          <Pill x={390} y={812} label="LATENCY" color={CORAL} size={32} />
        </g>
        <Wrap x={540} y={920} w={880} size={28} fill={MUTED} anchor="middle" max={2}>
          distance, not bandwidth
        </Wrap>
      </g>

      {/* ---- panel 4: the copy ---- */}
      <g opacity={near}>
        <circle cx={540} cy={260} r={16} fill={SKY} />
        <T x={540} y={310} size={26} fill={SKY} mono anchor="middle">NEPAL</T>
        <circle cx={540} cy={640} r={96} fill={`${MINT}22`} stroke={MINT} strokeWidth={4} />
        <T x={540} y={648} size={34} fill={MINT} mono anchor="middle">CDN</T>
        <circle cx={540} cy={1010} r={16} fill={MUTED} />
        <T x={540} y={1060} size={26} fill={MUTED} mono anchor="middle">ORIGIN</T>
        <path d="M540,286 v262" fill="none" stroke={MINT} strokeWidth={6} strokeLinecap="round" />
        <path d="M540,984 v-248" fill="none" stroke="rgba(220,231,240,0.18)" strokeWidth={4} strokeDasharray="9 12" />
        <Label x={576} y={460} color={MINT}>near</Label>
        <Wrap x={540} y={880} w={880} size={30} fill={ICE} anchor="middle" max={2}>
          kilometres, not continents
        </Wrap>
      </g>
    </>
  );
};
