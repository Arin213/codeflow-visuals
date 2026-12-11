# Production runbook — shorts pipeline (current)

The stack is unchanged: **Remotion + React + TypeScript** for picture,
**Python (edge-tts)** for narration, narration + synthesised bed pre-mixed to
one WAV. Kdenlive/OBS remain manual, external tools — nothing here automates
them.

## Shared layers (edit these, not per-short copies)

| Layer | File | What it owns |
|---|---|---|
| Short shell | `ShortShell` in `src/videos/video-7-shorts/parts.tsx` | Frame, HUD, captions, rail, outro, title card/lift variants |
| Scene primitives | `Label`, `Row`, `Note` in the same `parts.tsx` | Superset primitives; per-short files keep only thin preset wrappers where a variant differs |
| Panel fades | `panelOp` / `makePanelOp(inDur, fadeDur)` in `parts.tsx` | Fade durations per short: 12/10, 10/10 or 10/8 frames |
| Palette/fonts | `src/videos/video-7-http/lesson.ts` | CORAL/GOLD/ICE/MINT/MUTED, MONO/UI |
| Audio registry | `scripts/shorts_registry.py` | The ONLY place a short is declared for audio (see below) |

Layout law for verticals: 1080×1920, scene content fills to ~y1150, caption
card sits near y1245. Scene panels must fade out before the outro frame.

## Add a new short

1. **Registry** — add ONE entry to `SHORTS` in `scripts/shorts_registry.py`:
   `const` (TS export name), `timing_ts` (own `timing.ts` path), `cuts`
   (narration line indices for bed risers/whooshes), `punch` (true = 128 BPM +
   clap + hook melody; false = 120 BPM bed). Legacy `dns/tcp/latency` are the
   only shorts with `timing_ts: None` (shared combined timing file).
2. **Narration** — write `scripts/v7/short-<name>.txt`, one line per line.
   Follow the strategy rules: frame 0 = contradiction, one problem, one payoff,
   no repeated numbers, caption-safe lines.
3. **Scenes** — create `src/videos/shorts/<name>/{Film.tsx, scenes.tsx}`.
   `Film.tsx` is a thin config over `ShortShell` (mix `short-<name>-mix.wav`,
   `n`, `topic`, `color`, `stages`, `marks`, outro). Duration is
   `lastLine.e + 48`. `scenes.tsx` imports `Label/Row/Note` and
   `panelOp = makePanelOp(in, fade)` from `../../video-7-shorts/parts`;
   add a preset wrapper only where the look differs, delegating to the shared
   primitive. Code 48 / result 56 per the strategy sheet.
4. **Register** the composition in `src/Root.tsx` (1080×1920, 30 fps,
   `durationInFrames={DUR_<CONST>}`).
5. **Audio** — one command:

   ```bash
   python scripts/make_short.py <name>            # tts -> bed -> mix
   python scripts/make_short.py <name> --skip-tts # reuse narration (bed+mix)
   python scripts/make_short.py <name> --dry-run  # print plan, write nothing
   ```

   Existing outputs are overwritten (as with the stages by hand); the run
   warns listing every file it will replace. `--dry-run` shows the same plan
   without writing.

   Stages individually: `scripts/short_tts.py <name>`,
   `scripts/synth_bed_short.py <name>`, `scripts/mix_short.py <name>`.
   All three read the registry and fail fast on an unknown name before
   touching files. Outputs: `scripts/v7/sh/<name>/{narration.wav,timing.json,bed.wav}`,
   the short's `timing.ts`, and `public/short-<name>-mix.wav`.
   Never hand-patch `NAMES`/`TS_PER_NAME`/`CUTS`/`PUNCH` — those dicts are now
   derived from the registry. (A missed old patch used to write timing into the
   shared `video-7-shorts/timing.ts`; `make_short.py` guards its mtime.)
6. **Typecheck + render** (npm scripts are unreliable in this shell; call node directly):

   ```bash
   node node_modules/typescript/lib/tsc.js --noEmit
   node node_modules/@remotion/cli/remotion-cli.js render src/index.ts Short<Name> out/short-<name>.mp4 --log=error
   ```

7. **Verify** — grab frames at panel boundaries (ffmpeg from
   `node_modules/@remotion/compositor-win32-x64-msvc/`), check frame 0 in
   particular (it is the Shorts thumbnail), and confirm audio: peak ≈0.705–0.72,
   RMS −16 to −19 dBFS. Pre-mixed single WAV, because Remotion's `<Audio>`
   attenuates by 0.707.
8. **Publish** — copy `docs/assets/short-<name>.mp4` after upload; YouTube via a
   `scripts/upload_<name>.py` modelled on `upload_obj.py` (scheduled
   `publishAt` 21:00 NPT = `T15:15:00Z`, no thumbnails, no `<` or `>` anywhere
   in the description); add the `SHORTS` entry in `scripts/meta_post.py`
   (IG/FB captions, no links on IG/TikTok). Shorts never join the playlist.

## Upgrade branch history

Phase 1 shared `ShortShell`, Phase 2 audio registry + `make_short.py`,
Phase 3 shared `Label/Row/Note`, Phase 4 shared `panelOp` + this runbook.
Each phase was verified by re-render frame-diff against baselines before
committing. Rollback for the whole upgrade: `git switch main`.
