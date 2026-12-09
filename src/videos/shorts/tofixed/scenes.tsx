/* ==================================================================
 * SHORT 6 — toFixed(). Four beats: the wrong-looking answer, the
 * number that is not what it looks like, why the rounding is correct,
 * and the money rule. Vertical-first: canvas lives y 272–910.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Arrow, Card, clamp01, op, Pill, T } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT, MUTED } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 12);
  if (to === undefined) return a;
  return a * (1 - clamp01((f - to) / 10));
};

const Label: React.FC<{ y: number; children: React.ReactNode; color?: string; o?: number }> = ({
  y, children, color = MUTED, o = 1,
}) => (
  <T x={540} y={y} size={24} fill={color} mono anchor="middle" spacing={4} weight={700} opacity={o}>
    {children}
  </T>
);

const Row: React.FC<{
  y: number; code: string; result?: string; color?: string; o?: number; h?: number; size?: number;
}> = ({ y, code, result, color = ICE, o = 1, h = 130, size = 36 }) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={h} r={24} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
    <T x={112} y={y + h / 2 + 13} size={size} fill={color} mono>{code}</T>
    {result ? (
      <T x={968} y={y + h / 2 + 12} size={size} fill={color} mono anchor="end" weight={700}>{result}</T>
    ) : null}
  </g>
);

export const ToFixedScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: the answer that looks wrong ---- */}
      <g opacity={panelOp(f, 0, l(2))}>
        <Label y={272} o={op(f, 2, 12)}>ROUND ONE POINT ZERO ZERO FIVE</Label>

        <Row y={330} code="(1.005).toFixed(2)" />

        <Arrow x1={540} y1={480} x2={540} y2={556} p={clamp01((f - 34) / 16)} color={CORAL} width={6} />

        <g opacity={op(f, 50, 14)}>
          <Row y={576} code='"1.00"' result="NOT 1.01" color={CORAL} h={150} size={40} />
          <g opacity={op(f, 64, 14)}>
            <Card x={70} y={776} w={940} h={130} r={24} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}66`} />
            <T x={112} y={826} size={30} fill={CORAL} mono weight={700}>two hundredths vanished</T>
            <T x={112} y={872} size={24} fill={MUTED} mono>the method did what it was told</T>
          </g>
        </g>
      </g>

      {/* ---- panel 2: the number you wrote vs the number stored ---- */}
      <g opacity={panelOp(f, l(2), l(4))}>
        <Label y={272} o={op(f, l(2), 12)} color={ICE}>WHAT YOU WROTE</Label>
        <Row y={316} code="1.005" h={130} size={44} />

        <Label y={510} o={op(f, l(2) + 10, 12)} color={GOLD}>WHAT THE COMPUTER KEEPS</Label>
        <g opacity={op(f, l(2) + 10, 14)}>
          <Row y={552} code="1.00499999999999989" color={GOLD} h={140} size={40} />
        </g>

        <g opacity={op(f, l(3), 14)}>
          <Card x={70} y={742} w={940} h={170} r={24} fill="rgba(251,191,36,0.10)" stroke={`${GOLD}66`} />
          <T x={112} y={800} size={28} fill={GOLD} mono weight={700}>seventeen digits apart</T>
          <T x={112} y={856} size={24} fill={MUTED} mono>the console prints 1.005 and hides the rest</T>
        </g>
      </g>

      {/* ---- panel 3: why the rounding is correct ---- */}
      <g opacity={panelOp(f, l(4), l(7) - 4)}>
        <Label y={272} o={op(f, l(4), 12)}>BINARY CANNOT HOLD 1.005</Label>

        <Row y={316} code="1.005" result="1.004999..." color={ICE} h={130} />
        <Arrow x1={540} y1={466} x2={540} y2={546} p={clamp01((f - l(4) - 20) / 16)} color={MINT} width={6} />
        <g opacity={op(f, l(4) + 20, 14)}>
          <Row y={566} code='"1.00"' result="nearest" color={MINT} h={140} />
          <Card x={70} y={736} w={940} h={180} r={24} fill="rgba(94,234,212,0.08)" stroke={`${MINT}55`} />
          <T x={112} y={796} size={30} fill={MINT} mono weight={700}>the stored value is lower</T>
          <T x={112} y={852} size={24} fill={MUTED} mono>so two decimals round down, not up</T>
        </g>
      </g>

      {/* ---- panel 4: the money rule ---- */}
      <g opacity={panelOp(f, l(7) - 4, 846)}>
        <Label y={272} o={op(f, l(7), 12)} color={MINT}>STORE MONEY AS INTEGERS</Label>

        <Card x={70} y={316} w={940} h={170} r={24} fill="rgba(94,234,212,0.10)" stroke={`${MINT}66`} />
        <T x={112} y={380} size={34} fill={MINT} mono weight={700}>4599 cents</T>
        <T x={112} y={432} size={26} fill={ICE} mono>never 45.99 dollars</T>

        <Card x={70} y={510} w={940} h={170} r={24} fill="rgba(249,112,102,0.08)" stroke={`${CORAL}55`} />
        <T x={112} y={574} size={34} fill={CORAL} mono weight={700}>a float is an estimate</T>
        <T x={112} y={626} size={26} fill={MUTED} mono>an integer is a count</T>

        <Pill x={300} y={760} label="NOT THE METHOD" color={GOLD} size={28} />
        <T x={540} y={880} size={26} fill={MUTED} anchor="middle" mono opacity={op(f, l(7), 12)}>
          the bug is in the literal
        </T>
      </g>
    </>
  );
};
