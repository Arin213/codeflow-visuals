/* ==================================================================
 * Video #7 — "How an HTTP Request Travels" — lesson data.
 * The kit-style edit surface: palette, sentence anchors, the scene
 * table, chapter names, and the nine-stage journey rail.
 * ================================================================== */
import { SENT } from "./timing";

/* ---------- palette (Deep Current, same brand) ---------- */
export const BG = "#0C141D";
export const PANEL = "#0F1A24";
export const ICE = "#DCE7F0";
export const MUTED = "#7C8B99";
export const MINT = "#5EEAD4";
export const GOLD = "#F5C97B";
export const CORAL = "#F97066";
export const SKY = "#7DD3FC";
export const COPPER = "#C98A4B";
export const UI = '"Segoe UI", "Inter", sans-serif';
export const MONO = '"Consolas", "Cascadia Mono", monospace';
export const clamp0 = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/* ---------- sentence anchors (index into SENT) ---------- */
export const A = {
  hook: 0, journey: 1, scale: 2, follow: 3,
  url: 4, threeParts: 5, proto: 6, domain: 7,
  protoSay: 8, domainSay: 9, pathSay: 10,
  knows: 11, noAddr: 11, ipOnly: 12,
  dnsAsk: 13, phonebook: 13, nameNum: 14, ipValue: 16,
  caches: 17, firstVisit: 18, ttl: 19,
  hasAddr: 20, buildConn: 20, tcp: 21, ordered: 22, handshake: 23,
  syn: 24, wantConn: 25, synack: 26, heard: 27, ack: 28, connected: 29, oneRtt: 30,
  reliable: 31, resend: 32,
  tls: 33, encrypt: 34, password: 35, tlsRtt: 36, modern: 36,
  ready: 37, request: 38, plainText: 39, reqLine: 40, reqHeaders: 41,
  methods: 42, post: 43, put: 44, patch: 44, del: 45, saying: 46, travels: 47,
  server: 48, express: 49, handler: 50, notMemory: 51, database: 52,
  query: 53, sql: 54, everyRow: 55, dbWork: 56, rows: 57, json: 58,
  notice: 59, neverDirect: 60, onlyBackend: 60, security: 61, auth: 62, ifBrowsers: 63,
  response: 64, statusLine: 65, ok200: 66, created: 67, bad: 68, unauth: 69,
  forbidden: 70, notFound: 71, serverErr: 72, headers: 73, ctype: 74, body: 75,
  backBrowser: 76, dom: 77, renderTree: 78, layout: 79, paint: 80, compositor: 81, jsUpdate: 82,
  whyTime: 83, unit: 84, oneOut: 85, fifty: 86, dns30: 87, tcp100: 88,
  tls100: 89, req100: 90, srv50: 91, total380: 92,
  illustrative: 93, lessonReal: 94, whereTime: 95,
  breakdown1: 96, breakdown2: 97, breakdown3: 98,
  caseA: 102, dbSlow: 103, fiveSec: 104, causes: 105, fixes: 106, fastNet: 107,
  caseB: 108, far: 109, nepal: 110, ocean: 111, latency: 112,
  cdn: 113, copyNear: 114, km: 115,
  putTogether: 116, nineStages: 117, nine: 118, onePage: 119,
  everyStage: 120, whyHere: 121, whatBreaks: 122,
  q1: 122, q1q: 123, q1a: 124,
  q2: 125, q2q: 126, q2a: 127,
  q3: 128, q3q: 129, q3a: 130, q3b: 131,
  journey2: 132, oneUrl: 132, nextTime: 133,
} as const;

export const F = (i: number) => SENT[i].s;
export const END = SENT[SENT.length - 1].e;

/* ---------- the nine-stage rail ---------- */
export type StageName =
  | "BROWSER" | "DNS" | "TCP" | "TLS" | "REQUEST"
  | "SERVER" | "DATABASE" | "RESPONSE" | "RENDER";

export const RAIL: StageName[] = [
  "BROWSER", "DNS", "TCP", "TLS", "REQUEST",
  "SERVER", "DATABASE", "RESPONSE", "RENDER",
];

/* ---------- scene table ---------- */
export type SceneName =
  | "hook" | "url" | "dns" | "tcp" | "tls" | "request" | "server" | "db"
  | "security" | "response" | "render" | "rtt" | "breakdown"
  | "caseA" | "caseB" | "recap" | "quiz" | "outro";

export type Scene = {
  id: SceneName;
  from: number;          // first frame (inclusive)
  to: number;            // last frame (exclusive)
  chapter: string;       // small kicker
  title: string;         // big stage title
  rail: number;          // index into RAIL, -1 = intro/outro
};

const sc = (
  id: SceneName,
  a: number,
  b: number,
  chapter: string,
  title: string,
  rail: number,
): Scene => ({ id, from: F(a), to: F(b), chapter, title, rail });

export const SCENES: Scene[] = [
  sc("hook", A.hook, A.url, "00 · THE JOURNEY", "One URL, nine stages", 0),
  sc("url", A.url, A.noAddr, "01 · THE URL", "Protocol, domain, path", 0),
  sc("dns", A.noAddr, A.buildConn, "02 · DNS", "Name in, address out", 1),
  sc("tcp", A.buildConn, A.tls, "03 · TCP", "The three-way handshake", 2),
  sc("tls", A.tls, A.ready, "04 · TLS", "Encrypt, then trust", 3),
  sc("request", A.ready, A.server, "05 · HTTP REQUEST", "Just text, sent on purpose", 4),
  sc("server", A.server, A.query, "06 · SERVER", "Route, handler, logic", 5),
  sc("db", A.query, A.notice, "07 · DATABASE", "Rows out, JSON back", 6),
  sc("security", A.notice, A.response, "08 · THE HOP", "Why only the backend", 5),
  sc("response", A.response, A.backBrowser, "09 · HTTP RESPONSE", "Status, headers, body", 7),
  sc("render", A.backBrowser, A.whyTime, "10 · RENDER", "Bytes into pixels", 8),
  sc("rtt", A.whyTime, A.whereTime, "11 · ROUND TRIPS", "Where the milliseconds go", 8),
  sc("breakdown", A.whereTime, A.caseA, "12 · THE BUDGET", "Page load, split up", 8),
  sc("caseA", A.caseA, A.caseB, "13 · CASE A", "The slow database", 6),
  sc("caseB", A.caseB, A.putTogether, "14 · CASE B", "The distant user", 4),
  sc("recap", A.putTogether, A.q1, "15 · RECAP", "Nine stages, one page", 8),
  sc("quiz", A.q1, A.journey2, "16 · CHECK YOURSELF", "Three questions", 8),
  sc("outro", A.journey2, SENT.length - 1, "17 · THE POINT", "Know what's behind it", 8),
];

export const sceneAt = (frame: number): Scene => {
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (frame >= SCENES[i].from) return SCENES[i];
  }
  return SCENES[0];
};

/* the pre-mixed voice + bed, written by scripts/mix_v7.py */
export const MIX = "video7-mix.wav";
export const TITLE = "How an HTTP Request Travels";
