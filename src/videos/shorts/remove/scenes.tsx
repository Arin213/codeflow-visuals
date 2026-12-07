/* ==================================================================
 * SHORT 6 — delete does not delete. Vertical-first, 1080x1920.
 * Frame 0 is the hook: the hole and length 3 are already on screen
 * before a single word of narration, so the thumbnail IS the shock.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Arrow, Card, Check, clamp01, op, T } from "../../video-7-shorts/parts";
import { CORAL, GOLD, ICE, MINT, MUTED } from "../../video-7-http/lesson";

type P = { f: number; L: Line[] };

const panelOp = (f: number, from: number, to?: number) => {
  const a = op(f, from, 10);
  if (to === undefined) return a;
  return a * (1 - clamp01((f - to) / 10));
};

const Label: React.FC<{ y: number; children: React.ReactNode; color?: string; o?: number }> = ({
  y, children, color = MUTED, o = 1,
}) => (
  <T x={540} y={y} size={22} fill={color} mono anchor="middle" spacing={4} weight={700} opacity={o}>
    {children}
  </T>
);

/* one array slot */
const Slot: React.FC<{ x: number; y: number; value: string; hole?: boolean; o?: number; scale?: number }> = ({
  x, y, value, hole = false, o = 1, scale = 1,
}) => (
  <g opacity={o} transform={`translate(${x + 140} ${y + 70}) scale(${scale}) translate(${-140} ${-70})`}>
    <Card
      x={0} y={0} w={280} h={140} r={22}
      fill={hole ? "rgba(249,112,102,0.06)" : "rgba(13,32,44,0.92)"}
      stroke={hole ? CORAL : "rgba(220,231,240,0.20)"}
    />
    {hole ? (
      <rect x={2} y={2} width={276} height={136} rx={20} fill="none"
        stroke={CORAL} strokeWidth={2} strokeDasharray="12 10" opacity={0.85} />
    ) : null}
    <T x={140} y={88} size={46} fill={hole ? CORAL : ICE} mono anchor="middle" weight={hole ? 400 : 700}>
      {value}
    </T>
  </g>
);

const Row: React.FC<{ y: number; code: string; result: string; color?: string; o?: number }> = ({
  y, code, result, color = ICE, o = 1,
}) => (
  <g opacity={o}>
    <Card x={90} y={y} w={900} h={118} r={22} fill="rgba(13,32,44,0.9)" stroke="rgba(220,231,240,0.16)" />
    <T x={126} y={y + 72} size={32} fill={color} mono>{code}</T>
    <T x={954} y={y + 70} size={26} fill={color} mono anchor="end" weight={700}>{result}</T>
  </g>
);

export const RemoveScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;

  return (
    <>
      {/* ---- panel 1: the hole (frame 0 hook) ---- */}
      <g opacity={1 - clamp01((f - l(3)) / 10)}>
        <Label y={272}>DELETE THE MIDDLE ITEM</Label>

        <Slot x={100} y={330} value="a" />
        <Slot x={400} y={330} value="b" hole={f >= 46} o={1} />
        <Slot x={700} y={330} value="c" />

        <T x={540} y={552} size={34} fill={CORAL} mono anchor="middle" weight={700}>
          {"delete arr[1]"}
        </T>

        <g opacity={op(f, 58, 10)}>
          <T x={540} y={626} size={30} fill={ICE} mono anchor="middle" weight={700}>
            {"[ \"a\", <empty>, \"c\" ]"}
          </T>
          <T x={540} y={676} size={26} fill={CORAL} mono anchor="middle">
            length is still 3
          </T>
        </g>

        <g opacity={op(f, 80, 12)}>
          <Card x={90} y={720} w={900} h={150} r={24} fill="rgba(249,112,102,0.10)" stroke={`${CORAL}66`} />
          <T x={540} y={788} size={34} fill={CORAL} weight={800} anchor="middle">it removed nothing</T>
          <T x={540} y={836} size={22} fill={MUTED} mono anchor="middle">the slot is empty, the array is not shorter</T>
        </g>
      </g>

      {/* ---- panel 2: what the hole does to your code ---- */}
      <g opacity={panelOp(f, l(3), l(5))}>
        <Label y={272} color={GOLD}>THE HOLE IS CONTAGIOUS</Label>

        <Row y={330} code="arr.map(x => x)" result="2 items" color={GOLD} o={op(f, l(3) + 4, 10)} />
        <Row y={470} code="arr.filter(Boolean)" result="2 items" color={GOLD} o={op(f, l(3) + 14, 10)} />
        <Row y={610} code="arr.length" result="3" color={CORAL} o={op(f, l(4), 10)} />

        <g opacity={op(f, l(4) + 12, 12)}>
          <T x={540} y={800} size={26} fill={MUTED} mono anchor="middle">
            every loop agrees it is empty
          </T>
          <T x={540} y={844} size={26} fill={MUTED} mono anchor="middle">
            every length check says it is not
          </T>
        </g>
      </g>

      {/* ---- panel 3: the fix ---- */}
      <g opacity={panelOp(f, l(5), l(6) + 4)}>
        <Label y={272} color={MINT}>SPLICE REMOVES</Label>

        <Card x={90} y={320} w={900} h={118} r={22} fill="rgba(13,32,44,0.9)" stroke={`${MINT}55`} />
        <T x={126} y={392} size={32} fill={ICE} mono>{"arr.splice(1, 1)"}</T>
        <T x={954} y={390} size={26} fill={MINT} mono anchor="end" weight={700}>1 item</T>

        <g opacity={op(f, l(5) + 10, 12)}>
          <Arrow x1={540} y1={460} x2={540} y2={540} p={clamp01((f - l(5) - 12) / 14)} color={MINT} width={6} />
          <Slot x={200} y={560} value="a" o={op(f, l(5) + 16, 10)} />
          <Slot x={540} y={560} value="c" o={op(f, l(5) + 22, 10)} />
          <T x={540} y={782} size={26} fill={MINT} mono anchor="middle">length 2</T>
          <Check x={540} y={856} color={MINT} o={op(f, l(5) + 26, 12)} s={1.4} />
        </g>
      </g>
    </>
  );
};
