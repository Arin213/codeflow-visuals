/* ==================================================================
 * SHORT 7 — NaN. Hook on frame 0: a value compared to itself and
 * coming back false. Large type: code 48, result 56.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Card, clamp01, op, T } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT, MUTED } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 10);
  if (to === undefined) return a;
  return a * (1 - clamp01((f - to) / 8));
};

const Label: React.FC<{ y: number; children: React.ReactNode; color?: string; o?: number }> = ({
  y, children, color = MUTED, o = 1,
}) => (
  <T x={540} y={y} size={26} fill={color} mono anchor="middle" spacing={4} weight={700} opacity={o}>
    {children}
  </T>
);

const Row: React.FC<{ y: number; code: string; result?: string; color?: string; o?: number; h?: number }> = ({
  y, code, result, color = ICE, o = 1, h = 150,
}) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={h} r={26} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.18)" />
    <T x={116} y={y + h / 2 + 17} size={48} fill={color} mono>{code}</T>
    {result ? (
      <T x={964} y={y + h / 2 + 20} size={56} fill={color} mono anchor="end" weight={700}>{result}</T>
    ) : null}
  </g>
);

export const NanScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: the hook, visible at frame 0 ---- */}
      <g opacity={clamp01(1 - (f - l(2)) / 10)}>
        <Label y={266} o={op(f, 0, 8)}>ONE VALUE, COMPARED TO ITSELF</Label>

        <Row y={310} code="NaN === NaN" result="false" color={CORAL} o={op(f, 0, 8)} />

        <g opacity={op(f, 14, 10)}>
          <Card x={70} y={520} w={940} h={150} r={26} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}55`} />
          <T x={540} y={580} size={34} fill={CORAL} mono anchor="middle" weight={700}>not equal to itself</T>
          <T x={540} y={630} size={28} fill={ICE} mono anchor="middle">nothing else on this channel does that</T>
        </g>

        <g opacity={op(f, 52, 10)}>
          <Card x={70} y={730} w={940} h={140} r={26} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.18)" />
          <T x={116} y={812} size={44} fill={ICE} mono>typeof NaN</T>
          <T x={964} y={818} size={52} fill={GOLD} mono anchor="end" weight={700}>"number"</T>
        </g>

        <T x={540} y={950} size={28} fill={MUTED} anchor="middle" opacity={op(f, 74, 12)}>
          it is a number that refuses to act like one
        </T>
      </g>

      {/* ---- panel 2: where it comes from ---- */}
      <g opacity={panelOp(f, l(2), l(4))}>
        <Label y={266} color={GOLD} o={op(f, l(2), 10)}>WHAT LEAVES IT BEHIND</Label>

        <Row y={310} code="0 / 0" result="NaN" color={GOLD} o={op(f, l(2) + 4, 10)} />
        <Row y={490} code={'Number("abc")'} result="NaN" color={GOLD} o={op(f, l(2) + 18, 10)} />

        <T x={540} y={720} size={32} fill={ICE} anchor="middle" opacity={op(f, l(3) + 6, 12)}>
          a broken result, not a number
        </T>
        <T x={540} y={772} size={28} fill={MUTED} anchor="middle" opacity={op(f, l(3) + 20, 12)}>
          every failure looks identical
        </T>
      </g>

      {/* ---- panel 3: why equality fails ---- */}
      <g opacity={panelOp(f, l(4), l(5))}>
        <Label y={266} color={CORAL} o={op(f, l(4), 10)}>TWO FAILURES, TWO INSTANCES</Label>

        <g opacity={op(f, l(4) + 4, 10)}>
          <Card x={90} y={320} w={420} h={200} r={26} fill="rgba(249,112,102,0.08)" stroke={`${CORAL}55`} />
          <T x={300} y={400} size={48} fill={CORAL} mono anchor="middle" weight={700}>NaN</T>
          <T x={300} y={462} size={26} fill={MUTED} mono anchor="middle">failure one</T>
        </g>

        <g opacity={op(f, l(4) + 16, 10)}>
          <Card x={570} y={320} w={420} h={200} r={26} fill="rgba(249,112,102,0.08)" stroke={`${CORAL}55`} />
          <T x={780} y={400} size={48} fill={CORAL} mono anchor="middle" weight={700}>NaN</T>
          <T x={780} y={462} size={26} fill={MUTED} mono anchor="middle">failure two</T>
        </g>

        <T x={540} y={600} size={34} fill={ICE} anchor="middle" opacity={op(f, l(4) + 30, 12)}>
          identical, and still not equal
        </T>

        <g opacity={op(f, l(4) + 46, 12)}>
          <Card x={70} y={660} w={940} h={140} r={26} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.18)" />
          <T x={116} y={742} size={44} fill={ICE} mono>NaN === NaN</T>
          <T x={964} y={748} size={52} fill={CORAL} mono anchor="end" weight={700}>false</T>
        </g>
      </g>

      {/* ---- panel 4: the fix ---- */}
      <g opacity={panelOp(f, l(5), l(7) - 4)}>
        <Label y={266} color={MINT} o={op(f, l(5), 10)}>STOP COMPARING</Label>

        <Row y={310} code="Number.isNaN(NaN)" result="true" color={MINT} o={op(f, l(5) + 4, 10)} />

        <g opacity={op(f, l(6) + 6, 12)}>
          <Card x={70} y={520} w={940} h={150} r={26} fill="rgba(249,112,102,0.07)" stroke={`${CORAL}44`} />
          <T x={116} y={600} size={44} fill={MUTED} mono>NaN === NaN</T>
          <T x={964} y={606} size={52} fill={CORAL} mono anchor="end" weight={700}>false</T>
        </g>

        <T x={540} y={760} size={34} fill={ICE} anchor="middle" opacity={op(f, l(6) + 28, 12)}>
          ask a question, do not compare
        </T>
      </g>
    </>
  );
};
