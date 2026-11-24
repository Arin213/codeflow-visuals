/* ==================================================================
 * Video #7 — scenes. One function per beat-cluster; every scene is a
 * pure function of the global frame, so the film is deterministic.
 * ================================================================== */
import React from "react";
import { A, BG, COPPER, CORAL, F, GOLD, ICE, MINT, MUTED, SKY, UI } from "./lesson";
import {
  Arrow, Badge, Card, Check, clamp01, Cross, Flow, Node, op, Packet,
  SvgStage, T, Wire,
} from "./stage";

type P = { f: number };
const at = (f: number, i: number, dur = 16) => op(f, F(i), dur);
const loop = (f: number, span: number) => (f % span) / span;

/* ================= 0 · HOOK ================= */
export const Hook: React.FC<P> = ({ f }) => {
  const typed = Math.min(1, clamp01((f - F(A.hook)) / 70));
  const url = "https://www.example.com/products";
  const shown = url.slice(0, Math.round(url.length * typed));
  const p1 = at(f, A.journey, 24);
  const p2 = at(f, A.scale, 20);
  const p3 = at(f, A.follow, 20);
  return (
    <SvgStage>
      {/* browser window */}
      <g opacity={1 - 0.45 * p1}>
        <Card x={170} y={130} w={720} h={400} r={20} fill="rgba(255,255,255,0.04)" />
        <circle cx={200} cy={162} r={6} fill="#F97066" />
        <circle cx={220} cy={162} r={6} fill="#F5C97B" />
        <circle cx={240} cy={162} r={6} fill="#5EEAD4" />
        <Card x={196} y={186} w={668} h={62} r={10} fill="rgba(0,0,0,0.35)" stroke="rgba(220,231,240,0.22)" />
        <T x={216} y={226} size={26} mono fill={MINT}>{shown}</T>
        <rect x={216 + shown.length * 15.6} y={202} width={3} height={30} fill={MINT} opacity={typed < 1 || (f >> 4) % 2 ? 1 : 0} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={0.22}>
            <Card x={210} y={286 + i * 54} w={520 - i * 60} h={26} r={6} fill="rgba(220,231,240,0.10)" stroke="none" />
          </g>
        ))}
        <Card x={800} y={286} w={64} h={230} r={10} fill="rgba(94,234,212,0.06)" stroke="rgba(94,234,212,0.25)" />
      </g>

      {/* server + database, waiting */}
      <Node x={1180} y={150} w={300} h={130} title="SERVER" sub="example.com" color={GOLD} o={0.35 + 0.65 * p1} active={p1 > 0.6} />
      <g opacity={0.35 + 0.65 * p1}>
        <ellipse cx={1330} cy={430} rx={110} ry={26} fill="rgba(201,138,75,0.10)" stroke={COPPER} strokeWidth={1.6} />
        <path d="M1220 430 v120 a110 26 0 0 0 220 0 v-120" fill="rgba(201,138,75,0.07)" stroke={COPPER} strokeWidth={1.6} />
        <ellipse cx={1330} cy={550} rx={110} ry={26} fill="rgba(201,138,75,0.10)" stroke={COPPER} strokeWidth={1.6} />
        <T x={1330} y={500} size={24} weight={600} fill={COPPER} anchor="middle">DATABASE</T>
      </g>

      {/* the journey wire */}
      <g opacity={p1}>
        <Wire x1={490} y1={360} x2={1180} y2={215} color="rgba(220,231,240,0.22)" p={p1} />
        <Wire x1={1330} y1={280} x2={1330} y2={455} color="rgba(220,231,240,0.22)" p={p1} />
        <Flow x1={490} y1={360} x2={1180} y2={215} frame={f} o={p1} />
        {p3 > 0 ? (
          <Packet x1={490} y1={360} x2={1180} y2={215} t={loop(f, 54)} />
        ) : null}
      </g>

      {/* scale stats */}
      <g opacity={p2}>
        {[
          { k: "4", l: "protocols", x: 420, c: SKY },
          { k: "9", l: "stages", x: 760, c: MINT },
          { k: "~400", l: "milliseconds", x: 1100, c: GOLD },
        ].map((s, i) => {
          const q = clamp01((f - F(A.scale) - i * 14) / 14);
          return (
            <g key={s.l} opacity={q} transform={`translate(0 ${(1 - q) * 18})`}>
              <T x={s.x} y={620} size={54} weight={700} fill={s.c} anchor="middle">{s.k}</T>
              <T x={s.x} y={656} size={20} fill={MUTED} anchor="middle" spacing={1.2} upper>{s.l}</T>
            </g>
          );
        })}
      </g>
    </SvgStage>
  );
};

/* ================= 1 · URL ================= */
export const Url: React.FC<P> = ({ f }) => {
  const bar = at(f, A.url, 18);
  const parts = at(f, A.threeParts, 18);
  const kProto = at(f, A.proto, 16);
  const kDomain = at(f, A.domain, 16);
  const sayP = at(f, A.protoSay, 16);
  const sayD = at(f, A.domainSay, 16);
  const sayH = at(f, A.pathSay, 16);
  const knows = at(f, A.knows, 16);
  const noAddr = at(f, A.noAddr, 16);
  const cards = [
    { x: 150, c: MINT, kicker: "PROTOCOL", val: "https", say: "how to speak", o: kProto, s: sayP, b1: 200, b2: 338 },
    { x: 655, c: SKY, kicker: "DOMAIN", val: "www.example.com", say: "who to ask", o: kDomain, s: sayD, b1: 421, b2: 834 },
    { x: 1160, c: GOLD, kicker: "PATH", val: "/products", say: "what you want", o: Math.max(kDomain, sayH), s: sayH, b1: 834, b2: 1082 },
  ];
  return (
    <SvgStage>
      <g opacity={bar} transform={`translate(0 ${(1 - bar) * -14})`}>
        <Card x={110} y={48} w={1620} h={104} r={16} fill="rgba(0,0,0,0.34)" stroke="rgba(220,231,240,0.20)" />
        <T x={150} y={114} size={44} mono fill={MINT} weight={600}>https</T>
        <T x={283} y={114} size={44} mono fill={MUTED}>://</T>
        <T x={352} y={114} size={44} mono fill={SKY} weight={600}>www.example.com</T>
        <T x={736} y={114} size={44} mono fill={GOLD} weight={600}>/products</T>
        <Badge x={1560} y={78} text="443" sub="HTTPS port" color={MINT} o={bar * 0.9} mono size={18} />
      </g>

      {/* the three brackets */}
      <g opacity={parts}>
        {cards.map((c) => (
          <g key={c.kicker} opacity={c.o}>
            <line x1={c.b1} y1={166} x2={c.b1 + 8} y2={182} stroke={c.c} strokeWidth={2} />
            <line x1={c.b1 + 8} y1={182} x2={c.b2 - 8} y2={182} stroke={c.c} strokeWidth={2} />
            <line x1={c.b2 - 8} y1={182} x2={c.b2} y2={166} stroke={c.c} strokeWidth={2} />
            <Wire x1={(c.b1 + c.b2) / 2} y1={182} x2={c.x + 200} y2={248} color={`${c.c}66`} p={c.o} />
          </g>
        ))}
      </g>

      {cards.map((c) => (
        <g key={c.kicker} opacity={c.o} transform={`translate(0 ${(1 - c.o) * 16})`}>
          <Card x={c.x} y={248} w={400} h={186} r={16} fill={`${c.c}0d`} stroke={`${c.c}55`} />
          <T x={c.x + 28} y={286} size={15} fill={c.c} spacing={2} weight={600}>{c.kicker}</T>
          <T x={c.x + 28} y={334} size={30} mono fill={ICE} weight={600}>{c.val}</T>
          <g opacity={c.s}>
            <T x={c.x + 28} y={392} size={22} fill={MUTED}>{c.say}</T>
          </g>
        </g>
      ))}

      {/* browser knows the site + resource, not the address */}
      <g opacity={knows}>
        <Card x={150} y={490} w={560} h={150} r={16} fill="rgba(125,211,252,0.06)" stroke="rgba(125,211,252,0.35)" />
        <T x={180} y={528} size={15} fill={SKY} spacing={2} weight={600}>BROWSER KNOWS</T>
        <Check x={190} y={566} o={knows} />
        <T x={212} y={572} size={21} fill={ICE}>the site</T>
        <Check x={190} y={606} o={knows} />
        <T x={212} y={612} size={21} fill={ICE}>the resource</T>
      </g>
      <g opacity={noAddr}>
        <Card x={980} y={490} w={750} h={150} r={16} fill="rgba(249,112,102,0.06)" stroke="rgba(249,112,102,0.35)" />
        <Cross x={1016} y={550} o={noAddr} />
        <T x={1044} y={546} size={15} fill={CORAL} spacing={2} weight={600}>BUT NOT</T>
        <T x={1044} y={582} size={26} fill={ICE} weight={600}>where that server lives</T>
        <T x={1044} y={616} size={18} fill={MUTED}>names are for humans — routing needs numbers</T>
      </g>
      <g opacity={noAddr * 0.9}>
        <T x={1712} y={128} size={64} weight={700} fill="rgba(249,112,102,0.45)" anchor="end">?</T>
      </g>
    </SvgStage>
  );
};

