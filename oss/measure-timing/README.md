# measure-timing

Find where the sentences are in a narration file, so you can animate against
those boundaries instead of placing cues by hand.

This is the unglamorous half of a code-explainer pipeline. The animation is the
easy part. The part that costs days is making a caption appear on the *word* —
and every time you re-record a line, every hand-placed cue is wrong again.

If a sentence starts at 4.31s, that is a fact. Measure the fact once, and
everything downstream (captions, code highlights, scene beats) reads it.

## Run it

```bash
python measure.py narration.wav
```

```
narration.wav: 27.10s, 8 segments
floor -180.0 dBFS | quiet below -38.0 dB | gap >= 0.70s
   0    0.00s    3.32s   frames    0- 100
   1    3.32s    5.83s   frames  100- 175
   2    5.83s    9.68s   frames  175- 290
   ...
```

JSON is printed by default:

```json
[{"s": 0, "e": 100}, {"s": 100, "e": 175}, {"s": 175, "e": 290}]
```

Or write a TypeScript timing file straight into a Remotion project:

```bash
python measure.py narration.wav --fps 30 --ts src/timing.ts
```

```ts
export const TIMING: Line[] = [
  { text: "", s: 0, e: 100 }, // 0
  { text: "", s: 100, e: 175 }, // 1
];
```

Fill in `text` and you have the one source of truth the whole composition reads.

## How it decides

Not a fixed silence threshold — that number changes with every voice.

1. Take the RMS every 10 ms. Anything under −38 dBFS is quiet.
2. Collect every quiet stretch of at least 0.10 s.
3. Speech is full of short pauses, so the gap that separates sentences is
   whatever is **distinctly longer than this speaker's own pauses**: 1.5× the
   median quiet run.
4. Each boundary is the midpoint of the silence that qualified.

On natural narration this finds the sentence breaks with no tuning. On the
27-second sample above it returns exactly 8 segments for 8 spoken lines.

## When it gets it wrong

- **Uniform gaps.** If the audio was assembled from separately synthesised lines
  with the same short pause between each, no threshold can separate "sentence
  break" from "breath" — they are the same length. Pass `--gap 0.15` and accept
  the over-splitting, or feed it the line list instead.
- **Music under the voice.** A bed louder than −38 dBFS never reads as quiet.
  Measure the dry voice, then mix.
- **One long paragraph, no pauses.** You get one segment. That is the honest
  answer.

Both are tunable:

```bash
python measure.py narration.wav --silence -45 --gap 0.30
```

## Why midpoint

A boundary at the midpoint means the previous caption holds through the pause
and the next one is on screen a beat early. Boundaries at the speech edge look
sharp in an editor and late on a phone, which is where every viewer actually
watches. Pick one and be consistent — captions and code highlights must come
from the same file, or they drift apart.

## Install

No install. numpy is the only dependency.

```bash
pip install numpy
```

MIT licensed. Use it, ship it, no attribution needed.

## Where this came from

This is the measurement step lifted out of a Remotion pipeline that renders
word-synced code explainers: a code panel that highlights the line being spoken,
kinetic captions, and a 16:9 master with 9:16 cutdowns rendered from the same
composition.

- Demo film: https://youtu.be/u4Hz7O8tafo
- Walkthrough: https://youtu.be/4CYIlY8JNWQ
- The full template, if you want it: https://dodo.pe/k4d6oqur6i

The measuring idea itself is ten lines of numpy and a list of tuples. Take it.
