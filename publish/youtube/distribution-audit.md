# Distribution audit — why sort got 1,205 and the rest got 7–26

Data pulled 2026-12-11 from the YouTube Analytics API (`insightTrafficSourceType`)
and the TikTok profile. Read-only.

## 1. Shorts eligibility is not the problem

Every recent short earns 83–100% of its views from the Shorts feed. Nothing is
being held out.

| video | duration | Shorts-feed share of views |
|---|---|---|
| sort | 0:28 | 97% |
| TCP | 0:34 | 88% |
| DNS | 0:34 | 90% |
| hoist | 0:36 | 100% |
| delete | 0:24 | 83% |
| latency | 0:41 | 50% |
| `==` | 0:29 | 29% |

All are vertical 1080×1920 and under 60 s. They are eligible, they are in the
feed, and the feed does serve them. There is nothing to fix in the files.

## 2. The entire difference is day-one feed volume

Views on the publication day, then everything after:

| video | day 1 | later |
|---|---|---|
| sort | **1,106** | 4, then 96 on day 3 |
| TCP | 201 | 3, 1 |
| DNS | 192 | 4 |
| delete | 18 | — |
| hoist | 10 | 2 |
| latency | 8 | 2, 2 |
| `==` | 1 | 7 |

YouTube gives each upload one test batch in the Shorts feed. The size of that
batch decides the lifetime total. After day one the feed does not come back:
every video here collected 0–96 further views and then stopped.

## 3. sort's 1,205 is not a craft result

The same film on TikTok, ranked against the other 19:

- callback hell — 340
- `[] == ![]` — 335
- **sort — 268**
- delete — 203
- TCP — 181
- DNS — 177

On TikTok sort is fourth. On YouTube it is ten times the next video. A content
advantage does not behave like that; a platform-side test batch does.

Retention confirms it. sort held 36% of its viewers for 9 s. TCP held 55% and
DNS held 77% — the two best-retaining films on the channel, with six times fewer
views. The recommender picked the batch before real retention data existed.

## 4. What this means

- A 7-view upload is the channel's normal outcome, not a verdict on the film.
  The NaN and object shorts will most likely land in the same 7–26 band.
- Craft raises the ceiling of a batch. It does not buy a batch.
- One upload = one ticket in a lottery. More tickets is the only lever this
  channel controls, and only if there is a reason for the recommender to spend
  a bigger batch.
- TikTok hands out a flat 95–340 views per post regardless of topic. That is
  10–30× what YouTube gives right now, at zero production cost since the same
  files are already being cross-posted.

## 5. Recommended change

Post the same films on both platforms but stop treating YouTube as the growth
channel. YouTube stays as the archive and the place the playlist lives. TikTok
and Instagram are where the audience actually gets sampled, so they deserve the
primary caption work, the posting discipline, and the measurement.

Keep uploading to YouTube — the tickets are free once the film exists — but
judge the strategy by TikTok reach and playlist taps, not by YouTube view counts
that are decided by a batch no one here can influence.
