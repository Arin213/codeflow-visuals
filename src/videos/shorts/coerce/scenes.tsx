/* ==================================================================
 * SHORT 6 — coercion. Hook in frame 0: two cards, same inputs,
 * results that contradict each other. Four panels: contradiction,
 * the plus rule, the minus rule, the one-line payoff.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Card, clamp01, op, T } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT, MUTED } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 12);
  if (to === undefined) return a;
  const b = clamp01((f - to) / 10);
  return a * (1 - b);
};

const Label: React.FC<{ y: number; children: React.ReactNode; color?: string; o?: number; size?: number }> = ({
  y, children, color = MUTED, o = 1, size = 22,
}) => (
  <T x={540} y={y} size={size} fill={color} mono anchor="middle" spacing={4} weight={700} opacity={o}>
    {children}
  </T>
);

const Row: React.FC<{ y: number; code: string; result?: string; color?: string; o?: number; h?: number; size?: number }> = ({
  y, code, result, color = ICE, o = 1, h = 130, size = 38,
}) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={h} r={24} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
    <T x={112} y={y + h / 2 + 14} size={size} fill={color} mono>{code}</T>
    {result ? (
      <T x={968} y={y + h / 2 + 14} size={size} fill={color} mono anchor="end" weight={700}>{result}</T>
    ) : null}
  </g>
);

export const CoerceScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: the contradiction, on screen at frame 0 ---- */}
      <g opacity={clamp01(1 - (f - l(4)) / 12)}>
        <Label y={272} o={op(f, 44, 10)}>SAME INPUTS</Label>

        <Row y={320} code={'1 + "1"'} result={'"11"'} color={CORAL} o={op(f, 44, 10)} />
        <Row y={470} code={'1 - "1"'} result={"0"} color={MINT} o={op(f, 52, 10)} />

        <g opacity={op(f, 64, 12)}>
          <Card x={70} y={650} w={940} h={132} r={24} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}55`} />
          <T x={540} y={702} size={28} fill={CORAL} mono anchor="middle" weight={700}>one returns text</T>
          <T x={540} y={748} size={28} fill={ICE} mono anchor="middle">one returns a number</T>
        </g>

        <T x={540} y={850} size={30} fill={MUTED} anchor="middle" opacity={op(f, 82, 14)}>
          nothing changed but the operator
        </T>
      </g>

      {/* ---- panel 2: plus joins ---- */}
      <g opacity={panelOp(f, l(4), l(5))}>
        <Label y={272} color={GOLD} o={op(f, l(4), 12)}>PLUS PREFERS TEXT</Label>

        <Row y={330} code={'typeof (1 + "1")'} result={'"string"'} color={GOLD} h={128} o={op(f, l(4) + 4, 12)} />

        <T x={540} y={520} size={30} fill={ICE} anchor="middle" opacity={op(f, l(4) + 14, 12)}>
          the right side is a string
        </T>
        <T x={540} y={566} size={30} fill={MUTED} anchor="middle" opacity={op(f, l(4) + 20, 12)}>
          so plus joins instead of adding
        </T>

        <g opacity={op(f, l(4) + 30, 14)}>
          <Card x={70} y={620} w={940} h={150} r={24} fill="rgba(251,191,36,0.10)" stroke={`${GOLD}55`} />
          <T x={112} y={670} size={38} fill={ICE} mono>{'"1" + 1'}</T>
          <T x={968} y={670} size={38} fill={GOLD} mono anchor="end" weight={700}>{'"11"'}</T>
          <T x={112} y={722} size={24} fill={MUTED} mono>string on the left works too</T>
        </g>

        <g opacity={op(f, l(4) + 52, 14)}>
          <Card x={70} y={800} w={940} h={130} r={24} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
          <T x={112} y={878} size={34} fill={MUTED} mono>1 + 1</T>
          <T x={968} y={878} size={34} fill={ICE} mono anchor="end">2</T>
          <T x={112} y={918} size={22} fill={MUTED} mono>no string, so it just adds</T>
        </g>
      </g>

      {/* ---- panel 3: minus converts ---- */}
      <g opacity={panelOp(f, l(5), l(6))}>
        <Label y={272} color={MINT} o={op(f, l(5), 12)}>MINUS HAS NO TEXT MODE</Label>

        <Row y={330} code={'typeof (1 - "1")'} result={'"number"'} color={MINT} h={128} o={op(f, l(5) + 4, 12)} />

        <T x={540} y={520} size={30} fill={ICE} anchor="middle" opacity={op(f, l(5) + 14, 12)}>
          the string is converted first
        </T>

        <g opacity={op(f, l(5) + 24, 14)}>
          <Card x={70} y={600} w={940} h={120} r={24} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
          <T x={112} y={672} size={34} fill={MUTED} mono>{'Number("1")'}</T>
          <T x={968} y={672} size={34} fill={MINT} mono anchor="end" weight={700}>1</T>
        </g>

        <g opacity={op(f, l(5) + 46, 14)}>
          <Card x={70} y={760} w={940} h={140} r={24} fill="rgba(94,234,212,0.10)" stroke={`${MINT}55`} />
          <T x={112} y={830} size={38} fill={ICE} mono>1 - 1</T>
          <T x={968} y={830} size={38} fill={MINT} mono anchor="end" weight={700}>0</T>
        </g>
      </g>

      {/* ---- panel 4: the payoff ---- */}
      <g opacity={panelOp(f, l(6), l(7) - 4)}>
        <Label y={272} color={ICE} o={op(f, l(6), 12)}>ONE RULE</Label>

        <g opacity={op(f, l(6) + 6, 14)}>
          <Card x={70} y={330} w={940} h={220} r={26} fill="rgba(249,112,102,0.08)" stroke={`${CORAL}55`} />
          <T x={112} y={400} size={40} fill={CORAL} mono weight={700}>+</T>
          <T x={112} y={462} size={30} fill={ICE} mono>string on either side</T>
          <T x={112} y={508} size={30} fill={MUTED} mono>joins them as text</T>
        </g>

        <g opacity={op(f, l(6) + 26, 14)}>
          <Card x={70} y={600} w={940} h={220} r={26} fill="rgba(94,234,212,0.08)" stroke={`${MINT}55`} />
          <T x={112} y={670} size={40} fill={MINT} mono weight={700}>-  *  /  %</T>
          <T x={112} y={732} size={30} fill={ICE} mono>no text version at all</T>
          <T x={112} y={778} size={30} fill={MUTED} mono>both sides become numbers</T>
        </g>
      </g>
    </>
  );
};
