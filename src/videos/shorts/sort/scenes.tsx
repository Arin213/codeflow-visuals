/* ==================================================================
 * SHORT 5 — sort(). Four panels: the lie, the reason, the fix, the
 * one-line takeaway. Vertical-first: canvas lives y 300–1090.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Arrow, Card, Check, clamp01, op, T, Wrap } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT, MUTED } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 12);
  if (to === undefined) return a;
  const b = clamp01((f - to) / 10);
  return a * (1 - b);
};

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: "start" | "middle" | "end"; o?: number }> = ({
  x, y, children, color = MUTED, size = 22, anchor = "start", o = 1,
}) => (
  <T x={x} y={y} size={size} fill={color} mono anchor={anchor} spacing={4} weight={700} opacity={o}>
    {children}
  </T>
);

/* a code row: mono text with an optional right-aligned status */
const Row: React.FC<{ y: number; code: string; status?: string; color?: string; o?: number; h?: number }> = ({
  y, code, status, color = ICE, o = 1, h = 120,
}) => (
  <g opacity={o}>
    <Card x={90} y={y} w={900} h={h} r={24} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
    <T x={132} y={y + h / 2 + 14} size={38} fill={color} mono>{code}</T>
    {status ? (
      <T x={948} y={y + h / 2 + 12} size={24} fill={color} mono anchor="end" weight={700}>{status}</T>
    ) : null}
  </g>
);

export const SortScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: the lie ---- */}
      <g opacity={panelOp(f, 0, l(2))}>
        <Label x={540} y={272} anchor="middle" color={MUTED} o={op(f, 2, 12)}>YOU ASK FOR NUMBERS</Label>

        <Row y={330} code="[10, 9, 1].sort()" h={130} />

        <Arrow x1={540} y1={480} x2={540} y2={600} p={clamp01((f - l(1)) / 18)} color={GOLD} width={6} />

        <g opacity={op(f, l(1), 14)}>
          <Row y={620} code="[1, 10, 9]" color={CORAL} h={150} />
          <T x={540} y={860} size={34} fill={CORAL} weight={800} anchor="middle">one, ten, nine</T>
          <Wrap x={540} y={960} w={880} size={30} fill={MUTED} anchor="middle" max={2}>
            the array went alphabetical
          </Wrap>
        </g>
      </g>

      {/* ---- panel 2: numbers become text ---- */}
      <g opacity={panelOp(f, l(2), l(5))}>
        <Label x={540} y={272} anchor="middle" o={op(f, l(2), 12)}>EVERY NUMBER BECOMES A STRING</Label>

        {[
          { y: 330, num: "10", txt: '"10"', c: CORAL },
          { y: 480, num: "9", txt: '"9"', c: GOLD },
          { y: 630, num: "1", txt: '"1"', c: MINT },
        ].map((r, i) => (
          <g key={r.num} opacity={op(f, l(2) + 6 + i * 8, 12)}>
            <Card x={90} y={r.y} w={900} h={120} r={24} fill="rgba(13,32,44,0.9)" stroke={`${r.c}44`} />
            <T x={132} y={r.y + 74} size={38} fill={ICE} mono>{r.num}</T>
            <T x={330} y={r.y + 74} size={34} fill={MUTED} mono>{"->"}</T>
            <T x={430} y={r.y + 74} size={38} fill={r.c} mono weight={700}>{r.txt}</T>
            {i === 0 ? <T x={948} y={r.y + 74} size={22} fill={MUTED} mono anchor="end">first char 1</T> : null}
            {i === 1 ? <T x={948} y={r.y + 74} size={22} fill={MUTED} mono anchor="end">first char 9</T> : null}
            {i === 2 ? <T x={948} y={r.y + 74} size={22} fill={MUTED} mono anchor="end">first char 1</T> : null}
          </g>
        ))}

        <g opacity={op(f, l(4), 14)}>
          <Card x={90} y={820} w={900} h={170} r={24} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}66`} />
          <T x={132} y={890} size={30} fill={CORAL} mono weight={700}>"1" vs "9"</T>
          <T x={132} y={946} size={26} fill={MUTED} mono>character by character, not value</T>
        </g>
      </g>

      {/* ---- panel 3: the fix ---- */}
      <g opacity={panelOp(f, l(5), l(7) - 12)}>
        <Label x={540} y={272} anchor="middle" color={MINT} o={op(f, l(5), 12)}>GIVE IT A COMPARATOR</Label>

        <Row y={330} code="[10, 9, 1].sort((a, b) => a - b)" h={130} color={ICE} />

        <Arrow x1={540} y1={480} x2={540} y2={580} p={clamp01((f - l(5) - 12) / 16)} color={MINT} width={6} />

        <g opacity={op(f, l(5) + 12, 14)}>
          <Row y={600} code="[1, 9, 10]" color={MINT} h={140} />
          <Check x={540} y={840} color={MINT} o={op(f, l(5) + 26, 14)} s={1.5} />
          <Wrap x={540} y={960} w={880} size={30} fill={ICE} anchor="middle" max={2}>
            a minus b is the whole fix
          </Wrap>
        </g>
      </g>

    </>
  );
};
