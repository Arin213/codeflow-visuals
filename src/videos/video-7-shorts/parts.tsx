/* ==================================================================
 * V7 shorts — vertical canvas (1080×1920).
 * Same Deep Current palette as the long-form, rebuilt for a phone:
 *   y  140  HUD      (brand left, topic chip right)
 *   y  210  title    (big, lands first, then steps up to a header)
 *   y  600  canvas   (the diagram — always on screen)
 *   y 1460  captions (burned, chunky, 3–4 words at a time)
 *   y 1720  footer   (nine-stage rail, trimmed to the short's own stages)
 * ================================================================== */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { GOLD, ICE, MINT, MONO, MUTED, UI } from "../video-7-http/lesson";

export const W = 1080;
export const H = 1920;

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const op = (f: number, at: number, dur = 12) => clamp01((f - at) / Math.max(1, dur));

/** Fade a panel in at `from`, out at `to`. inDur/fadeDur preserve the per-short
 *  variants that used to be copied into every scenes.tsx (12/10, 10/10, 10/8). */
export const panelOp = (f: number, from: number, to?: number, inDur = 12, fadeDur = 10) => {
  const a = op(f, from, inDur);
  if (to === undefined) return a;
  return a * (1 - clamp01((f - to) / fadeDur));
};

/** Bind a short's fade durations once: const panelOp = makePanelOp(10, 8); */
export const makePanelOp =
  (inDur: number, fadeDur: number) =>
  (f: number, from: number, to?: number) =>
    panelOp(f, from, to, inDur, fadeDur);
export const ease = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

/* ---------------- frame ---------------- */
export const Frame: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <radialGradient id="glow" cx="50%" cy="38%" r="62%">
        <stop offset="0%" stopColor="#12303C" stopOpacity={0.95} />
        <stop offset="60%" stopColor="#0C141D" stopOpacity={1} />
        <stop offset="100%" stopColor="#080E15" stopOpacity={1} />
      </radialGradient>
      <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse">
        <circle cx="1.4" cy="1.4" r="1.4" fill="rgba(220,231,240,0.11)" />
      </pattern>
      <marker id="head" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L12,6 L0,12 z" fill="currentColor" />
      </marker>
    </defs>
    <rect width={W} height={H} fill="url(#glow)" />
    <rect width={W} height={H} fill="url(#dots)" opacity={0.55} />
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
  spacing?: number;
  opacity?: number;
}> = ({ x, y, children, size = 26, fill = ICE, weight = 500, mono, anchor = "start", spacing, opacity = 1 }) => (
  <text
    x={x}
    y={y}
    fill={fill}
    opacity={opacity}
    fontFamily={mono ? MONO : UI}
    fontSize={size}
    fontWeight={weight}
    letterSpacing={spacing}
    textAnchor={anchor}
    style={{ dominantBaseline: "middle" }}
  >
    {children}
  </text>
);

/* wrapped paragraph inside the canvas — no foreignObject, keeps text crisp */
export const Wrap: React.FC<{
  x: number;
  y: number;
  w: number;
  children: string;
  size?: number;
  lh?: number;
  fill?: string;
  weight?: number | string;
  anchor?: "start" | "middle";
  opacity?: number;
  max?: number;
}> = ({ x, y, w, children, size = 30, lh = 1.3, fill = ICE, weight = 500, anchor = "start", opacity = 1, max = 4 }) => {
  const words = children.split(" ");
  const per = Math.max(8, Math.floor(w / (size * 0.52)));
  const lines: string[] = [];
  let cur = "";
  for (const word of words) {
    const next = cur ? `${cur} ${word}` : word;
    if (next.length > per && cur) {
      lines.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return (
    <g opacity={opacity}>
      {lines.slice(0, max).map((l, i) => (
        <T key={i} x={x} y={y + i * size * lh} size={size} fill={fill} weight={weight} anchor={anchor}>
          {l}
        </T>
      ))}
    </g>
  );
};

/* ---------------- shapes ---------------- */
export const Card: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  stroke?: string;
  o?: number;
  sw?: number;
}> = ({ x, y, w, h, r = 22, fill = "rgba(255,255,255,0.04)", stroke = "rgba(220,231,240,0.14)", o = 1, sw = 1.6 }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} opacity={o} />
);

export const Pill: React.FC<{
  x: number;
  y: number;
  label: string;
  color?: string;
  o?: number;
  mono?: boolean;
  size?: number;
}> = ({ x, y, label, color = MINT, o = 1, mono = true, size = 22 }) => {
  const w = label.length * size * (mono ? 0.62 : 0.56) + 40;
  return (
    <g opacity={o}>
      <rect x={x} y={y - size * 0.9} width={w} height={size * 1.8} rx={size} fill={`${color}1F`} stroke={`${color}66`} strokeWidth={1.4} />
      <T x={x + w / 2} y={y} size={size} fill={color} mono={mono} weight={700} anchor="middle" spacing={1.2}>
        {label}
      </T>
    </g>
  );
};