/* ================= 2 · DNS ================= */
export const Dns: React.FC<P> = ({ f }) => {
  const ipOnly = at(f, A.ipOnly, 18);
  const ask = at(f, A.dnsAsk, 18);
  const book = at(f, A.phonebook, 18);
  const nameNum = at(f, A.nameNum, 18);
  const ipv = at(f, A.ipValue, 18);
  const caches = at(f, A.caches, 20);
  const first = at(f, A.firstVisit, 18);
  const ttl = at(f, A.ttl, 18);
  const has = at(f, A.hasAddr, 18);
  const sent = ask * (1 - has);
  return (
    <SvgStage>
      <Node x={110} y={210} w={280} h={140} title="BROWSER" color={SKY} active={ask > 0.4 && !has} o={0.55 + 0.45 * ask} />
      <Node x={700} y={190} w={330} h={170} title="DNS" sub={book > 0 ? "the internet's phone book" : "resolver"} color={SKY} active={ask > 0.5 && !has} o={0.45 + 0.55 * Math.max(ask, book)} titleSize={34} />
      <Node x={1450} y={210} w={280} h={140} title="SERVER" sub={has > 0 ? "93.184.216.34" : undefined} color={GOLD} active={has > 0.4} o={0.35 + 0.65 * Math.max(ask, has)} />

      {/* question → answer */}
      <g opacity={ask}>
        <Arrow x1={390} y1={280} x2={700} y2={280} color={SKY} p={ask} width={2.6} />
        <T x={545} y={262} size={17} fill={SKY} anchor="middle" mono opacity={ask}>where is example.com ?</T>
        {sent > 0 ? <Packet x1={390} y1={280} x2={700} y2={280} t={loop(f, 40)} color={SKY} r={6} /> : null}
      </g>

      <g opacity={ipOnly}>
        <Badge x={110} y={120} text="IP ADDRESS, NOT NAMES" color={SKY} size={16} mono />
      </g>

      {/* name → number */}
      <g opacity={nameNum}>
        <Card x={560} y={400} w={700} h={128} r={16} fill="rgba(125,211,252,0.06)" stroke="rgba(125,211,252,0.35)" />
        <T x={600} y={456} size={26} mono fill={ICE}>example.com</T>
        <Arrow x1={830} y1={446} x2={940} y2={446} color={SKY} p={nameNum} width={2.4} />
        <T x={968} y={456} size={26} mono fill={SKY} weight={600}>93.184.216.34</T>
        <T x={600} y={502} size={16} fill={MUTED}>name in — address out</T>
      </g>
      <g opacity={ipv}>
        <T x={988} y={540} size={15} fill={MUTED}>illustrative — the number changes over time</T>
      </g>

      {/* caches */}
      <g opacity={caches}>
        {["BROWSER CACHE", "OS CACHE", "RESOLVER CACHE"].map((c, i) => {
          const q = clamp01((f - F(A.caches) - i * 16) / 16);
          return (
            <g key={c} opacity={q} transform={`translate(${(1 - q) * -16} 0)`}>
              <Card x={110} y={400 + i * 80} w={370} h={62} r={12} fill="rgba(255,255,255,0.04)" stroke="rgba(220,231,240,0.18)" />
              <T x={140} y={438 + i * 80} size={17} fill={ICE} mono>{c}</T>
              <Check x={438} y={431 + i * 80} o={q} />
            </g>
          );
        })}
      </g>

      {/* first visit vs later */}
      <g opacity={first}>
        <T x={560} y={600} size={22} fill={MUTED}>first visit</T>
        <T x={700} y={600} size={22} fill={CORAL} mono>→ lookup</T>
        <T x={560} y={648} size={22} fill={MUTED}>later visits</T>
        <T x={700} y={648} size={22} fill={MINT} mono>→ cached</T>
      </g>

      {/* TTL clock */}
      <g opacity={ttl}>
        <Card x={1330} y={420} w={400} h={150} r={16} fill="rgba(245,201,123,0.06)" stroke="rgba(245,201,123,0.35)" />
        <circle cx={1392} cy={494} r={38} fill="none" stroke="rgba(245,201,123,0.25)" strokeWidth={4} />
        <circle
          cx={1392} cy={494} r={38} fill="none" stroke={GOLD} strokeWidth={4}
          strokeDasharray={`${2 * Math.PI * 38}`}
          strokeDashoffset={`${2 * Math.PI * 38 * (1 - clamp01((f - F(A.ttl)) / 110))}`}
          transform="rotate(-90 1392 494)" strokeLinecap="round"
        />
        <T x={1392} y={502} size={22} fill={GOLD} anchor="middle" mono weight={700}>TTL</T>
        <T x={1456} y={482} size={22} fill={ICE} weight={600}>cached answers expire</T>
        <T x={1456} y={514} size={17} fill={MUTED}>time to live, set by the record</T>
      </g>

      {/* the address lands */}
      <g opacity={has}>
        <Arrow x1={1030} y1={280} x2={1450} y2={280} color={MINT} p={has} width={2.8} />
        <Packet x1={1030} y1={280} x2={1450} y2={280} t={loop(f, 44)} color={MINT} r={6} />
        <T x={1240} y={262} size={17} fill={MINT} anchor="middle" mono opacity={has}>to 93.184.216.34</T>
      </g>
    </SvgStage>
  );
};

/* ================= 3 · TCP ================= */
export const Tcp: React.FC<P> = ({ f }) => {
  const tcp = at(f, A.tcp, 18);
  const ord = at(f, A.ordered, 18);
  const hs = at(f, A.handshake, 18);
  const syn = at(f, A.syn, 14);
  const want = at(f, A.wantConn, 12);
  const synack = at(f, A.synack, 14);
  const heard = at(f, A.heard, 12);
  const ack = at(f, A.ack, 14);
  const conn = at(f, A.connected, 14);
  const rtt = at(f, A.oneRtt, 16);
  const rel = at(f, A.reliable, 16);
  const resend = at(f, A.resend, 16);
  return (
    <SvgStage>
      <Node x={90} y={230} w={280} h={150} title="CLIENT" sub="browser" color={MINT} active={syn > 0.3} o={0.5 + 0.5 * tcp} />
      <Node x={1470} y={230} w={280} h={150} title="SERVER" sub="example.com" color={GOLD} active={synack > 0.3} o={0.5 + 0.5 * tcp} />

      <g opacity={tcp}>
        <T x={920} y={200} size={15} fill={MINT} spacing={2.4} anchor="middle" weight={600}>TCP · TRANSMISSION CONTROL PROTOCOL</T>
      </g>
      <g opacity={ord}>
        <T x={920} y={232} size={24} fill={ICE} anchor="middle">bytes arrive in order, with no gaps</T>
      </g>

      {/* handshake label */}
      <g opacity={hs}>
        <Badge x={700} y={96} text="THREE-WAY HANDSHAKE" color={MINT} size={18} />
      </g>

      {/* SYN */}
      <g opacity={syn}>
        <Arrow x1={370} y1={282} x2={1470} y2={282} color={MINT} p={syn} width={3} />
        <T x={420} y={264} size={19} mono fill={MINT} weight={700} opacity={syn}>SYN</T>
        <g opacity={want}>
          <T x={560} y={266} size={17} fill={MUTED} opacity={want}>“I want to connect”</T>
        </g>
      </g>

      {/* SYN-ACK */}
      <g opacity={synack}>
        <Arrow x1={1470} y1={352} x2={370} y2={352} color={SKY} p={synack} width={3} />
        <T x={1400} y={334} size={19} mono fill={SKY} weight={700} anchor="end" opacity={synack}>SYN-ACK</T>
        <g opacity={heard}>
          <T x={1210} y={336} size={17} fill={MUTED} anchor="end" opacity={heard}>“I heard you, here is mine”</T>
        </g>
      </g>

      {/* ACK */}
      <g opacity={ack}>
        <Arrow x1={370} y1={422} x2={1470} y2={422} color={MINT} p={ack} width={3} />
        <T x={420} y={404} size={19} mono fill={MINT} weight={700} opacity={ack}>ACK</T>
        <g opacity={conn}>
          <Badge x={820} y={444} text="CONNECTED" color={MINT} size={18} />
        </g>
      </g>

      {/* one round trip */}
      <g opacity={rtt}>
        <path d="M370 500 v14 h1100 v-14" fill="none" stroke="rgba(220,231,240,0.35)" strokeWidth={1.8} />
        <T x={920} y={544} size={18} fill={ICE} anchor="middle">one full round trip before any data moves</T>
      </g>

      {/* reliability */}
      <g opacity={rel}>
        <T x={120} y={610} size={16} fill={MUTED} spacing={2} weight={600}>THE PAYOFF</T>
        {[
          { t: "in order", x: 120 },
          { t: "no gaps", x: 330 },
          { t: "lost packets resent", x: 520, w: 260 },
        ].map((b, i) => (
          <Badge key={b.t} x={b.x} y={626} text={b.t} color={MINT} size={17} o={clamp01((f - F(A.reliable) - i * 12) / 14)} />
        ))}
      </g>
      <g opacity={resend}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Card x={980 + i * 96} y={612} w={78} h={56} r={8} fill="rgba(94,234,212,0.08)" stroke={`rgba(94,234,212,${i === 2 ? 0.5 : 0.22})`} />
            <T x={1019 + i * 96} y={648} size={19} mono fill={i === 2 ? MINT : MUTED} anchor="middle">{i + 1}</T>
          </g>
        ))}
        <Arrow x1={1230} y1={640} x2={1420} y2={640} color={MINT} p={resend} width={2} dash="6 6" />
        <T x={1440} y={648} size={16} fill={MINT} mono>resent</T>
      </g>
    </SvgStage>
  );
};

