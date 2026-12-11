/* ==================================================================
 * SHORT — SQL vs NoSQL. Peter-pattern test #2: light theme, mellow
 * bed, AvaNeural voice. Frame-0 hook, verdict ending. ~73 s.
 * ================================================================== */
import React from "react";
import { useCurrentFrame } from "remotion";
import { ShortShell } from "../../video-7-shorts/parts";
import { SqlScenes } from "./scenes";
import { SQLDB } from "./timing";
import { GOLD } from "../../video-7-http/lesson";

export const DUR_SQL = SQLDB[SQLDB.length - 1].e + 48;

export const ShortSql: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ShortShell
      f={f}
      L={SQLDB}
      mix="short-sql-mix.wav"
      n="08 · 10"
      topic="SQL VS NOSQL"
      color={GOLD}
      stages={["HOOK", "STORAGE", "QUERY", "CHANGE", "WINS", "VERDICT"]}
      marks={[0, 2, 6, 9, 12, 15]}
      outroFrame={SQLDB[SQLDB.length - 1].e + 18}
    >
      <SqlScenes f={f} L={SQLDB} />
    </ShortShell>
  );
};
