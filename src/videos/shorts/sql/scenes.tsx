/* ==================================================================
 * SHORT — SQL vs NoSQL (Peter-pattern test #2).
 * Everything changed vs the dark shorts: cream paper background,
 * white cards, dark ink text, mellow 120 BPM bed, AvaNeural voice.
 * Frame-0 hook, numbered sections, verdict ending.
 * ================================================================== */
import React from "react";
import type { Line } from "./timing";
import { Card, clamp01, Label, Note, op, Row, T, makePanelOp } from "../../video-7-shorts/parts";

type P = { f: number; L: Line[] };

const panelOp = makePanelOp(10, 8);

const INK = "#20303E";
const MUT = "#5F6B76";
const SQLC = "#0B6E5D";
const NOSQLC = "#9A6B0F";
const RED = "#B3402A";
const CARD_FILL = "rgba(255,255,255,0.92)";
const CARD_STROKE = "rgba(32,48,62,0.18)";

const LightCard: React.FC<{ y: number; h: number; lines: string[]; head?: string; headColor?: string; o?: number }> = ({
  y, h, lines, head, headColor = INK, o = 1,
}) => (
  <g opacity={o}>
    <Card x={70} y={y} w={940} h={h} r={28} fill={CARD_FILL} stroke={CARD_STROKE} />
    {head ? <T x={112} y={y + 66} size={30} fill={headColor} mono weight={700}>{head}</T> : null}
    {lines.map((ln, i) => (
      <T key={i} x={112} y={y + (head ? 128 : 76) + i * 58} size={38} fill={INK} mono>{ln}</T>
    ))}
  </g>
);

export const SqlScenes: React.FC<P> = ({ f, L }) => {
  const l = (i: number) => L[i].s;
  const last = L[L.length - 1].e;

  return (
    <>
      <rect x={0} y={0} width={1080} height={1920} fill="#F4EFE3" />

      {/* ---- hook ---- */}
      <g opacity={clamp01(1 - (f - l(2)) / 10)}>
        <Label y={262} color={MUT} size={26}>SQL VS NOSQL</Label>
        <Row y={520} h={255} code="table: users" result="fixed" color={SQLC} codeFill={INK} fill={CARD_FILL} stroke={CARD_STROKE} note="SQL — same shape for every row" noteCodeDy={-24} noteDy={56} />
        <Row y={805} h={255} code="order_4821 { ... }" result="flexible" color={NOSQLC} codeFill={INK} fill={CARD_FILL} stroke={CARD_STROKE} note="NoSQL — each record can differ" noteCodeDy={-24} noteDy={56} />
        <Note y={1150} text="same app, two databases" color={INK} o={op(f, l(1), 10)} />
      </g>

      {/* ---- 01 storage ---- */}
      <g opacity={panelOp(f, l(2), l(6))}>
        <Label y={262} color={MUT} size={26}>01 · HOW DATA IS STORED</Label>
        <LightCard y={316} h={250} head="SQL — ONE TABLE SHAPE" headColor={SQLC}
          lines={["id    name    email", "1     Ana     a@x.io", "2     Ben     b@x.io"]} o={op(f, l(3) + 6, 10)} />
        <LightCard y={600} h={250} head="NOSQL — DOCUMENTS" headColor={NOSQLC}
          lines={['{ "name": "Ana", "city": "Dhaka" }', '{ "name": "Ben", "vip": true }']} o={op(f, l(5) + 6, 10)} />
        <Note y={920} text="spreadsheet vs folder of files" color={MUT} o={op(f, l(5) + 24, 10)} size={28} />
      </g>

      {/* ---- 02 questions ---- */}
      <g opacity={panelOp(f, l(6), l(9))}>
        <Label y={262} color={MUT} size={26}>02 · ASKING A QUESTION</Label>
        <Row y={360} h={240} code="JOIN orders + customers" result="1 query" color={SQLC} codeFill={INK} fill={CARD_FILL} stroke={CARD_STROKE} note="SQL — answers across tables" noteCodeDy={-24} noteDy={56} o={op(f, l(7) + 6, 10)} />
        <Row y={640} h={240} code="find(order_4821)" result="1 fetch" color={NOSQLC} codeFill={INK} fill={CARD_FILL} stroke={CARD_STROKE} note="NoSQL — everything arrives together" noteCodeDy={-24} noteDy={56} o={op(f, l(8) + 6, 10)} />
      </g>

      {/* ---- 03 change ---- */}
      <g opacity={panelOp(f, l(9), l(12))}>
        <Label y={262} color={MUT} size={26}>03 · WHEN DATA CHANGES</Label>
        <Row y={360} h={240} code="ADD COLUMN city" result="migration" color={RED} codeFill={INK} fill={CARD_FILL} stroke={CARD_STROKE} note="SQL — planned first, careful" noteCodeDy={-24} noteDy={56} o={op(f, l(10) + 6, 10)} />
        <Row y={640} h={240} code="+ city field" result="new docs" color={NOSQLC} codeFill={INK} fill={CARD_FILL} stroke={CARD_STROKE} note="NoSQL — old documents stay as they are" noteCodeDy={-24} noteDy={56} o={op(f, l(11) + 6, 10)} />
      </g>

      {/* ---- 04 wins ---- */}
      <g opacity={panelOp(f, l(12), l(15))}>
        <Label y={262} color={MUT} size={26}>04 · WHERE EACH ONE WINS</Label>
        <LightCard y={316} h={240} head="SQL" headColor={SQLC}
          lines={["money · reports", "connected data"]} o={op(f, l(13) + 6, 10)} />
        <LightCard y={590} h={240} head="NOSQL" headColor={NOSQLC}
          lines={["catalogs · chat", "fast-changing data"]} o={op(f, l(14) + 6, 10)} />
      </g>

      {/* ---- verdict ---- */}
      <g opacity={panelOp(f, l(15) - 4, last + 10)}>
        <Label y={262} color={INK} size={26}>THE VERDICT</Label>
        <LightCard y={316} h={230} head="PICK SQL" headColor={SQLC}
          lines={["when connections matter most"]} o={op(f, l(16) + 4, 10)} />
        <LightCard y={580} h={230} head="PICK NOSQL" headColor={NOSQLC}
          lines={["when the shape keeps changing"]} o={op(f, l(17) + 4, 10)} />
        <Note y={886} text="strict vs flexible" color={MUT} o={op(f, l(18) + 4, 10)} />
        <Note y={962} text="different rules for change" color={INK} o={op(f, l(19) + 4, 10)} size={34} />
      </g>
    </>
  );
};