/* ================= 4 · TLS ================= */
export const Tls: React.FC<P> = ({ f }) => {
  const tls = at(f, A.tls, 18);
  const enc = at(f, A.encrypt, 18);
  const pass = at(f, A.password, 18);
  const rtt = at(f, A.tlsRtt, 16);
  const modern = at(f, A.modern, 16);
  return (
    <SvgStage>
      <Node x={90} y={230} w={280} h={150} title="CLIENT" sub="browser" color={MINT} active o={0.55 + 0.45 * tls} />
      <Node x={1470} y={230} w={280} h={150} title="SERVER" sub="example.com" color={GOLD} active={enc > 0.3} o={0.55 + 0.45 * tls} />

      {/* encrypted pipe */}
      <g opacity={tls}>
        <line x1={370} y1={305} x2={1470} y2={305} stroke="rgba(94,234,212,0.45)" strokeWidth={16} strokeLinecap="round" opacity={0.18} />
        <Arrow x1={370} y1={305} x2={1470} y2={305} color={MINT} p={tls} width={3} />
        <Flow x1={370} y1={305} x2={1470} y2={305} frame={f} o={tls} />
        <g opacity={enc}>
          <circle cx={920} cy={305} r={40} fill={BG} stroke={MINT} strokeWidth={2} />
          <rect x={906} y={300} width={28} height={22} rx={4} fill="none" stroke={MINT} strokeWidth={2.4} />
          <path d="M912 300 v-8 a8 8 0 0 1 16 0 v8" fill="none" stroke={MINT} strokeWidth={2.4} />
        </g>
        <T x={920} y={232} size={15} fill={MINT} spacing={2.4} anchor="middle" weight={600}>TLS · TRANSPORT LAYER SECURITY</T>
      </g>

      {/* certificate */}
      <g opacity={enc}>
        <Card x={700} y={392} w={440} h={104} r={14} fill="rgba(245,201,123,0.06)" stroke="rgba(245,201,123,0.32)" />
        <T x={728} y={426} size={15} fill={GOLD} spacing={1.8} weight={600}>CERTIFICATE</T>
        <T x={728} y={460} size={20} mono fill={ICE}>example.com</T>
        <Check x={1096} y={444} o={enc} />
        <T x={1084} y={482} size={14} fill={MUTED} anchor="end">identity proven</T>
      </g>

      {/* password → ciphertext */}
      <g opacity={pass}>
        <Card x={330} y={530} w={1180} h={110} r={16} fill="rgba(255,255,255,0.035)" stroke="rgba(220,231,240,0.18)" />
        <T x={366} y={566} size={15} fill={CORAL} spacing={1.8} weight={600}>ON THE WIRE, WITHOUT TLS</T>
        <T x={366} y={606} size={26} mono fill={CORAL}>password = 123456</T>
        <Arrow x1={700} y1={585} x2={820} y2={585} color={MINT} p={pass} width={2.6} />
        <T x={856} y={566} size={15} fill={MINT} spacing={1.8} weight={600}>WHAT THE NETWORK ACTUALLY SEES</T>
        <T x={856} y={606} size={26} mono fill={MINT}>a91f03c7e5b8d246…</T>
      </g>

      {/* another round trip */}
      <g opacity={rtt}>
        <T x={1230} y={392} size={17} fill={SKY} anchor="end" mono>+1–2 round trips</T>
      </g>
      <g opacity={modern}>
        <T x={920} y={684} size={17} fill={MUTED} anchor="middle">HTTP/3 folds TLS into the first exchange — same idea, fewer trips</T>
      </g>
    </SvgStage>
  );
};

/* ================= 5 · REQUEST ================= */
export const Request: React.FC<P> = ({ f }) => {
  const req = at(f, A.request, 16);
  const plain = at(f, A.plainText, 16);
  const line = at(f, A.reqLine, 18);
  const head = at(f, A.reqHeaders, 18);
  const say = at(f, A.saying, 18);
  const go = at(f, A.travels, 20);
  const methods = [
    { m: "GET", v: "read", i: A.methods, c: MINT },
    { m: "POST", v: "create", i: A.post, c: SKY },
    { m: "PUT", v: "replace", i: A.put, c: SKY },
    { m: "PATCH", v: "edit part", i: A.patch, c: GOLD },
    { m: "DELETE", v: "remove", i: A.del, c: CORAL },
  ];
  return (
    <SvgStage>
      <Node x={80} y={300} w={250} h={130} title="BROWSER" color={MINT} active={go > 0.3} o={0.5 + 0.5 * req} />
      <Node x={1510} y={300} w={250} h={130} title="SERVER" sub="93.184.216.34" color={GOLD} active={go > 0.6} o={0.5 + 0.5 * req} />

      {/* the request, as text */}
      <g opacity={req}>
        <Card x={470} y={110} w={900} h={270} r={18} fill="rgba(0,0,0,0.34)" stroke="rgba(220,231,240,0.20)" />
        <T x={504} y={152} size={15} fill={MUTED} spacing={2} weight={600}>HTTP REQUEST</T>
        <g opacity={line}>
          <T x={504} y={214} size={30} mono fill={MINT} weight={700}>GET</T>
          <T x={594} y={214} size={30} mono fill={ICE}>/products</T>
          <T x={790} y={214} size={30} mono fill={MUTED}>HTTP/1.1</T>
        </g>
        <g opacity={head}>
          <T x={504} y={268} size={26} mono fill={SKY}>Host:</T>
          <T x={588} y={268} size={26} mono fill={ICE}>www.example.com</T>
          <T x={504} y={318} size={26} mono fill={SKY}>Accept:</T>
          <T x={620} y={318} size={26} mono fill={ICE}>application/json</T>
        </g>
        <g opacity={plain}>
          <T x={1300} y={152} size={14} fill={GOLD} anchor="end" mono>just text</T>
        </g>
      </g>

      {/* methods */}
      <g opacity={Math.max(...methods.map((m) => at(f, m.i, 12)))}>
        {methods.map((m, i) => {
          const q = clamp01((f - F(m.i)) / 12);
          const on = f >= F(m.i) - 4;
          return (
            <g key={m.m} opacity={on ? 0.35 + 0.65 * q : 0.18}>
              <Card x={300 + i * 250} y={470} w={220} h={92} r={12} fill={on ? `${m.c}12` : "rgba(255,255,255,0.02)"} stroke={on ? `${m.c}66` : "rgba(220,231,240,0.12)"} />
              <T x={410 + i * 250} y={506} size={24} mono weight={700} fill={on ? m.c : MUTED} anchor="middle">{m.m}</T>
              <T x={410 + i * 250} y={538} size={15} fill={on ? ICE : MUTED} anchor="middle">{m.v}</T>
            </g>
          );
        })}
      </g>

      {/* plain english */}
      <g opacity={say}>
        <Card x={470} y={604} w={900} h={70} r={12} fill="rgba(94,234,212,0.05)" stroke="rgba(94,234,212,0.28)" />
        <T x={920} y={648} size={22} fill={ICE} anchor="middle">“send me the product list from this host, as JSON”</T>
      </g>

      {/* travels */}
      <g opacity={go}>
        <Arrow x1={330} y1={400} x2={1510} y2={400} color={MINT} p={go} width={2.6} />
        <Packet x1={330} y1={400} x2={1510} y2={400} t={loop(f, 46)} color={MINT} label="GET /products" />
      </g>
    </SvgStage>
  );
};

