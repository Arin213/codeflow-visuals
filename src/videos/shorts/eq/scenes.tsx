/* ==================================================================
 * SHORT 6 — == . Three panels: the shock, the coercion chain, the
 * strict answer. Vertical-first: canvas lives y 272–1090.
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

const Label: React.FC<{ y: number; children: React.ReactNode; color?: string; o?: number }> = ({
  y, children, color = MUTED, o = 1,
}) => (
  <T x={540} y={y} size={22} fill={color} mono anchor="middle" spacing={4} weight={700} opacity={o}>
    {children}
  </T>
);

/* one code row: expression on the left, arrow + result on the right */
const Row: React.FC<{
  y: number;
  code: string;
  result?: string;
  note?: string;
  color?: string;
  o?: number;
  h?: number;
}> = ({ y, code, result, note, color = ICE, o = 1, h = 118 }) => (
  <g opacity={o}>
    <Card x={90} y={y} w={900} h={h} r={24} fill="rgba(13,32,44,0.9)" stroke={`${color}44`} />
    <T x={132} y={y + (note ? h / 2 - 4 : h / 2 + 14)} size={34} fill={ICE} mono>{code}</T>
    {result ? (
      <T x={948} y={y + h / 2 + 12} size={30} fill={color} mono anchor="end" weight={700}>{result}</T>
    ) : null}
    {note ? (
      <T x={132} y={y + h / 2 + 34} size={20} fill={MUTED} mono>{note}</T>
    ) : null}
  </g>
);

export const EqScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: the shock ---- */}
      <g opacity={panelOp(f, 0, l(2))}>
        <Label y={272} o={op(f, 2, 12)}>TWO EMPTY THINGS</Label>

        <Row y={330} code="[] == ![]" h={130} />

        <Arrow x1={540} y1={480} x2={540} y2={556} p={clamp01((f - l(1)) / 16)} color={CORAL} width={6} />

        <g opacity={op(f, l(1), 14)}>
          <Card x={90} y={576} w={900} h={210} r={26} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}66`} />
          <T x={540} y={694} size={96} fill={CORAL} mono anchor="middle" weight={800}>true</T>
          <Wrap x={540} y={860} w={880} size={30} fill={ICE} anchor="middle" max={2}>
            no error, no warning, no excuse
          </Wrap>
        </g>
      </g>

      {/* ---- panel 2: the coercion chain ---- */}
      <g opacity={panelOp(f, l(2), l(5))}>
        <Label y={272} o={op(f, l(2), 12)}>WHAT ACTUALLY HAPPENS</Label>

        <Row y={318} code="![]" result="false" note="an array is truthy, so this flips" color={GOLD} o={op(f, l(2), 12)} />
        <Row y={452} code="[] == false" result="[] == 0" color={GOLD} o={op(f, l(3), 12)} />
        <Row y={586} code="[] == 0" result="0 == 0" color={GOLD} o={op(f, l(3) + 18, 12)} />

        <g opacity={op(f, l(4), 14)}>
          <Card x={90} y={730} w={900} h={150} r={24} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}66`} />
          <T x={132} y={800} size={32} fill={CORAL} mono weight={700}>0 == 0</T>
          <T x={132} y={846} size={22} fill={MUTED} mono>empty array to empty string to zero</T>
          <T x={948} y={806} size={38} fill={CORAL} mono anchor="end" weight={800}>true</T>
        </g>
      </g>

      {/* ---- panel 3: the strict answer ---- */}
      <g opacity={panelOp(f, l(5), l(6) + 30)}>
        <Label y={272} color={MINT} o={op(f, l(5), 12)}>TRIPLE EQUALS NEVER CONVERTS</Label>

        <Row y={330} code="[] === ![]" h={130} color={MINT} result="false" />
        <Row y={500} code="[] === false" h={130} color={MINT} result="false" />

        <g opacity={op(f, l(5) + 30, 14)}>
          <Check x={540} y={700} color={MINT} s={1.2} />
          <Wrap x={540} y={880} w={880} size={32} fill={ICE} anchor="middle" max={2}>
            different types, so the answer is false
          </Wrap>
        </g>
      </g>
    </>
  );
};
