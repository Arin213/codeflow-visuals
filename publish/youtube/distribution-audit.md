# Distribution audit — why sort got 1,205 and the rest got 7–26

Data pulled 2026-12-11 from the YouTube Analytics API (`insightTrafficSourceType`,
daily views/retention) and the TikTok profile. Read-only. Traffic-source window:
2026-11-01 to 2026-12-11. Daily window: 2026-12-01 to 2026-12-11.

**How to read this document.** *Observed* means a number returned by the APIs
above. *Hypothesis* means a guess about YouTube's internal recommendation
mechanism, which the Analytics API does not expose — nothing in the API rows
below can confirm or refute it directly. *Recommendation* is judgement, labelled
as such. An earlier revision of this file stated the test-batch hypothesis as
fact; that was wrong, and this revision corrects it.

## 1. Observed: recent shorts are served in the Shorts feed

Share of each video's views by traffic source (API: `insightTrafficSourceType`):

| video | duration | Shorts-feed share of views |
|---|---|---|
| sort | 0:28 | 97% |
| TCP | 0:34 | 88% |
| DNS | 0:34 | 90% |
| hoist | 0:36 | 100% |
| delete | 0:24 | 83% |
| latency | 0:41 | 50% |
| `==` | 0:29 | 29% |

Durations are from video metadata. Observed conclusion: these uploads received
feed views, so whatever limits their reach, they were not simply excluded from
the feed. No stronger eligibility claim is supported by this data.

## 2. Observed: views concentrate on publication day

Views on the publication day, then the following days in the window:

| video | day 1 | later days in window |
|---|---|---|
| sort | **1,106** | 4 (Dec 7), 96 (Dec 8) |
| TCP | 201 | 3, 1 |
| DNS | 192 | 4 |
| delete | 18 | — |
| hoist | 10 | 2 |
| latency | 8 | 2, 2 |
| `==` | 1 | 7 |

Observed: day one accounts for most recorded views for every video except `==`.
Also observed: sort picked up 96 views on its third day, after a 4-view second
day — so later feed exposure does happen, at least occasionally. "Then stopped"
would overclaim: the window ends Dec 11, and nothing here shows what happens
after it.

## 3. Hypotheses (not observed)

**H1 — initial sampling decides most of a video's views.** One possible
mechanism: YouTube exposes a new upload to a small initial audience, and how
widely it expands from there is largely set very early, producing the day-one
concentration in §2. The data are *consistent* with H1, but they do not establish
it: the API exposes no batch sizes, test-group assignments, or expansion
decisions. Ranking decay, exhaustion of an interested audience, and topic-level
demand differences would produce a similar curve.

**H2 — the early exposure is decided before meaningful retention data exists.**
Also a guess. It is suggested by §4 (the best-retaining films got far fewer
views), but retention aggregates cannot show *when* any decision was made.

**H3 — topics differ in feed demand.** Cannot be ruled out from this data. No
topic was uploaded twice, so topic effects and sampling effects are confounded.

## 4. Observed: cross-platform and retention comparisons

Same films on TikTok (profile pull, Dec 11; 20 videos):

- callback hell — 340
- `[] == ![]` — 335
- **sort — 268**
- delete — 203
- TCP — 181
- DNS — 177

Observed: TikTok views per post range from ~95 to 340 across all 20 videos, and
sort ranks third on TikTok while holding ~10× the YouTube views of the next
video. YouTube retention aggregates (28-day pull): sort held 36% (9.0 s);
TCP 55% (18 s); DNS 77% (26 s) — the two highest-retention films sit at
201/196 views.

Interpretation (judgement, not measurement): a pure content-appeal advantage for
sort would be expected to show up on both platforms, and the highest-retention
films would be expected to lead on YouTube if retention alone drove exposure.
Neither pattern appears. That *weakens* a craft-only explanation; it does not
prove a platform-side one (H1/H2 remain hypotheses, and H3 is confounded).
Limits: retention is an aggregate over very different view counts, and TikTok
and YouTube audiences/populations differ.

## 5. Expectations, labelled as forecasts

Under H1, a new upload's total would mostly be a draw from a wide distribution,
and the NaN/object shorts landing in the 7–26 band would be unsurprising. Under
H3, totals would track topic demand instead. These are predictions to test
against coming uploads, not findings. One thing §2 does support regardless of
mechanism: day-one concentration means a video's first-day number is a noisy
single draw, so judging one upload (good or bad) from it is unreliable.

## 6. Recommendation (judgement)

Keep uploading to YouTube — each upload costs nothing extra once the film exists
and the playlist lives there — but do not treat YouTube day-one views as the
scoreboard for whether a film or a packaging change worked. TikTok currently
samples every post at 95–340 views (§4, observed), so it gives the least noisy
per-post signal this channel has; judge experiments there and on Instagram
reach, and treat YouTube totals as a long-window aggregate.

What would sharpen this: track each new upload's day-1 views against its
retention over the next several uploads (tests H1/H2 indirectly), and pull
impressions/swipe-through metrics if the API exposes them for Shorts.