/* arrow that draws itself, with an arrowhead */
export const Arrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  p?: number;
  color?: string;
  width?: number;
  o?: number;
  dashed?: boolean;
}> = ({ x1, y1, x2, y2, p = 1, color = MINT, width = 4, o = 1, dashed }) => {
  const t = clamp01(p);
  // quadratic bow so the sign of travel is obvious
  const mx = (x1 + x2) / 2 + (y2 - y1) * 0.12;
  const my = (y1 + y2) / 2 - (x2 - x1) * 0.12;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.08;
  // arrowhead drawn by hand: marker fill would inherit the defs context (black)
  const dx = x2 - mx;
  const dy = y2 - my;
  const dl = Math.hypot(dx, dy) || 1;
  const ux = dx / dl;
  const uy = dy / dl;
  const hw = width * 2.9;
  const hl = width * 3.6;
  const head = `${x2},${y2} ${x2 - ux * hl - uy * hw},${y2 - uy * hl + ux * hw} ${x2 - ux * hl + uy * hw},${y2 - uy * hl - ux * hw}`;
  return (
    <g opacity={o}>
      <path
        d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "10 12" : len}
        strokeDashoffset={dashed ? 0 : len * (1 - t)}
      />
      {!dashed && t > 0.92 ? <polygon points={head} fill={color} /> : null}
    </g>
  );
};

/* a travelling packet along a straight wire */
export const Packet: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  p: number;
  color?: string;
  r?: number;
  o?: number;
}> = ({ x1, y1, x2, y2, p, color = GOLD, r = 9, o = 1 }) => {
  const t = clamp01(p);
  if (t <= 0 || t >= 1) return null;
  return <circle cx={x1 + (x2 - x1) * t} cy={y1 + (y2 - y1) * t} r={r} fill={color} opacity={o * 0.95} />;
};

export const Check: React.FC<{ x: number; y: number; color?: string; o?: number; s?: number }> = ({ x, y, color = MINT, o = 1, s = 1 }) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={13} fill="none" stroke={color} strokeWidth={2.4} />
    <path d="M-6,0 L-1.5,5 L6,-5.5" fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* ---------------- chrome ---------------- */
export const Hud: React.FC<{ n: string; topic: string; f: number; color?: string }> = ({ n, topic, f, color = MINT }) => (
  <g opacity={op(f, 0, 14)}>
    <circle cx={64} cy={132} r={9} fill={color} />
    <T x={88} y={132} size={22} fill={MUTED} mono spacing={3} weight={600}>
      CODEFLOW VISUALS
    </T>
    <T x={1016} y={132} size={22} fill={MUTED} mono anchor="end" spacing={2}>
      {n}
    </T>
    <line x1={64} y1={172} x2={1016} y2={172} stroke="rgba(220,231,240,0.12)" strokeWidth={1.4} />
    <g opacity={op(f, 46, 16)}>
      <T x={64} y={206} size={19} fill={`${color}`} mono spacing={4} weight={700}>
        {topic}
      </T>
    </g>
  </g>
);