/* ================= 6 · SERVER ================= */
export const ServerScene: React.FC<P> = ({ f }) => {
  const srv = at(f, A.server, 18);
  const route = at(f, A.express, 18);
  const handler = at(f, A.handler, 18);
  const noMem = at(f, A.notMemory, 18);
  const db = at(f, A.database, 16);
  const spin = (f - F(A.handler)) % 40;
  return (
    <SvgStage>
      {/* request arrives */}
      <g opacity={srv}>
        <Arrow x1={280} y1={300} x2={600} y2={300} color={MINT} p={srv} width={2.6} />
        <Packet x1={280} y1={300} x2={600} y2={300} t={loop(f, 40)} color={MINT} />
      </g>

      <Card x={560} y={70} w={1000} h={540} r={22} fill="rgba(255,255,255,0.028)" stroke="rgba(245,201,123,0.28)" width={1.8} />
      <T x={600} y={112} size={15} fill={GOLD} spacing={2.4} weight={600}>BACKEND SERVER · EXPRESS</T>

      {/* route */}
      <g opacity={srv}>
        <Card x={600} y={144} w={920} h={88} r={12} fill="rgba(0,0,0,0.3)" stroke="rgba(220,231,240,0.16)" />
        <T x={628} y={196} size={26} mono fill={MUTED}>app.get(</T>
        <T x={748} y={196} size={26} mono fill={route > 0.3 ? GOLD : ICE} weight={route > 0.3 ? 700 : 400}>“/products”</T>
        <T x={922} y={196} size={26} mono fill={ICE}>, handler )</T>
        <g opacity={route}>
          <line x1={748} y1={212} x2={900} y2={212} stroke={GOLD} strokeWidth={2} />
          <T x={1178} y={170} size={14} fill={GOLD} anchor="end" mono>matched</T>
        </g>
      </g>

      {/* handler */}
      <g opacity={handler}>
        <Card x={600} y={268} w={420} h={140} r={14} fill="rgba(94,234,212,0.06)" stroke="rgba(94,234,212,0.34)" />
        <T x={628} y={304} size={15} fill={MINT} spacing={1.8} weight={600}>HANDLER</T>
        <T x={628} y={346} size={22} mono fill={ICE}>getProducts()</T>
        <g transform="translate(940 338)">
          <circle r={16} fill="none" stroke="rgba(94,234,212,0.3)" strokeWidth={3} />
          <path
            d="M0 -16 a16 16 0 0 1 16 16" fill="none" stroke={MINT} strokeWidth={3} strokeLinecap="round"
            transform={`rotate(${spin * 9})`}
          />
        </g>
        <T x={628} y={382} size={14} fill={MUTED}>runs once per request</T>
      </g>

      {/* memory is empty */}
      <g opacity={noMem}>
        <Card x={1070} y={268} w={450} h={140} r={14} fill="rgba(255,255,255,0.03)" stroke="rgba(220,231,240,0.16)" dash="8 8" />
        <T x={1098} y={304} size={15} fill={MUTED} spacing={1.8} weight={600}>SERVER MEMORY</T>
        <Cross x={1112} y={350} o={noMem} />
        <T x={1136} y={356} size={22} fill={MUTED} mono>no product rows here</T>
        <T x={1098} y={388} size={14} fill={MUTED}>the data lives somewhere else</T>
      </g>

      {/* to the database */}
      <g opacity={db}>
        <Arrow x1={1060} y1={520} x2={1060} y2={630} color={COPPER} p={db} width={2.6} />
        <T x={1084} y={588} size={17} fill={COPPER} mono>query →</T>
        <Card x={930} y={630} w={300} h={56} r={12} fill="rgba(201,138,75,0.10)" stroke="rgba(201,138,75,0.45)" />
        <T x={1080} y={666} size={20} fill={COPPER} anchor="middle" mono weight={600}>DATABASE</T>
      </g>
    </SvgStage>
  );
};

/* ================= 7 · DATABASE ================= */
export const Db: React.FC<P> = ({ f }) => {
  const q = at(f, A.query, 18);
  const sql = at(f, A.sql, 18);
  const rowsQ = at(f, A.rows, 18);
  const json = at(f, A.json, 18);
  const scan = easeScan(f, F(A.dbWork), 150);
  return (
    <SvgStage>
      {/* cylinder */}
      <g opacity={0.6 + 0.4 * q}>
        <ellipse cx={330} cy={150} rx={180} ry={40} fill="rgba(201,138,75,0.12)" stroke={COPPER} strokeWidth={2} />
        <path d="M150 150 v170 a180 40 0 0 0 360 0 v-170" fill="rgba(201,138,75,0.06)" stroke={COPPER} strokeWidth={2} />
        <ellipse cx={330} cy={320} rx={180} ry={40} fill="rgba(201,138,75,0.10)" stroke={COPPER} strokeWidth={2} />
        <T x={330} y={250} size={30} weight={700} fill={COPPER} anchor="middle">DATABASE</T>
        <T x={330} y={284} size={16} fill={MUTED} anchor="middle" mono>products</T>
      </g>

      <Node x={1460} y={140} w={300} h={130} title="SERVER" color={GOLD} o={0.6 + 0.4 * q} active />

      {/* the query */}
      <g opacity={q}>
        <Arrow x1={1460} y1={205} x2={520} y2={205} color={COPPER} p={q} width={2.6} />
        <g opacity={sql}>
          <Card x={560} y={150} w={700} h={58} r={10} fill="rgba(201,138,75,0.10)" stroke="rgba(201,138,75,0.4)" />
          <T x={584} y={187} size={22} mono fill={COPPER} weight={600}>SELECT * FROM products;</T>
        </g>
        <Packet x1={1460} y1={205} x2={520} y2={205} t={loop(f, 50)} color={COPPER} r={6} />
      </g>

      {/* table */}
      <g opacity={sql}>
        <Card x={520} y={300} w={820} h={250} r={14} fill="rgba(0,0,0,0.3)" stroke="rgba(220,231,240,0.18)" />
        {["id", "product", "price"].map((h, i) => (
          <T key={h} x={[556, 720, 1120][i]} y={340} size={15} fill={MUTED} spacing={1.6} weight={600} upper>{h}</T>
        ))}
        <line x1={540} y1={356} x2={1320} y2={356} stroke="rgba(220,231,240,0.14)" strokeWidth={1.4} />
        {[
          ["1", "Laptop", "80000"],
          ["2", "Mouse", "1500"],
          ["3", "Keyboard", "2500"],
        ].map((r, i) => {
          const lit = clamp01(scan * 3 - i * 0.9);
          return (
            <g key={r[0]} opacity={rowsQ > 0 ? 0.45 + 0.55 * clamp01(rowsQ * 3 - i) : 1}>
              <rect x={540} y={366 + i * 58} width={780} height={52} rx={8} fill={`rgba(201,138,75,${0.14 * lit})`} />
              <T x={556} y={404 + i * 58} size={22} mono fill={MUTED}>{r[0]}</T>
              <T x={720} y={404 + i * 58} size={22} mono fill={ICE} weight={600}>{r[1]}</T>
              <T x={1120} y={404 + i * 58} size={22} mono fill={GOLD}>{r[2]}</T>
            </g>
          );
        })}
      </g>

      {/* rows fly back, JSON lands */}
      <g opacity={rowsQ}>
        {[0, 1, 2].map((i) => {
          const t = clamp01((((f - F(A.rows)) % 60) / 60 + i * 0.26));
          return <Packet key={i} x1={700 + i * 140} y1={576} x2={1460} y2={600} t={t} color={COPPER} r={5} o={rowsQ * 0.9} />;
        })}
        <T x={900} y={660} size={16} fill={COPPER} anchor="middle" mono opacity={rowsQ}>rows travel back as plain data</T>
      </g>

      <g opacity={json}>
        <Card x={1180} y={340} w={580} h={230} r={14} fill="rgba(94,234,212,0.05)" stroke="rgba(94,234,212,0.3)" />
        <T x={1206} y={374} size={14} fill={MINT} spacing={1.8} weight={600}>NOW JSON</T>
        <T x={1206} y={414} size={18} mono fill={ICE}>[</T>
        <T x={1224} y={446} size={18} mono fill={ICE}>{`{ "id": 1,`}</T>
        <T x={1224} y={474} size={18} mono fill={ICE}>{`  "name": "Laptop",`}</T>
        <T x={1224} y={502} size={18} mono fill={GOLD}>{`  "price": 80000 },`}</T>
        <T x={1224} y={530} size={18} mono fill={MUTED}>{`  …`}</T>
        <T x={1206} y={556} size={18} mono fill={ICE}>]</T>
      </g>
    </SvgStage>
  );
};

