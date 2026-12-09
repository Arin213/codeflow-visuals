/* ==================================================================
 * SHORT 5b — toFixed, rebuilt to the five-rule hook sheet. No title
 * card, no setup: frame 0 already shows the contradiction.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Card, clamp01, op, T } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT, MUTED } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 10);
  if (to === undefined) return a;
  const b = clamp01((f - to) / 8);
  return a * (1 - b);
};

const Label: React.FC<{ y: number; children: React.ReactNode; color?: string; o?: number }> = ({
  y, children, color = MUTED, o = 1,
}) => (
  <T x={540} y={y} size={22} fill={color} mono anchor="middle" spacing={4} weight={700} opacity={o}>
    {children}
  </T>
);

const Row: React.FC<{ y: number; code: string; result?: string; color?: string; o?: number; h?: number; size?: number }> = ({
  y, code, result, color = ICE, o = 1, h = 132, size = 36,
}) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={h} r={24} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
    <T x={110} y={y + h / 2 + 13} size={size} fill={color} mono>{code}</T>
    {result ? (
      <T x={970} y={y + h / 2 + 13} size={size} fill={color} mono anchor="end" weight={700}>{result}</T>
    ) : null}
  </g>
);

export const ToFixedScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: the contradiction, frame 0, no fade-in ---- */}
      <g opacity={clamp01(1 - (f - l(4)) / 10)}>
        <Label y={272} o={op(f, 0, 8)}>TWO DECIMALS</Label>

        <Row y={316} code={"(1.005).toFixed(2)"} h={140} o={1} size={38} />
        <Row y={484} code={'"1.00"'} color={CORAL} h={150} o={op(f, 10, 8)} size={46} />

        <g opacity={op(f, 24, 10)}>
          <Card x={70} y={668} w={940} h={140} r={24} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}55`} />
          <T x={540} y={724} size={40} fill={CORAL} mono anchor="middle" weight={700}>NOT 1.01</T>
          <T x={540} y={774} size={26} fill={ICE} mono anchor="middle">the method did what it was told</T>
        </g>

        <T x={540} y={880} size={28} fill={MUTED} anchor="middle" opacity={op(f, 40, 12)}>
          the number was already wrong
        </T>
      </g>

      {/* ---- panel 2: what the computer actually received ---- */}
      <g opacity={panelOp(f, l(4), l(5))}>
        <Label y={272} color={GOLD} o={op(f, l(4), 10)}>WHAT WAS STORED</Label>

        <Row y={316} code={"1.005"} h={120} size={36} o={op(f, l(4) + 4, 10)} />

        <g opacity={op(f, l(4) + 16, 12)}>
          <Card x={70} y={458} w={940} h={150} r={24} fill="rgba(251,191,36,0.10)" stroke={`${GOLD}55`} />
          <T x={110} y={548} size={34} fill={GOLD} mono>1.00499999999999989</T>
        </g>

        <T x={540} y={672} size={30} fill={ICE} anchor="middle" opacity={op(f, l(4) + 30, 12)}>
          not the number you typed
        </T>
        <T x={540} y={718} size={30} fill={MUTED} anchor="middle" opacity={op(f, l(4) + 40, 12)}>
          the closest one binary could hold
        </T>
      </g>

      {/* ---- panel 3: it sits below, so it rounds down ---- */}
      <g opacity={panelOp(f, l(5), l(7) - 8)}>
        <Label y={272} color={MINT} o={op(f, l(5), 10)}>THE CLOSEST VALUE IS LOWER</Label>

        <Row y={316} code={"1.00499999999999989"} color={GOLD} h={120} size={32} o={op(f, l(5) + 4, 10)} />
        <Row y={464} code={"rounds down"} h={110} size={32} o={op(f, l(5) + 16, 10)} />
        <Row y={602} code={'"1.00"'} color={MINT} h={130} size={42} o={op(f, l(5) + 30, 10)} />

        <T x={540} y={800} size={30} fill={ICE} anchor="middle" opacity={op(f, l(5) + 46, 12)}>
          nothing was rounded the way you expected
        </T>
      </g>

      {/* ---- panel 4: money, then the rule ---- */}
      <g opacity={panelOp(f, l(7) - 8, l(7) + 92)}>
        <Label y={272} color={MINT} o={op(f, l(7) - 8, 10)}>FOR MONEY</Label>

        <g opacity={op(f, l(7) - 4, 10)}>
          <Card x={70} y={316} w={940} h={190} r={26} fill="rgba(94,234,212,0.08)" stroke={`${MINT}55`} />
          <T x={110} y={392} size={40} fill={MINT} mono weight={700}>4599</T>
          <T x={110} y={446} size={26} fill={ICE} mono>whole cents, stored as an integer</T>
        </g>

        <g opacity={op(f, l(7) + 10, 10)}>
          <Card x={70} y={546} w={940} h={190} r={26} fill="rgba(249,112,102,0.08)" stroke={`${CORAL}55`} />
          <T x={110} y={620} size={38} fill={CORAL} mono weight={700}>45.99</T>
          <T x={110} y={674} size={26} fill={ICE} mono>a float is an estimate, not a value</T>
        </g>
      </g>
    </>
  );
};
