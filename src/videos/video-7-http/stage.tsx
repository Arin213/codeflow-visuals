/* ==================================================================
 * Video #7 — SVG stage primitives.
 * Everything on the stage is vector: precise wires, arrows that draw
 * themselves, packets that travel along them. 1840×700 logical units.
 * ================================================================== */
import React from "react";
import { ICE, MINT, MONO, MUTED, UI } from "./lesson";

export const W = 1840;
export const H = 700;

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const op = (f: number, at: number, dur = 14): number =>
  clamp01((f - at) / Math.max(1, dur));
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeInOut = (t: number) => {
  const c = clamp01(t);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
};

export const SvgStage: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <svg
    width={W}
    height={H}
    viewBox={`0 0 ${W} ${H}`}
    style={{ position: "absolute", left: 0, top: 0 }}
  >
    {children}
  </svg>
);

/* ---------------- text ---------------- */
export const T: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  fill?: string;
  weight?: number | string;
  mono?: boolean;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  spacing?: number;
  upper?: boolean;
}> = ({ x, y, children, size = 22, fill = ICE, weight = 400, mono, anchor = "start", opacity = 1, spacing, upper }) => (
  <text
    x={x}
    y={y}
    fill={fill}
    fontFamily={mono ? MONO : UI}
    fontSize={size}
    fontWeight={weight}
    textAnchor={anchor}
    opacity={opacity}
    letterSpacing={spacing}
    style={{ whiteSpace: "pre" }}
  >
    {upper ? String(children).toUpperCase() : children}
  </text>
);

/* ---------------- panels ---------------- */
export const Card: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  stroke?: string;
  opacity?: number;
  glow?: string;
  width?: number;
  dash?: string;
}> = ({ x, y, w, h, r = 18, fill = "rgba(255,255,255,0.035)", stroke = "rgba(220,231,240,0.16)", opacity = 1, glow, width = 1.5, dash }) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={r}
    fill={fill}
    stroke={stroke}
    strokeWidth={width}
    strokeDasharray={dash}
    opacity={opacity}
    style={glow ? { filter: `drop-shadow(0 0 22px ${glow})` } : undefined}
  />
);

/* ---------------- a node with a label block ---------------- */
export const Node: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  sub?: string;
  color?: string;
  active?: boolean;
  o?: number;
  icon?: React.ReactNode;
  titleSize?: number;
  mono?: boolean;
}> = ({ x, y, w = 260, h = 120, title, sub, color = ICE, active = false, o = 1, icon, titleSize = 26, mono }) => (
  <g opacity={o}>
    <Card
      x={x}
      y={y}
      w={w}
      h={h}
      fill={active ? "rgba(94,234,212,0.07)" : "rgba(255,255,255,0.035)"}
      stroke={active ? color : "rgba(220,231,240,0.16)"}
      glow={active ? "rgba(94,234,212,0.25)" : undefined}
      width={active ? 2.2 : 1.5}
    />
    {icon}
    <T
      x={x + w / 2}
      y={y + h / 2 + (sub ? -8 : 2)}
      size={titleSize}
      weight={600}
      fill={active ? color : ICE}
      anchor="middle"
      mono={mono}
    >
      {title}
    </T>
    {sub ? (
      <T x={x + w / 2} y={y + h / 2 + 26} size={16} fill={MUTED} anchor="middle" mono>
        {sub}
      </T>
    ) : null}
  </g>
);

/* ---------------- wires & arrows ---------------- */
export const Wire: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  p?: number;
  dash?: string;
  o?: number;
}> = ({ x1, y1, x2, y2, color = "rgba(220,231,240,0.22)", width = 2, p = 1, dash, o = 1 }) => (
  <line
    x1={x1}
    y1={y1}
    x2={x1 + (x2 - x1) * clamp01(p)}
    y2={y1 + (y2 - y1) * clamp01(p)}
    stroke={color}
    strokeWidth={width}
    strokeDasharray={dash}
    strokeLinecap="round"
    opacity={o}
  />
);