const easeScan = (f: number, start: number, dur: number) => clamp01((f - start) / dur);

/* ================= 8 · SECURITY HOP ================= */
export const Security: React.FC<P> = ({ f }) => {
  const notice = at(f, A.notice, 16);
  const never = at(f, A.neverDirect, 18);
  const only = at(f, A.onlyBackend, 18);
  const sec = at(f, A.security, 18);
  const auth = at(f, A.auth, 18);
  const warn = at(f, A.ifBrowsers, 20);
  return (
    <SvgStage>
      <Node x={100} y={230} w={270} h={130} title="BROWSER" color={SKY} o={0.5 + 0.5 * notice} />
      <Node x={790} y={230} w={270} h={130} title="SERVER" color={GOLD} active={only > 0.4} o={0.5 + 0.5 * notice} />
      <Node x={1470} y={230} w={270} h={130} title="DATABASE" color={COPPER} active={only > 0.6} o={0.5 + 0.5 * notice} />

      {/* the forbidden direct line */}
      <g opacity={never}>
        <path d="M370 300 Q920 40 1470 300" fill="none" stroke={CORAL} strokeWidth={2.4} strokeDasharray="10 10" opacity={0.85} />
        <Cross x={920} y={136} o={never} s={1.5} />
        <T x={920} y={104} size={22} fill={CORAL} anchor="middle" weight={600} opacity={never}>never directly</T>
      </g>

      {/* the one legal path */}
      <g opacity={only}>
        <Arrow x1={370} y1={300} x2={790} y2={300} color={MINT} p={only} width={3} />
        <Flow x1={370} y1={300} x2={790} y2={300} frame={f} o={only} />
        <Arrow x1={1060} y1={300} x2={1470} y2={300} color={MINT} p={only} width={3} />
        <Flow x1={1060} y1={300} x2={1470} y2={300} frame={f} o={only} />
        <Packet x1={370} y1={300} x2={790} y2={300} t={loop(f, 36)} color={MINT} o={only} />
        <Packet x1={1060} y1={300} x2={1470} y2={300} t={loop(f, 36)} color={MINT} o={only} />
      </g>

      <g opacity={sec}>
        <T x={920} y={410} size={15} fill={MINT} spacing={2.4} anchor="middle" weight={600}>THE TRUST BOUNDARY</T>
      </g>
      <g opacity={auth}>
        {["AUTHENTICATION", "PERMISSIONS", "VALIDATION", "BUSINESS RULES"].map((b, i) => {
          const x = 300 + i * 330;
          const q = clamp01((f - F(A.auth) - i * 12) / 14);
          return (
            <g key={b} opacity={q} transform={`translate(0 ${(1 - q) * 14})`}>
              <Card x={x} y={436} w={300} h={62} r={12} fill="rgba(245,201,123,0.06)" stroke="rgba(245,201,123,0.32)" />
              <T x={x + 150} y={474} size={15} fill={GOLD} anchor="middle" spacing={1.4} weight={600}>{b}</T>
            </g>
          );
        })}
      </g>

      <g opacity={warn}>
        <Card x={330} y={534} w={1180} h={120} r={16} fill="rgba(249,112,102,0.06)" stroke="rgba(249,112,102,0.35)" />
        <Cross x={372} y={594} o={warn} />
        <T x={400} y={586} size={20} fill={ICE} weight={600}>if browsers could query databases,</T>
        <T x={400} y={620} size={22} fill={CORAL} weight={600}>any user could read any table.</T>
        <T x={1460} y={600} size={15} fill={MUTED} anchor="end">this hop is the whole security model</T>
      </g>
    </SvgStage>
  );
};

/* ================= 9 · RESPONSE ================= */
export const Response: React.FC<P> = ({ f }) => {
  const resp = at(f, A.response, 16);
  const status = at(f, A.statusLine, 18);
  const head = at(f, A.headers, 18);
  const body = at(f, A.body, 18);
  const codes = [
    { c: "200", t: "OK", i: A.ok200, col: MINT },
    { c: "201", t: "CREATED", i: A.created, col: MINT },
    { c: "400", t: "BAD REQUEST", i: A.bad, col: GOLD },
    { c: "401", t: "UNAUTHORIZED", i: A.unauth, col: GOLD },
    { c: "403", t: "FORBIDDEN", i: A.forbidden, col: GOLD },
    { c: "404", t: "NOT FOUND", i: A.notFound, col: GOLD },
    { c: "500", t: "SERVER ERROR", i: A.serverErr, col: CORAL },
  ];
  return (
    <SvgStage>
      <T x={110} y={100} size={15} fill={MUTED} spacing={2.4} weight={600}>STATUS CODES</T>
      {codes.map((c, i) => {
        const q = clamp01((f - F(c.i)) / 14);
        const on = f >= F(c.i) - 6;
        return (
          <g key={c.c} opacity={on ? 1 : 0.16} transform={`translate(${(1 - q) * -18} 0)`}>
            <Card x={110} y={124 + i * 74} w={620} h={62} r={10} fill={on ? `${c.col}10` : "rgba(255,255,255,0.02)"} stroke={on ? `${c.col}55` : "rgba(220,231,240,0.10)"} />
            <T x={140} y={165 + i * 74} size={26} mono weight={700} fill={on ? c.col : MUTED}>{c.c}</T>
            <T x={236} y={165 + i * 74} size={18} fill={on ? ICE : MUTED} spacing={1.2}>{c.t}</T>
          </g>
        );
      })}

      {/* response card */}
      <g opacity={resp}>
        <Card x={800} y={80} w={950} h={560} r={18} fill="rgba(0,0,0,0.34)" stroke="rgba(220,231,240,0.2)" />
        <T x={834} y={118} size={15} fill={MUTED} spacing={2} weight={600}>HTTP RESPONSE</T>
        <g opacity={status}>
          <T x={834} y={178} size={30} mono fill={MUTED}>HTTP/1.1</T>
          <T x={1020} y={178} size={30} mono fill={MINT} weight={700}>200</T>
          <T x={1084} y={178} size={30} mono fill={ICE}>OK</T>
        </g>
        <line x1={820} y1={204} x2={1730} y2={204} stroke="rgba(220,231,240,0.12)" strokeWidth={1.4} />

        <g opacity={head}>
          <T x={834} y={244} size={15} fill={SKY} spacing={1.8} weight={600}>HEADERS</T>
          <T x={834} y={282} size={22} mono fill={SKY}>Content-Type:</T>
          <T x={1044} y={282} size={22} mono fill={ICE}>application/json</T>
          <T x={834} y={318} size={22} mono fill={SKY}>Cache-Control:</T>
          <T x={1066} y={318} size={22} mono fill={ICE}>max-age=60</T>
        </g>

        <g opacity={body}>
          <T x={834} y={372} size={15} fill={MINT} spacing={1.8} weight={600}>BODY</T>
          <Card x={820} y={392} w={910} h={230} r={12} fill="rgba(94,234,212,0.04)" stroke="rgba(94,234,212,0.22)" />
          <T x={846} y={430} size={19} mono fill={ICE}>{`{ "products": [`}</T>
          <T x={866} y={462} size={19} mono fill={ICE}>{`{ "id": 1, "name": "Laptop", "price": 80000 },`}</T>
          <T x={866} y={494} size={19} mono fill={ICE}>{`{ "id": 2, "name": "Mouse", "price": 1500 },`}</T>
          <T x={866} y={526} size={19} mono fill={MUTED}>{`…`}</T>
          <T x={846} y={558} size={19} mono fill={ICE}>{`] }`}</T>
        </g>
      </g>
    </SvgStage>
  );
};

