/* ==================================================================
 * SHORT — hoisting. One code block, four panels, bottom-up arrows.
 * Canvas zone y 220–1140; captions start at 1176.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Arrow, Card, Check, clamp01, op, Pill, T, Wrap } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT, MUTED } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 12);
  if (to === undefined) return a;
  return a * (1 - clamp01((f - to) / 10));
};

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: "start" | "middle" | "end" }> = ({
  x, y, children, color = MUTED, size = 22, anchor = "start",
}) => (
  <T x={x} y={y} size={size} fill={color} mono anchor={anchor} spacing={3} weight={600}>
    {children}
  </T>
);

/* one row of the code block: number, code, status */
const Row: React.FC<{
  y: number;
  code: string;
  status?: string;
  color?: string;
  o?: number;
  dim?: boolean;
}> = ({ y, code, status, color = MINT, o = 1, dim }) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={110} r={20} fill={dim ? "rgba(13,32,44,0.7)" : "rgba(13,32,44,0.92)"} stroke="rgba(220,231,240,0.14)" />
    <T x={110} y={y + 68} size={34} fill={ICE} mono>{code}</T>
    {status ? <T x={980} y={y + 68} size={28} fill={color} mono anchor="end" weight={700}>{status}</T> : null}
  </g>
);

export const HoistScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;
  const rise = clamp01((f - l(2)) / 20);
  const split = op(f, l(4), 14);

  return (
    <>
      {/* ---- panel 1: three identical-looking lines ---- */}
      <g opacity={panelOp(f, 0, l(2))}>
        <Label x={70} y={272} color={MUTED}>SAME FILE, THREE LINES</Label>
        <Row y={330} code="run();" status={f > l(1) ? "works" : undefined} color={MINT} o={op(f, 0, 10)} />
        <Row y={480} code="var a = 1;" status={f > l(1) + 18 ? "undefined" : undefined} color={GOLD} o={op(f, 6, 10)} />
        <Row y={630} code="let b = 2;" status={f > l(1) + 36 ? "throws" : undefined} color={CORAL} o={op(f, 12, 10)} />
        <Wrap x={540} y={880} w={900} size={34} fill={MUTED} anchor="middle" max={2}>
          same file. same order. nothing in common.
        </Wrap>
      </g>

      {/* ---- panel 2: hoisting — the name moves up ---- */}
      <g opacity={panelOp(f, l(2), l(5))}>
        <Label x={70} y={272} color={MINT}>WHERE THE NAME ACTUALLY LIVES</Label>

        <Card x={70} y={300} w={940} h={230} r={24} fill="rgba(94,234,212,0.06)" stroke={`${MINT}55`} />
        <Label x={110} y={352} color={MINT}>TOP OF SCOPE</Label>
        <T x={110} y={440} size={40} fill={ICE} mono>run · a · b</T>
        <T x={110} y={494} size={24} fill={MUTED} mono>names only</T>

        <Arrow x1={540} y1={620} x2={540} y2={545} p={rise} color={MINT} width={6} />
        <T x={590} y={590} size={24} fill={MINT} mono>hoisted</T>

        <Card x={70} y={650} w={940} h={200} r={24} fill="rgba(13,32,44,0.92)" stroke="rgba(220,231,240,0.14)" />
        <T x={110} y={722} size={34} fill={ICE} mono>function run() {"{"} … {"}"}</T>
        <T x={110} y={790} size={24} fill={MUTED} mono>whole function moves up</T>

        <g opacity={split}>
          <Card x={70} y={900} w={440} h={190} r={22} fill="rgba(245,201,123,0.08)" stroke={`${GOLD}66`} />
          <Label x={100} y={950} color={GOLD}>NAME</Label>
          <T x={100} y={1020} size={36} fill={ICE} mono>a</T>
          <T x={100} y={1060} size={22} fill={MUTED}>goes up</T>

          <Card x={570} y={900} w={440} h={190} r={22} fill="rgba(220,231,240,0.04)" stroke="rgba(220,231,240,0.16)" />
          <Label x={600} y={950} color={MUTED}>VALUE</Label>
          <T x={600} y={1020} size={36} fill={MUTED} mono>1</T>
          <T x={600} y={1060} size={22} fill={MUTED}>stays behind</T>
        </g>
      </g>

      {/* ---- panel 3: the dead zone ---- */}
      <g opacity={panelOp(f, l(5), l(8))}>
        <Label x={70} y={272} color={CORAL}>LET AND CONST</Label>

        <Card x={70} y={300} w={940} h={120} r={20} fill="rgba(13,32,44,0.92)" stroke="rgba(220,231,240,0.14)" />
        <T x={110} y={372} size={34} fill={ICE} mono>console.log(b);</T>
        <T x={980} y={372} size={28} fill={CORAL} mono anchor="end" weight={700}>ReferenceError</T>

        <rect x={70} y={470} width={940} height={120} rx={20} fill="rgba(249,112,102,0.14)" stroke={`${CORAL}77`} />
        <T x={540} y={545} size={30} fill={CORAL} mono anchor="middle" weight={700}>TEMPORAL DEAD ZONE</T>

        <Card x={70} y={640} w={940} h={120} r={20} fill="rgba(13,32,44,0.92)" stroke="rgba(220,231,240,0.14)" />
        <T x={110} y={712} size={34} fill={ICE} mono>let b = 2;</T>
        <T x={980} y={712} size={28} fill={MINT} mono anchor="end" weight={700}>safe from here</T>

        <T x={540} y={820} size={26} fill={MUTED} anchor="middle">it exists, it is just locked</T>

        <g opacity={op(f, l(7), 14)}>
          <Check x={120} y={960} color={MUTED} s={1.0} />
          <T x={165} y={960} size={26} fill={MUTED} mono>declared but not initialised</T>
        </g>
      </g>

      {/* ---- panel 4: the recap ---- */}
      <g opacity={panelOp(f, l(8), l(9))}>
        <Label x={70} y={272} color={MINT}>THREE KEYWORDS, THREE RULES</Label>
        {[
          { k: "function", v: "hoisted with its body", c: MINT },
          { k: "var", v: "hoisted, value stays", c: GOLD },
          { k: "let / const", v: "hoisted, then locked", c: CORAL },
        ].map((row, i) => {
          const o = op(f, l(8) + i * 8, 12);
          return (
            <g key={row.k} opacity={o}>
              <Card x={70} y={310 + i * 200} w={940} h={170} r={24} fill="rgba(13,32,44,0.9)" stroke={`${row.c}55`} />
              <T x={110} y={392 + i * 200} size={36} fill={row.c} mono weight={700}>{row.k}</T>
              <T x={110} y={444 + i * 200} size={26} fill={MUTED} mono>{row.v}</T>
            </g>
          );
        })}
        <Pill x={330} y={980} label="MEMORISE THE ORDER" color={MINT} size={28} />
      </g>
    </>
  );
};
