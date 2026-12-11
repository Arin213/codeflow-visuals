/* ==================================================================
 * SHORT — JavaScript vs TypeScript (Peter-pattern test).
 * 2-section comparison format: frame-0 hook, numbered sections,
 * alternating sides, verdict card last. Code 48 / result 56.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Card, clamp01, Label, Note, op, Row, T, makePanelOp } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = makePanelOp(10, 8);

const CodeCard: React.FC<{ y: number; h: number; lines: string[]; color?: string; o?: number }> = ({
  y, h, lines, color = ICE, o = 1,
}) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={h} r={28} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
    {lines.map((ln, i) => (
      <T key={i} x={112} y={y + 78 + i * 68} size={44} fill={color} mono>{ln}</T>
    ))}
  </g>
);

export const JstsScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;
  const last = L[L.length - 1].e;

  return (
    <>
      {/* ---- hook: same call, two outcomes (frame 0) ---- */}
      <g opacity={clamp01(1 - (f - l(2)) / 10)}>
        <Label y={262}>JAVASCRIPT VS TYPESCRIPT</Label>
        <Row y={410} h={255} code={'add(1, "2")'} result={'"12"'} color={MINT} note="JavaScript — runs it" noteCodeDy={-24} noteDy={56} />
        <Row y={695} h={255} code={'add(1, "2")'} result="error" color={CORAL} note="TypeScript — stops it" noteCodeDy={-24} noteDy={56} />
        <Note y={1040} text="same code, two outcomes" o={op(f, l(1), 10)} />
      </g>

      {/* ---- 01: the identical code ---- */}
      <g opacity={panelOp(f, l(2), l(7))}>
        <Label y={262}>01 · THE CODE IS IDENTICAL</Label>
        <CodeCard y={316} h={280} lines={["function add(a, b) {", "  return a + b;", "}"]} o={op(f, l(2) + 4, 10)} />
        <Row y={636} h={195} code="add(1, 2)" result="3" color={ICE} o={op(f, l(3) + 14, 10)} />
        <Row y={866} h={195} code={'add(1, "2")'} result={'"12"'} color={CORAL} o={op(f, l(5) + 6, 10)} />
        <Note y={1124} text="no warning. the bug ships." color={CORAL} o={op(f, l(6) + 8, 10)} />
      </g>

      {/* ---- 02: what TypeScript adds ---- */}
      <g opacity={panelOp(f, l(7), l(12))}>
        <Label y={262}>02 · WHAT TYPESCRIPT ADDS</Label>
        <CodeCard y={316} h={280} lines={["function add(a: number,", "        b: number): number {", "  return a + b; }"]} color={GOLD} o={op(f, l(7) + 4, 10)} />
        <Row y={640} h={210} code={'add(1, "2")'} result="error" color={CORAL} note="stopped in your editor" noteCodeDy={-20} noteDy={54} o={op(f, l(9) + 4, 10)} />
        <Note y={930} text="before the code ever runs" o={op(f, l(10) + 6, 10)} />
      </g>

      {/* ---- 03: editor safety net ---- */}
      <g opacity={panelOp(f, l(12), l(15))}>
        <Label y={262}>03 · EDITOR SAFETY NET</Label>
        <Row y={320} h={180} code="autocomplete" result="types" color={ICE} note="knows what each value can be" o={op(f, l(12) + 8, 10)} />
        <Row y={530} h={180} code="rename" result="all uses" color={ICE} note="every call site updates" o={op(f, l(13) + 6, 10)} />
        <Row y={740} h={180} code="broken shape" result="error" color={CORAL} note="points at the exact line" o={op(f, l(14) + 6, 10)} />
      </g>

      {/* ---- 04: costs ---- */}
      <g opacity={panelOp(f, l(15), l(19))}>
        <Label y={262}>04 · WHAT IT COSTS</Label>
        <Row y={320} h={180} code="compile step" result="+1" color={GOLD} note="between writing and shipping" o={op(f, l(16) + 6, 10)} />
        <Row y={530} h={180} code="types to maintain" result="ongoing" color={GOLD} note="as the code grows" o={op(f, l(17) + 6, 10)} />
        <Row y={740} h={180} code="learning curve" result="team" color={GOLD} note="for new developers" o={op(f, l(18) + 6, 10)} />
      </g>

      {/* ---- 05 + verdict ---- */}
      <g opacity={panelOp(f, l(19) - 4, last + 10)}>
        <Label y={262} color={ICE}>05 · WHERE EACH WINS</Label>

        <g opacity={op(f, l(19) + 4, 10)}>
          <Card x={70} y={316} w={940} h={210} r={28} fill="rgba(94,234,212,0.08)" stroke={`${MINT}55`} />
          <T x={112} y={400} size={46} fill={MINT} mono weight={700}>JavaScript</T>
          <T x={112} y={468} size={34} fill={ICE} mono>small scripts, prototypes</T>
        </g>

        <g opacity={op(f, l(21) + 4, 10)}>
          <Card x={70} y={556} w={940} h={210} r={28} fill="rgba(251,191,36,0.08)" stroke={`${GOLD}55`} />
          <T x={112} y={640} size={46} fill={GOLD} mono weight={700}>TypeScript</T>
          <T x={112} y={708} size={34} fill={ICE} mono>large applications</T>
        </g>

        <Note y={846} text="start fast → JavaScript" color={MINT} o={op(f, l(23) + 4, 10)} />
        <Note y={912} text="others read it → TypeScript" color={GOLD} o={op(f, l(24) + 4, 10)} />
        <Note y={1006} text="one of them checks first" color={ICE} o={op(f, l(25) + 4, 10)} size={34} />
      </g>
    </>
  );
};