/* ================= 10 · RENDER ================= */
const Tree: React.FC<{ x: number; y: number; w: number; color: string; o: number; kids: number }> = ({ x, y, w, color, o, kids }) => (
  <g opacity={o}>
    <line x1={x} y1={y} x2={x - w / 2} y2={y + 34} stroke={`${color}88`} strokeWidth={1.6} />
    <line x1={x} y1={y} x2={x + w / 2} y2={y + 34} stroke={`${color}88`} strokeWidth={1.6} />
    <line x1={x} y1={y} x2={x} y2={y + 34} stroke={`${color}88`} strokeWidth={1.6} />
    <circle cx={x} cy={y} r={9} fill={color} />
    {Array.from({ length: Math.min(3, kids) }).map((_, i) => (
      <circle key={i} cx={x + (i - 1) * (w / 2)} cy={y + 34} r={6} fill={`${color}cc`} />
    ))}
  </g>
);

export const Render: React.FC<P> = ({ f }) => {
  const back = at(f, A.backBrowser, 16);
  const dom = at(f, A.dom, 20);
  const cssom = clamp01((f - F(A.dom) - 70) / 30);
  const tree = at(f, A.renderTree, 20);
  const layout = at(f, A.layout, 18);
  const paint = at(f, A.paint, 18);
  const comp = at(f, A.compositor, 18);
  const js = at(f, A.jsUpdate, 20);
  const steps = [
    { k: "HTML", v: "parse", c: SKY, x: 80 },
    { k: "DOM", v: "tree", c: SKY, x: 340 },
    { k: "CSSOM", v: "styles", c: GOLD, x: 600 },
    { k: "RENDER TREE", v: "what is drawn", c: MINT, x: 860 },
  ];
  return (
    <SvgStage>
      <g opacity={back}>
        <T x={920} y={64} size={15} fill={MUTED} spacing={2.4} anchor="middle" weight={600}>BACK IN THE BROWSER · THE HARD PART</T>
      </g>

      {steps.map((s, i) => {
        const o = i === 0 ? dom : i === 1 ? dom : i === 2 ? cssom : tree;
        return (
          <g key={s.k} opacity={o}>
            <Card x={s.x} y={96} w={236} h={150} r={14} fill="rgba(255,255,255,0.035)" stroke={`${s.c}44`} />
            <T x={s.x + 20} y={130} size={22} mono fill={s.c} weight={700}>{s.k}</T>
            <T x={s.x + 20} y={158} size={15} fill={MUTED}>{s.v}</T>
            <Tree x={s.x + 118} y={190} w={70} color={s.c} o={o} kids={3} />
          </g>
        );
      })}

      {[0, 1, 2].map((i) => (
        <Arrow key={i} x1={320 + i * 260} y1={171} x2={336 + i * 260} y2={171} color="rgba(220,231,240,0.4)" p={i < 2 ? Math.max(dom, cssom) : tree} width={2} />
      ))}

      {/* layout → paint → composite */}
      <g opacity={layout}>
        <Card x={80} y={300} w={1030} h={330} r={16} fill="rgba(0,0,0,0.3)" stroke="rgba(220,231,240,0.18)" />
        <T x={108} y={336} size={15} fill={MUTED} spacing={2} weight={600}>LAYOUT → PAINT</T>
        {[
          { x: 120, y: 362, w: 300, h: 80, c: "rgba(125,211,252,0.22)" },
          { x: 440, y: 362, w: 200, h: 80, c: "rgba(245,201,123,0.22)" },
          { x: 120, y: 462, w: 220, h: 140, c: "rgba(94,234,212,0.22)" },
          { x: 360, y: 462, w: 280, h: 64, c: "rgba(220,231,240,0.14)" },
        ].map((b, i) => (
          <rect
            key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx={8}
            fill={paint > 0 ? b.c : "rgba(255,255,255,0.02)"}
            stroke={paint > 0 ? "rgba(220,231,240,0.35)" : "rgba(220,231,240,0.25)"}
            strokeDasharray={paint > 0.99 ? undefined : "7 7"}
            opacity={clamp01(layout * 2 - i * 0.3)}
          />
        ))}
        <T x={600} y={604} size={16} fill={MUTED} anchor="middle" mono opacity={layout}>layout: where every box goes · paint: fill the pixels</T>
      </g>

      {/* the screen */}
      <g opacity={comp}>
        <Card x={1180} y={300} w={580} h={330} r={16} fill="rgba(12,20,29,0.9)" stroke="rgba(94,234,212,0.35)" />
        <T x={1208} y={336} size={15} fill={MINT} spacing={2} weight={600}>COMPOSITED ON SCREEN</T>
        <rect x={1210} y={362} width={520} height={62} rx={8} fill="rgba(125,211,252,0.18)" />
        <rect x={1210} y={442} width={520} height={44} rx={6} fill="rgba(245,201,123,0.16)" />
        {["Laptop", "Mouse", "Keyboard"].map((p, i) => (
          <g key={p} opacity={js}>
            <rect x={1210} y={500 + i * 40} width={520} height={32} rx={6} fill="rgba(94,234,212,0.10)" />
            <T x={1226} y={523 + i * 40} size={16} mono fill={ICE}>{p}</T>
            <T x={1700} y={523 + i * 40} size={15} mono fill={GOLD} anchor="end">{["80000", "1500", "2500"][i]}</T>
          </g>
        ))}
      </g>
      <g opacity={js}>
        <Badge x={1180} y={650} text="UI UPDATED — NO RELOAD" color={MINT} size={16} />
      </g>
    </SvgStage>
  );
};

/* ================= 11 · ROUND TRIPS ================= */
export const Rtt: React.FC<P> = ({ f }) => {
  const unit = at(f, A.unit, 16);
  const oneOut = at(f, A.oneOut, 16);
  const fifty = at(f, A.fifty, 18);
  const total = at(f, A.total380, 20);
  const illus = at(f, A.illustrative, 18);
  const X0 = 200;
  const MS = 3.6;
  const segs = [
    { i: A.dns30, from: 0, to: 30, label: "DNS", ms: "30", c: SKY },
    { i: A.tcp100, from: 30, to: 130, label: "TCP", ms: "100", c: MINT },
    { i: A.tls100, from: 130, to: 230, label: "TLS", ms: "100", c: GOLD },
    { i: A.req100, from: 230, to: 330, label: "REQUEST + RESPONSE", ms: "100", c: ICE },
    { i: A.srv50, from: 330, to: 380, label: "SERVER", ms: "50", c: COPPER },
  ];
  return (
    <SvgStage>
      <g opacity={unit}>
        <T x={X0} y={92} size={15} fill={MUTED} spacing={2.4} weight={600}>THE UNIT: ONE ROUND TRIP</T>
      </g>

      {/* round trip arc */}
      <g opacity={oneOut}>
        <path d={`M${X0} 150 h140`} stroke={MUTED} strokeWidth={2} fill="none" />
        <Arrow x1={X0 + 150} y1={150} x2={X0 + 290} y2={150} color={MINT} p={oneOut} width={2} />
        <Arrow x1={X0 + 290} y1={126} x2={X0 + 150} y2={126} color={SKY} p={oneOut} width={2} />
        <T x={X0 + 220} y={104} size={15} fill={MUTED} anchor="middle" mono opacity={oneOut}>50 ms each way</T>
      </g>

      {/* axis */}
      <line x1={X0} y1={230} x2={X0 + 420 * MS} y2={230} stroke="rgba(220,231,240,0.18)" strokeWidth={1.5} />
      {Array.from({ length: 22 }).map((_, i) => (
        <line key={i} x1={X0 + i * 20 * MS} y1={230} x2={X0 + i * 20 * MS} y2={236} stroke="rgba(220,231,240,0.2)" strokeWidth={1} />
      ))}

      {/* segments */}
      {segs.map((s, i) => {
        const q = clamp01((f - F(s.i)) / 18);
        const y = 260 + i * 62;
        return (
          <g key={s.label} opacity={q}>
            <rect x={X0 + s.from * MS} y={y} width={(s.to - s.from) * MS * q} height={40} rx={6} fill={`${s.c}22`} stroke={`${s.c}88`} strokeWidth={1.4} />
            <T x={X0 + s.from * MS + 10} y={y - 8} size={14} fill={s.c} mono weight={600} opacity={q}>{s.label}</T>
            <T x={X0 + s.to * MS + 10} y={y + 26} size={16} fill={s.c} mono opacity={q}>{s.ms} ms</T>
          </g>
        );
      })}

      {/* total */}
      <g opacity={fifty * 0.9}>
        <T x={X0} y={104} size={15} fill={MUTED} spacing={2} weight={600} opacity={0}> </T>
      </g>
      <g opacity={total}>
        <line x1={X0 + 380 * MS} y1={230} x2={X0 + 380 * MS} y2={560} stroke={CORAL} strokeWidth={2} strokeDasharray="8 8" />
        <T x={X0 + 380 * MS + 24} y={330} size={15} fill={CORAL} spacing={1.8} weight={600}>BEFORE ANYTHING IS DRAWN</T>
        <T x={X0 + 380 * MS + 24} y={392} size={64} weight={700} fill={CORAL}>~380 ms</T>
      </g>
      <g opacity={illus}>
        <Badge x={X0 + 24} y={600} text="ILLUSTRATIVE NUMBERS — THE LESSON IS REAL" color={MUTED} size={15} />
        <T x={X0} y={672} size={18} fill={ICE}>every extra round trip is time the user stares at a blank screen</T>
      </g>
    </SvgStage>
  );
};

