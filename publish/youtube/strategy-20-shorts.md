# CodeFlow Visuals — 20-short strategy (adopted Dec 10, 2026)

Format: 9:16, 25–35 s, faceless. Signature: **unexpected question → visual
demonstration → hidden mechanism → satisfying explanation.**

## Why this replaced the old plan

Old plan: one topic per short, any topic with interesting behaviour.
Measured result: sort 1,110 views (35.5% retention) · TCP 205 (53.8%) ·
DNS 196 (77.3%) · hoist 12 (63.6%) · latency 12 (19.8%) · `==` 8 (44.7%).

The channel's problem is **not** retention on what the feed shows — it is that
the feed rarely shows anything. Everything that broke out named a contradiction
the viewer had already hit. Everything that died named a concept.

## Five pillars (mix to stop repetition)

| Pillar | Share | Content |
|---|---|---|
| 1. Programming mysteries | 40% | strange outputs, unexpected behaviour |
| 2. Developer mistakes | 20% | bugs, wrong assumptions, pitfalls |
| 3. Behind the code | 20% | memory, execution, networking |
| 4. How technology works | 10% | HTTP, browsers, databases |
| 5. Programming challenges | 10% | predict-the-output, quizzes |

## Production rules (binding)

1. No logo animation, no intro, no "hello everyone", no "today we'll learn".
2. Frame 0 is the code, the wrong result, or the mystery. Nothing else.
3. Title = the contradiction as a question. Never the concept.
4. One problem per short. One payoff. End on the payoff, no outro speech.
5. Type scale: code 48, result 56. Drop secondary notes rather than shrink text.
6. Change the visual when the information changes. No decorative zooms.
7. Palette already matches: navy #080E15, white text, coral = wrong,
   mint = right, gold = mechanism.
8. Music under narration, punchier bed on hooks (BPM 128, clap 2 and 4).

## Production order (first five)

1. **NaN is not equal to itself** — shortest setup, biggest surprise.
2. Two identical objects are not equal — one visual, zero jargon.
3. `setTimeout(0)` runs last — execution-flow animation.
4. Mutable default argument (Python) — shared-memory visual.
5. `z-index: 9999` still behind — relatable bug with a visual fix.

Then compare retention across the five before committing to the other fifteen.

## Measurement

Per short: views, averageViewDuration, averageViewPercentage, likes, shares,
subs gained. Compare shorts of similar length and topic, never a 25 s mystery
short against a 90 s explanation.

Do not judge a short inside 48 h. Analytics lags 2–3 days.

## Rejected topics and why

- `typeof null` — highest ask volume measured, **159 median views** for the top
  five videos on the query. Asks are not watches.
- `[] == false` — the `==` short already did 8 views. Same failure, new spelling.
- "Don't cut long-form into shorts" — TCP (205) and DNS (196), the second and
  third best, are exactly that. The cut is fine; the hook was the problem.
