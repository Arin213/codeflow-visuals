/* ==================================================================
 * SHORT 7 — object identity. Frame 0 carries all three comparisons so
 * the contradiction is the thumbnail. Code 48 / result 56.
 * Every panel fills y 300–930; nothing sits under the caption card.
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

const Row: React.FC<{ y: number; h?: number; code: string; result: string; color?: string; o?: number }> = ({
  y, h = 200, code, result, color = ICE, o = 1,
}) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={h} r={28} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
    <T x={112} y={y + h / 2 + 18} size={48} fill={color} mono>{code}</T>
    <T x={968} y={y + h / 2 + 20} size={56} fill={color} mono anchor="end" weight={700}>{result}</T>
  </g>
);

const Note: React.FC<{ y: number; text: string; color?: string; o?: number; size?: number }> = ({
  y, text, color = MUTED, o = 1, size = 30,
}) => (
  <T x={540} y={y} size={size} fill={color} anchor="middle" opacity={o}>{text}</T>
);

export const ObjScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: all three comparisons from frame 0 ---- */}
      <g opacity={clamp01(1 - (f - l(3)) / 10)}>
        <Label y={262} o={op(f, 0, 8)}>SAME CONTENTS</Label>

        <Row y={300} h={225} code={"{ } === { }"} result={"false"} color={CORAL} o={op(f, 0, 8)} />
        <Row y={548} h={225} code={'{ a: 1 } === { a: 1 }'} result={"false"} color={CORAL} o={op(f, 4, 8)} />
        <Row y={796} h={225} code={"o === o"} result={"true"} color={MINT} o={op(f, 0, 8)} />
      </g>

      {/* ---- panel 2: two addresses ---- */}
      <g opacity={panelOp(f, l(3), l(5))}>
        <Label y={262} color={GOLD} o={op(f, l(3), 10)}>NOT A VALUE. AN ADDRESS.</Label>

        <g opacity={op(f, l(3) + 4, 10)}>
          <Card x={70} y={320} w={440} h={300} r={28} fill="rgba(251,191,36,0.08)" stroke={`${GOLD}55`} />
          <T x={290} y={402} size={34} fill={ICE} mono anchor="middle">object A</T>
          <T x={290} y={492} size={46} fill={GOLD} mono anchor="middle">@1a2</T>
          <T x={290} y={566} size={26} fill={MUTED} mono anchor="middle">{"{ }"}</T>
        </g>

        <g opacity={op(f, l(3) + 14, 10)}>
          <Card x={570} y={320} w={440} h={300} r={28} fill="rgba(251,191,36,0.08)" stroke={`${GOLD}55`} />
          <T x={790} y={402} size={34} fill={ICE} mono anchor="middle">object B</T>
          <T x={790} y={492} size={46} fill={GOLD} mono anchor="middle">@3f9</T>
          <T x={790} y={566} size={26} fill={MUTED} mono anchor="middle">{"{ }"}</T>
        </g>

        <Row
          y={620}
          h={150}
          code={"{ } !== { }"}
          result={"true"}
          color={MINT}
          o={op(f, l(3) + 16, 10)}
        />

        <Note y={830} text="the contents match" o={op(f, l(3) + 30, 10)} />
        <Note y={890} text="the addresses do not" color={CORAL} o={op(f, l(3) + 44, 10)} />
        <Note y={1000} text="triple equals compares addresses" o={op(f, l(4) + 4, 10)} size={28} />
      </g>

      {/* ---- panel 3: one address, twice ---- */}
      <g opacity={panelOp(f, l(5), l(7) - 8)}>
        <Label y={262} color={MINT} o={op(f, l(5), 10)}>THE SAME OBJECT</Label>

        <g opacity={op(f, l(5) + 4, 10)}>
          <Card x={70} y={320} w={940} h={220} r={28} fill="rgba(94,234,212,0.08)" stroke={`${MINT}55`} />
          <T x={112} y={428} size={36} fill={ICE} mono>const o = {"{ }"}</T>
          <T x={968} y={432} size={48} fill={MINT} mono anchor="end" weight={700}>@1a2</T>
        </g>

        <g opacity={op(f, l(5) + 22, 10)}>
          <Card x={70} y={580} w={940} h={200} r={28} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
          <T x={112} y={690} size={48} fill={ICE} mono>o === o</T>
          <T x={968} y={694} size={56} fill={MINT} mono anchor="end" weight={700}>true</T>
        </g>

        <Note y={850} text="one address on both sides" o={op(f, l(6) + 4, 10)} />
        <Note y={914} text="so it only has to match itself" o={op(f, l(6) + 24, 10)} size={26} />
      </g>

      {/* ---- panel 4: the payoff ---- */}
      <g opacity={panelOp(f, l(7) - 8, 816)}>
        <Label y={262} color={ICE} o={op(f, l(7) - 8, 10)}>ONE RULE</Label>

        <g opacity={op(f, l(7) - 4, 10)}>
          <Card x={70} y={300} w={940} h={300} r={28} fill="rgba(249,112,102,0.08)" stroke={`${CORAL}55`} />
          <T x={112} y={400} size={42} fill={CORAL} mono weight={700}>same contents</T>
          <T x={112} y={474} size={34} fill={ICE} mono>a new object every time</T>
          <T x={112} y={546} size={26} fill={MUTED} mono>so the comparison fails</T>
        </g>

        <g opacity={op(f, l(7) + 6, 10)}>
          <Card x={70} y={640} w={940} h={300} r={28} fill="rgba(94,234,212,0.08)" stroke={`${MINT}55`} />
          <T x={112} y={750} size={42} fill={MINT} mono weight={700}>same address</T>
          <T x={112} y={824} size={34} fill={ICE} mono>the same object, held twice</T>
          <T x={112} y={896} size={26} fill={MUTED} mono>so the comparison passes</T>
        </g>
      </g>
    </>
  );
};