/* ================= 12 · BREAKDOWN ================= */
export const Breakdown: React.FC<P> = ({ f }) => {
  const where = at(f, A.whereTime, 16);
  const g1 = at(f, A.breakdown1, 18);
  const g2 = at(f, A.breakdown2, 18);
  const g3 = at(f, A.breakdown3, 18);
  const X = 120;
  const WID = 1480;
  const segs = [
    { l: "DNS", pct: 15, c: SKY, i: A.breakdown1, g: g1 },
    { l: "CONNECTION + TLS", pct: 25, c: MINT, i: A.breakdown1, g: g1 },
    { l: "NETWORK TRANSFER", pct: 20, c: ICE, i: A.breakdown2, g: g2 },
    { l: "SERVER PROCESSING", pct: 20, c: GOLD, i: A.breakdown2, g: g2 },
    { l: "DATABASE", pct: 10, c: COPPER, i: A.breakdown3, g: g3 },
    { l: "BROWSER RENDERING", pct: 10, c: CORAL, i: A.breakdown3, g: g3 },
  ];
  let acc = 0;
  return (
    <SvgStage>
      <g opacity={where}>
        <T x={X} y={110} size={15} fill={MUTED} spacing={2.4} weight={600}>WHERE PAGE LOAD TIME GOES — ILLUSTRATIVE</T>
      </g>
      {segs.map((s, i) => {
        const x = X + (acc / 100) * WID;
        const w = (s.pct / 100) * WID;
        acc += s.pct;
        const q = s.g;
        return (
          <g key={s.l} opacity={q}>
            <rect x={x} y={170} width={w * q} height={96} fill={`${s.c}2a`} stroke={`${s.c}aa`} strokeWidth={1.6} />
            {w > 110 ? (
              <T x={x + 14} y={226} size={18} fill={s.c} mono weight={600} opacity={q}>{s.pct}%</T>
            ) : null}
            <g opacity={q}>
              <line x1={x + 12} y1={282} x2={x + 12} y2={300} stroke={`${s.c}66`} strokeWidth={1.6} />
              <rect x={x + 6} y={306} width={14} height={14} rx={3} fill={s.c} />
              <T x={x + 28} y={319} size={15} fill={ICE} mono opacity={0.9}>{s.l}</T>
              <T x={x + 28} y={344} size={14} fill={MUTED} mono>{s.pct}%</T>
            </g>
          </g>
        );
      })}
      <g opacity={g3}>
        <line x1={X} y1={396} x2={X + WID} y2={396} stroke="rgba(220,231,240,0.14)" strokeWidth={1.4} />
        <T x={X} y={446} size={22} fill={ICE} weight={600}>Look at the biggest slice before you optimise the wrong thing.</T>
        <T x={X} y={486} size={18} fill={MUTED}>A slow page is not always a slow internet.</T>
      </g>
    </SvgStage>
  );
};

/* ================= 13 · CASE A ================= */
export const CaseA: React.FC<P> = ({ f }) => {
  const intro = at(f, A.caseA, 16);
  const slow = at(f, A.dbSlow, 16);
  const five = at(f, A.fiveSec, 20);
  const causes = at(f, A.causes, 18);
  const fixes = at(f, A.fixes, 18);
  const banner = at(f, A.fastNet, 20);
  const spin = (f - F(A.fiveSec)) % 60;
  return (
    <SvgStage>
      <Node x={90} y={150} w={250} h={120} title="BROWSER" color={SKY} o={0.55 + 0.45 * intro} />
      <Node x={740} y={150} w={250} h={120} title="SERVER" color={GOLD} o={0.55 + 0.45 * intro} />
      <Node x={1430} y={150} w={250} h={120} title="DATABASE" color={COPPER} active={slow > 0.4} o={0.55 + 0.45 * intro} />

      <g opacity={intro}>
        <Arrow x1={340} y1={210} x2={740} y2={210} color="rgba(220,231,240,0.35)" p={intro} width={2.4} />
        <Arrow x1={990} y1={210} x2={1430} y2={210} color={CORAL} p={intro} width={3} />
      </g>

      <g opacity={five}>
        <Card x={1080} y={104} w={250} h={62} r={12} fill="rgba(249,112,102,0.10)" stroke="rgba(249,112,102,0.45)" />
        <T x={1205} y={145} size={24} mono fill={CORAL} anchor="middle" weight={700}>5,000 ms</T>
        <g transform="translate(1430 268)">
          <circle r={18} fill="none" stroke="rgba(249,112,102,0.3)" strokeWidth={3} />
          <path d="M0 -18 a18 18 0 0 1 18 18" fill="none" stroke={CORAL} strokeWidth={3} strokeLinecap="round" transform={`rotate(${spin * 6})`} />
        </g>
      </g>

      <g opacity={causeLine(f)}>
        <T x={920} y={330} size={15} fill={MUTED} spacing={2.2} anchor="middle" weight={600}>WAITING ON THE QUERY</T>
        <line x1={520} y1={350} x2={1320} y2={350} stroke="rgba(249,112,102,0.28)" strokeWidth={1.6} strokeDasharray="8 8" />
      </g>

      <g opacity={causes}>
        <T x={120} y={430} size={15} fill={CORAL} spacing={2.2} weight={600}>LIKELY CAUSES</T>
        {["missing index", "heavy join", "too much data"].map((c, i) => (
          <Badge key={c} x={120 + i * 300} y={448} text={c} color={CORAL} size={19} o={clamp01((f - F(A.causes) - i * 14) / 16)} />
        ))}
      </g>

      <g opacity={fixes}>
        <T x={120} y={560} size={15} fill={MINT} spacing={2.2} weight={600}>WHAT FIXES IT</T>
        {["better query", "add an index", "cache the result", "paginate"].map((c, i) => (
          <Badge key={c} x={120 + i * 300} y={578} text={c} color={MINT} size={19} o={clamp01((f - F(A.fixes) - i * 12) / 16)} />
        ))}
      </g>

      <g opacity={banner}>
        <Card x={120} y={650} w={1600} h={0} r={0} fill="none" stroke="none" />
        <T x={920} y={676} size={22} fill={ICE} anchor="middle" weight={600}>A fast network cannot save a slow query.</T>
      </g>
    </SvgStage>
  );
};

const causeLine = (f: number) => clamp01((f - F(A.fiveSec) - 40) / 30);