/* big title that lands first, then lifts out of the way */
export const TitleBlock: React.FC<{
  f: number;
  eyebrow: string;
  title: string;
  color?: string;
  hold?: number;
}> = ({ f, eyebrow, title, color = MINT, hold = 34 }) => {
  const inn = op(f, 2, 16);
  const out = interpolate(f, [hold, hold + 16], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const words = title.split("\n");
  return (
    <g opacity={inn * out} transform={`translate(0 ${(1 - inn) * 26 - (1 - out) * 30})`}>
      {/* opaque panel so the canvas below never collides with the title */}
      <rect x={0} y={0} width={1080} height={1160} fill="#0A1219" />
      <rect x={0} y={1140} width={1080} height={20} fill={`url(#glow)`} />
      <T x={64} y={470} size={22} fill={color} mono spacing={5} weight={700}>
        {eyebrow}
      </T>
      {words.map((line, i) => (
        <T key={i} x={62} y={560 + i * 100} size={86} fill={ICE} weight={800} spacing={-1.5}>
          {line}
        </T>
      ))}
      <rect x={62} y={560 + words.length * 100 - 46} width={120} height={6} rx={3} fill={color} />
    </g>
  );
};

/* burned captions: 3–4 words at a time, sized to fit */
export const Captions: React.FC<{ f: number; lines: { text: string; s: number; e: number }[] }> = ({ f, lines }) => {
  const idx = lines.findIndex((l) => f >= l.s && f < l.e);
  if (idx < 0) return null;
  const line = lines[idx];
  // chunk on punctuation first, then cap each chunk at 4 words
  const segs = line.text.split(/(?<=[.?!])\s+/);
  const groups: string[][] = [];
  for (const seg of segs) {
    const w = seg.replace(/[.?!]+$/, "").split(" ");
    for (let i = 0; i < w.length; i += 4) groups.push(w.slice(i, i + 4));
  }
  const totalChars = line.text.length;
  const span = line.e - line.s;
  // proportional sub-timing by character count
  let acc = 0;
  let active = groups[0];
  for (const g of groups) {
    const share = (g.join(" ").length / totalChars) * span;
    if (f < line.s + acc + share) {
      active = g;
      break;
    }
    acc += share;
    active = g;
  }
  const text = active.join(" ");
  const size = text.length > 22 ? 44 : text.length > 16 ? 52 : 58;
  const pop = op(f, line.s, 6);
  const tail = clamp01((line.e - f) / 5);
  return (
    <g opacity={Math.min(pop, tail)} transform={`translate(0 ${(1 - pop) * 10})`}>
      <rect x={60} y={1176} width={960} height={190} rx={26} fill="rgba(8,14,21,0.72)" stroke="rgba(220,231,240,0.10)" />
      <T x={540} y={1271} size={size} fill={ICE} weight={700} anchor="middle">
        {text}
      </T>
    </g>
  );
};

/* the nine-stage rail, trimmed to what this short covers */
export const Rail: React.FC<{ f: number; stages: string[]; active: number; color?: string }> = ({ f, stages, active, color = MINT }) => {
  const a = op(f, 56, 18);
  const n = stages.length;
  const x0 = 96;
  const x1 = 984;
  const step = (x1 - x0) / Math.max(1, n - 1);
  return (
    <g opacity={a * 0.95}>
      <line x1={x0} y1={1556} x2={x1} y2={1556} stroke="rgba(220,231,240,0.16)" strokeWidth={1.6} />
      {stages.map((s, i) => {
        const on = i <= active;
        const here = i === active;
        return (
          <g key={s}>
            <circle cx={x0 + i * step} cy={1556} r={here ? 8 : 5} fill={here ? color : on ? `${color}AA` : "rgba(220,231,240,0.25)"} />
            <T
              x={x0 + i * step}
              y={1594}
              size={n > 6 ? 13 : 16}
              fill={here ? color : MUTED}
              mono
              anchor="middle"
              weight={here ? 700 : 500}
              opacity={on ? 1 : 0.5}
            >
              {s}
            </T>
          </g>
        );
      })}
    </g>
  );
};

/* outro: brand + where the full film is */
export const Outro: React.FC<{ f: number; at: number; title: string; color?: string }> = ({ f, at, title, color = MINT }) => {
  const a = op(f, at, 16);
  return (
    <g opacity={a} transform={`translate(0 ${(1 - a) * 24})`}>
      <Card x={60} y={620} w={960} h={560} r={30} fill="rgba(94,234,212,0.05)" stroke={`${color}55`} />
      <T x={540} y={740} size={24} fill={color} mono anchor="middle" spacing={6} weight={700}>
        THE FULL JOURNEY
      </T>
      <Wrap x={540} y={830} w={820} size={54} weight={800} anchor="middle" lh={1.24} max={3}>
        {title}
      </Wrap>
      <Pill x={330} y={1090} label="FULL FILM ON YOUTUBE" color={color} size={26} />
    </g>
  );
};

/* ---------------- shared short shell (Phase 1) ----------------
 * One shell for every per-short Film. Behaviour matches the nine
 * copies it replaces, including their variants:
 *  - eyebrow/title present  -> TitleBlock (hold 24), else none
 *  - liftAt/liftDur         -> canvas step-up (default 52/20, tofixed2 40/18)
 *  - outroAt (line index)   -> Outro at that line's start (hoist, sort)
 *  - outroFrame             -> Outro at that frame (remove passes last.e + 14)
 */
export type ShortLine = { text: string; s: number; e: number };

export const activeStage = (f: number, L: ShortLine[], marks: number[]) => {
  let k = 0;
  marks.forEach((m, i) => {
    if (f >= L[m].s) k = i;
  });
  return k;
};

export const ShortShell: React.FC<{
  f: number;
  L: ShortLine[];
  mix: string;
  n: string;
  topic: string;
  eyebrow?: string;
  title?: string;
  color?: string;
  stages: string[];
  marks: number[];
  outroFrame?: number;
  outroAt?: number;
  liftAt?: number;
  liftDur?: number;
  children: React.ReactNode;
}> = ({
  f, L, mix, n, topic, eyebrow, title, color = MINT,
  stages, marks, outroFrame, outroAt, liftAt = 52, liftDur = 20, children,
}) => (
  <AbsoluteFill style={{ background: "#080E15" }}>
    <Audio src={staticFile(mix)} />
    <Frame>
      <g transform={`translate(0 ${-26 * op(f, liftAt, liftDur)})`}>{children}</g>
      {eyebrow && title ? <TitleBlock f={f} eyebrow={eyebrow} title={title} color={color} hold={24} /> : null}
      <Hud n={n} topic={topic} f={f} color={color} />
      <Captions f={f} lines={L} />
      <Rail f={f} stages={stages} active={activeStage(f, L, marks)} color={color} />
      <Outro
        f={f}
        at={outroAt !== undefined ? L[outroAt].s : outroFrame ?? L[L.length - 1].e}
        title="JavaScript Visualized"
        color={color}
      />
    </Frame>
  </AbsoluteFill>
);

/* ---------------- scene primitives (Phase 3) ----------------
 * One implementation of the Label / Row / Note trio that every per-short
 * scenes.tsx used to copy locally, with each copy's geometry as optional
 * props. The per-file copies differed in card x/w, radius, stroke, code /
 * result x + y offsets and sizes, and in a few cases code fill, a note line,
 * or a fixed (non h/2) baseline — all of those are props here with the
 * commonest values as defaults:
 *   Label  x 540, size 22, middle, spacing 4, weight 700
 *   Row    card x70 w940 r24, h130, baselines at y+h/2+dy:
 *          code 112/+14 size38, result 968/+14
 * Files whose old copy used exactly those defaults import Label/Row/Note
 * directly. Files with a variant keep a 2-3 line preset wrapper naming the
 * old geometry once, e.g. `<RowShared cardX={90} codeSize={34} {...p} />`.
 * `size` sets both code and result size (the old copies' behaviour);
 * `codeSize`/`resultSize` override individually. `status` in old copies is
 * just a smaller right-aligned result — pass it as result + resultSize.
 */
export const Label: React.FC<{
  x?: number;
  y: number;
  children: React.ReactNode;
  color?: string;
  o?: number;
  size?: number;
  anchor?: "start" | "middle" | "end";
  spacing?: number;
  weight?: number;
}> = ({
  x = 540, y, children, color = MUTED, o = 1, size = 22, anchor = "middle", spacing = 4, weight = 700,
}) => (
  <T x={x} y={y} size={size} fill={color} mono anchor={anchor} spacing={spacing} weight={weight} opacity={o}>
    {children}
  </T>
);

export const Row: React.FC<{
  y: number;
  code: string;
  result?: string;
  note?: string;
  color?: string;
  o?: number;
  h?: number;
  size?: number;
  codeSize?: number;
  resultSize?: number;
  r?: number;
  cardX?: number;
  cardW?: number;
  fill?: string;
  stroke?: string;
  strokeFromColor?: boolean;
  codeX?: number;
  codeDy?: number;
  noteCodeDy?: number;
  codeFill?: string;
  resultX?: number;
  resultDy?: number;
  noteX?: number;
  noteDy?: number;
  noteSize?: number;
}> = ({
  y, code, result, note, color = ICE, o = 1, h = 130, size, codeSize, resultSize,
  r = 24, cardX = 70, cardW = 940, fill = "rgba(13,32,44,0.9)", stroke = "rgba(220,231,240,0.16)",
  strokeFromColor = false, codeX = 112, codeDy = 14, noteCodeDy, codeFill,
  resultX = 968, resultDy = 14, noteX = 132, noteDy = 34, noteSize = 20,
}) => {
  const cs = codeSize ?? size ?? 38;
  const rs = resultSize ?? size ?? cs;
  return (
    <g opacity={o}>
      <Card x={cardX} y={y} w={cardW} h={h} r={r} fill={fill} stroke={strokeFromColor ? `${color}44` : stroke} />
      <T x={codeX} y={y + h / 2 + (note ? (noteCodeDy ?? codeDy) : codeDy)} size={cs} fill={codeFill ?? color} mono>{code}</T>
      {result ? (
        <T x={resultX} y={y + h / 2 + resultDy} size={rs} fill={color} mono anchor="end" weight={700}>{result}</T>
      ) : null}
      {note ? (
        <T x={noteX} y={y + h / 2 + noteDy} size={noteSize} fill={MUTED} mono>{note}</T>
      ) : null}
    </g>
  );
};

export const Note: React.FC<{ y: number; text: string; color?: string; o?: number; size?: number }> = ({
  y, text, color = MUTED, o = 1, size = 30,
}) => (
  <T x={540} y={y} size={size} fill={color} anchor="middle" opacity={o}>{text}</T>
);