export const Arrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  p?: number;
  dash?: string;
  o?: number;
  head?: boolean;
}> = ({ x1, y1, x2, y2, color = MINT, width = 3, p = 1, dash, o = 1, head = true }) => {
  const t = clamp01(p);
  const ex = x1 + (x2 - x1) * t;
  const ey = y1 + (y2 - y1) * t;
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g opacity={o}>
      <line
        x1={x1}
        y1={y1}
        x2={ex}
        y2={ey}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dash}
        strokeLinecap="round"
      />
      {head && t > 0.03 ? (
        <polygon points="-2,-7 11,0 -2,7" fill={color} transform={`translate(${ex} ${ey}) rotate(${ang})`} />
      ) : null}
    </g>
  );
};

/* a glowing dot travelling from A to B (t = 0..1) */
export const Packet: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color?: string;
  r?: number;
  o?: number;
  label?: string;
}> = ({ x1, y1, x2, y2, t, color = MINT, r = 7, o = 1, label }) => {
  const k = clamp01(t);
  const x = x1 + (x2 - x1) * k;
  const y = y1 + (y2 - y1) * k;
  return (
    <g opacity={o * clamp01(1.2 - Math.abs(0.5 - k))}>
      <circle cx={x} cy={y} r={r * 3.2} fill={color} opacity={0.12} />
      <circle cx={x} cy={y} r={r * 1.8} fill={color} opacity={0.22} />
      <circle cx={x} cy={y} r={r} fill={color} />
      {label ? (
        <T x={x} y={y - 22} size={15} fill={color} mono anchor="middle">
          {label}
        </T>
      ) : null}
    </g>
  );
};

/* ---------------- small parts ---------------- */
export const Badge: React.FC<{
  x: number;
  y: number;
  text: string;
  sub?: string;
  color?: string;
  o?: number;
  mono?: boolean;
  pad?: number;
  size?: number;
}> = ({ x, y, text, sub, color = MINT, o = 1, mono, pad = 18, size = 20 }) => {
  const w = Math.max(58, text.length * size * (mono ? 0.62 : 0.56) + pad * 2);
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={sub ? 62 : 44} rx={10} fill={`${color}18`} stroke={`${color}66`} strokeWidth={1.4} />
      <T x={x + w / 2} y={y + (sub ? 26 : 29)} size={size} fill={color} anchor="middle" mono={mono} weight={600}>
        {text}
      </T>
      {sub ? (
        <T x={x + w / 2} y={y + 49} size={14} fill={MUTED} anchor="middle">
          {sub}
        </T>
      ) : null}
    </g>
  );
};

export const Check: React.FC<{ x: number; y: number; color?: string; o?: number; s?: number }> = ({ x, y, color = MINT, o = 1, s = 1 }) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={11} fill={`${color}22`} stroke={color} strokeWidth={1.5} />
    <polyline points="-5,0 -1,4 6,-4" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const Cross: React.FC<{ x: number; y: number; color?: string; o?: number; s?: number }> = ({ x, y, color = "#F97066", o = 1, s = 1 }) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={11} fill={`${color}22`} stroke={color} strokeWidth={1.5} />
    <line x1={-4.5} y1={-4.5} x2={4.5} y2={4.5} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    <line x1={4.5} y1={-4.5} x2={-4.5} y2={4.5} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
  </g>
);

/* dashed motion along a wire — the "data is moving" texture */
export const Flow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  frame: number;
  color?: string;
  o?: number;
}> = ({ x1, y1, x2, y2, frame, color = "rgba(94,234,212,0.55)", o = 1 }) => (
  <line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={color}
    strokeWidth={3}
    strokeDasharray="4 22"
    strokeLinecap="round"
    strokeDashoffset={-frame * 2.2}
    opacity={o}
  />
);