/* ================= 14 · CASE B ================= */
export const CaseB: React.FC<P> = ({ f }) => {
  const intro = at(f, A.caseB, 16);
  const far = at(f, A.far, 16);
  const nepal = at(f, A.nepal, 16);
  const ocean = at(f, A.ocean, 16);
  const lat = at(f, A.latency, 16);
  const cdn = at(f, A.cdn, 18);
  const copy = at(f, A.copyNear, 18);
  const short = at(f, A.km, 18);
  return (
    <SvgStage>
      <g opacity={far}>
        <T x={920} y={96} size={15} fill={MUTED} spacing={2.4} anchor="middle" weight={600}>PHYSICS CHARGES RENT</T>
      </g>

      <Node x={170} y={330} w={280} h={130} title="USER" sub="Nepal" color={SKY} active={nepal > 0.3} o={0.4 + 0.6 * intro} />
      <Node x={1400} y={330} w={290} h={130} title="SERVER" sub="United States" color={GOLD} active={far > 0.3} o={0.4 + 0.6 * intro} />

      {/* the long haul */}
      <g opacity={ocean * (1 - short)}>
        <path d="M450 380 Q920 110 1400 380" fill="none" stroke={CORAL} strokeWidth={2.6} strokeDasharray="10 9" />
        <Packet x1={450} y1={380} x2={920} y2={190} t={loop(f, 56)} color={CORAL} r={6} />
        <T x={920} y={214} size={22} fill={CORAL} anchor="middle" mono>~220 ms</T>
        <T x={920} y={248} size={16} fill={MUTED} anchor="middle" opacity={lat} spacing={1.4}>LATENCY · DISTANCE + ROUTING</T>
      </g>

      {/* CDN near the user */}
      <g opacity={cdn}>
        <Node x={120} y={540} w={300} h={110} title="CDN EDGE" sub="a copy nearby" color={MINT} active o={cdn} />
        <Arrow x1={270} y1={460} x2={270} y2={540} color={MINT} p={cdn} width={2.4} />
      </g>
      <g opacity={short}>
        <path d="M420 590 Q470 470 420 400" fill="none" stroke={MINT} strokeWidth={3} />
        <Arrow x1={420} y1={590} x2={420} y2={430} color={MINT} p={short} width={3} />
        <T x={470} y={524} size={22} fill={MINT} mono weight={600}>20 ms</T>
        <T x={470} y={556} size={16} fill={MUTED} opacity={copy}>kilometres, not continents</T>
      </g>

      <g opacity={copy}>
        <Card x={700} y={560} w={620} h={96} r={14} fill="rgba(94,234,212,0.05)" stroke="rgba(94,234,212,0.3)" />
        <T x={730} y={600} size={15} fill={MINT} spacing={1.8} weight={600}>WHY CDNs EXIST</T>
        <T x={730} y={634} size={19} fill={ICE}>a copy of the data sits near the user</T>
      </g>

      <g opacity={lat}>
        <Badge x={1400} y={140} text="LATENCY" color={CORAL} size={18} />
      </g>
      <g opacity={nepal}>
        <T x={310} y={306} size={17} fill={SKY} anchor="middle" mono opacity={nepal}>every trip crosses an ocean</T>
      </g>
    </SvgStage>
  );
};

/* ================= 15 · RECAP ================= */
export const Recap: React.FC<P> = ({ f }) => {
  const put = at(f, A.putTogether, 16);
  const stages = ["BROWSER", "DNS", "TCP", "TLS", "REQUEST", "SERVER", "DATABASE", "RESPONSE", "RENDER"];
  const nine = at(f, A.nine, 18);
  const onePage = at(f, A.onePage, 16);
  const every = at(f, A.everyStage, 18);
  const here = at(f, A.whyHere, 16);
  return (
    <SvgStage>
      <g opacity={put}>
        <T x={920} y={96} size={15} fill={MUTED} spacing={2.4} anchor="middle" weight={600}>THE WHOLE PIPELINE</T>
      </g>
      {stages.map((s, i) => {
        const q = clamp01((f - F(A.nineStages) - i * 13) / 16);
        const x = 80 + i * 188;
        const c = [SKY, SKY, MINT, GOLD, MINT, GOLD, COPPER, MINT, CORAL][i];
        return (
          <g key={s} opacity={q} transform={`translate(0 ${(1 - q) * 16})`}>
            <Card x={x} y={150} w={168} h={104} r={12} fill={`${c}10`} stroke={`${c}55`} />
            <T x={x + 84} y={194} size={15} fill={c} anchor="middle" mono weight={700}>{String(i + 1).padStart(2, "0")}</T>
            <T x={x + 84} y={226} size={15} fill={ICE} anchor="middle" spacing={0.4}>{s}</T>
            {i < 8 ? <Arrow x1={x + 172} y1={202} x2={x + 186} y2={202} color="rgba(220,231,240,0.35)" p={q} width={1.8} head={false} /> : null}
          </g>
        );
      })}
      <g opacity={nine}>
        <T x={920} y={330} size={28} fill={ICE} anchor="middle" weight={600} spacing={1}>nine stages</T>
      </g>
      <g opacity={onePage}>
        <T x={920} y={392} size={64} fill={MINT} anchor="middle" weight={700}>one page</T>
      </g>
      <g opacity={every}>
        <line x1={300} y1={446} x2={1540} y2={446} stroke="rgba(220,231,240,0.14)" strokeWidth={1.4} />
        <T x={920} y={500} size={20} fill={MUTED} anchor="middle">every stage has a question worth asking</T>
      </g>
      <g opacity={here}>
        <Badge x={520} y={540} text="why is it here?" color={SKY} size={20} />
        <Badge x={940} y={540} text="what breaks if it disappears?" color={CORAL} size={20} />
      </g>
    </SvgStage>
  );
};

/* ================= 16 · QUIZ ================= */
export const Quiz: React.FC<P> = ({ f }) => {
  const cards = [
    { q: "Who finds the IP address for a domain name?", a: "DNS — names into addresses.", qi: A.q1q, ai: A.q1a, c: SKY, n: "01" },
    { q: "Why does the backend talk to the database?", a: "To read, write, update, delete — safely.", qi: A.q2q, ai: A.q2a, c: GOLD, n: "02" },
    { q: "Why is a distant server slow, even on fast internet?", a: "Latency — distance, plus routing.", qi: A.q3q, ai: A.q3a, c: CORAL, n: "03" },
  ];
  return (
    <SvgStage>
      <g opacity={at(f, A.q1, 16)}>
        <T x={920} y={84} size={15} fill={MUTED} spacing={2.4} anchor="middle" weight={600}>CHECK YOURSELF</T>
      </g>
      {cards.map((c, i) => {
        const q = clamp01((f - F(c.qi) - (i === 0 ? 16 : 0)) / 20);
        const a = clamp01((f - F(c.ai)) / 18);
        // frame never sits empty: all three cards are present from the start,
        // the one being asked lifts to full opacity.
        const base = 0.26 * at(f, A.q1, 18);
        const o = Math.max(base, q);
        const x = 100 + i * 550;
        return (
          <g key={c.n} opacity={o}>
            <Card x={x} y={130} w={500} h={440} r={18} fill="rgba(255,255,255,0.03)" stroke={`${c.c}44`} />
            <T x={x + 32} y={182} size={15} fill={c.c} mono weight={700}>{c.n}</T>
            <foreignObject x={x + 32} y={200} width={440} height={170}>
              <div style={{ fontFamily: UI, fontSize: 27, lineHeight: 1.32, color: ICE, fontWeight: 600 }}>{c.q}</div>
            </foreignObject>
            <g opacity={a} transform={`translate(0 ${(1 - a) * 12})`}>
              <line x1={x + 32} y1={376} x2={x + 468} y2={376} stroke={`${c.c}33`} strokeWidth={1.4} />
              <Check x={x + 46} y={416} color={c.c} o={a} />
              <foreignObject x={x + 70} y={392} width={390} height={120}>
                <div style={{ fontFamily: UI, fontSize: 21, lineHeight: 1.35, color: ICE }}>{c.a}</div>
              </foreignObject>
            </g>
          </g>
        );
      })}
    </SvgStage>
  );
};

/* ================= 17 · OUTRO ================= */
export const Outro: React.FC<P> = ({ f }) => {
  const t1 = at(f, A.journey2, 20);
  const t2 = at(f, A.oneUrl, 20);
  const t3 = at(f, A.nextTime, 22);
  return (
    <SvgStage>
      <g opacity={t1}>
        <T x={920} y={250} size={64} weight={700} fill={ICE} anchor="middle">How an HTTP Request Travels</T>
      </g>
      <g opacity={t2}>
        <T x={920} y={316} size={24} fill={MUTED} anchor="middle" spacing={1.2}>one URL · nine stages · a few hundred milliseconds</T>
        <g>
          {["BROWSER", "DNS", "TCP", "TLS", "REQUEST", "SERVER", "DATABASE", "RESPONSE", "RENDER"].map((s, i) => (
            <g key={s}>
              <circle cx={270 + i * 165} cy={392} r={7} fill={i % 2 ? GOLD : MINT} opacity={0.85} />
              <T x={270 + i * 165} y={424} size={12} fill={MUTED} anchor="middle" mono>{s}</T>
            </g>
          ))}
          <line x1={270} y1={392} x2={270 + 8 * 165} y2={392} stroke="rgba(220,231,240,0.2)" strokeWidth={1.4} />
        </g>
      </g>
      <g opacity={t3}>
        <T x={920} y={530} size={30} fill={MINT} anchor="middle" weight={600}>next time a page loads, you will know what is behind it.</T>
        <T x={920} y={604} size={18} fill={MUTED} anchor="middle" spacing={2.4}>CODEFLOW VISUALS</T>
      </g>
      <g opacity={t3 * 0.8}>
        <Card x={610} y={620} w={620} h={54} r={27} fill="rgba(94,234,212,0.06)" stroke="rgba(94,234,212,0.28)" />
        <T x={920} y={654} size={17} fill={ICE} anchor="middle">next: why useEffect re-runs — subscribe</T>
      </g>
    </SvgStage>
  );
};
