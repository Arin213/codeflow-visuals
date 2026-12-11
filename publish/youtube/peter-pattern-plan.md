# Peter-pattern plan — what Algorithmswithpeter does, what CodeFlow adopts

Audited 2026-12-11 from channel statistics, upload list, and one full video
(`s-D0jm9j7H0` "Rust vs Go", 534,749 views). Observed facts and inferences are
marked. This changes topic/format choices only; the Remotion pipeline stays.

## What the channel is (observed)

- Created 2026-06-02. **9,330 subscribers · 166 videos · 1,649,578 views.**
- Channel description cites **Instagram: 260k followers** — an imported
  cross-platform audience likely seeded early YouTube traffic (inference).
- First uploads 2026-08-23. Cadence: Aug 18, Sep 47, Oct 40, Nov 46,
  Dec 15 by Dec 11 — about **1.5 videos/day**.
- Only 4 videos are ≤60 s (memes). The hits are **vertical 1080×1920 Shorts of
  145–176 s**: Rust vs Go 534,749 (Sep 3), C vs C++ 439,819 (Oct 4),
  Cybersecurity roadmap 121,250 (Dec 5), Java 25 72,166, NumPy 48,424.
- Top 2 videos = 974k views = **59% of all channel views**. Median video:
  1,753 views. Recent weeks mostly sit at 147–2,800. Growth = volume ×
  a few searchable-topic hits, not consistent virality.

## Why the hits hit (observed from the Rust vs Go film)

1. **Evergreen comparison topics.** "Rust vs Go", "C vs C++" carry built-in
   search demand and a forced two-sided structure. Quirk topics do not search.
2. **2.5–3 min vertical.** Long enough to teach three sections, still a Short.
3. **Numbered structure on screen.** Label reads "02 / 06 — CONCURRENCY";
   sections alternate Go/Rust, then compile times, then "THE VERDICT".
4. **Decision-rule ending.** Last card: choose by constraint ("latency-critical
   → Rust"), not a CTA. The takeaway is usable the same day.
5. **Plain-English analogies.** "the bill Rust hands you up front" — cost
   metaphors instead of jargon restated.
6. **Script density.** ~540 words in 166 s ≈ 195 wpm, no dead air, summary
   verdict in the final 15 s.

## Production signals (observed; tool identification is inference)

- Paper-cream background, serif display headlines, small-caps eyebrow labels,
  text/card diagrams (scheduler dots, pipeline stages) animated in place.
- One recurring mascot character bottom-left in every frame — a presenter
  surrogate and brand mark.
- Dark "verdict" card set at the end (theme flips for the decision section).
- **Karaoke captions**: white pill at bottom, current phrase shown, active
  word underlined. Word-synced throughout.
- All of this matches code-driven motion (the same class as our Remotion
  scenes), not screen-recorded editing. The mascot art may be AI-generated.
- Audio measured: **−13.71 LUFS integrated, −0.42 dBTP true peak, LRA 2.1 LU**
  — very even, heavily normalized voice over a low music bed. That consistency
  suggests premium TTS (ElevenLabs-class) or a treated human voice; which one
  cannot be proven from outside.

## What CodeFlow adopts (plan)

1. **Second format, not a replacement.** Keep the 25–35 s contradiction
   Shorts. Add one **2–3 min vertical comparison/roadmap Short per week**:
   JS vs TypeScript, SQL vs NoSQL, REST vs GraphQL, cookies vs localStorage.
   Same pipeline, section labels, ends on a "choose when" verdict.
2. **Cadence.** Batch-write 7 scripts in one sitting; publish 1/day.
   Same-day posting on TikTok and Instagram (TikTok-first per the
   distribution audit), YouTube scheduled 21:00 NPT as now.
3. **Structure template for every film:** frame-0 hook → numbered sections
   shown on screen ("02 / 05") → alternatives compared side by side →
   verdict/decision card last. Our payoff already lands last; make it a
   decision rule where the topic allows.
4. **Karaoke captions.** Adopt phrase captions with the active word
   highlighted in the shared `Captions` component. This also fixes the
   fragment captions found in the ShortObj review. Shared-infra change —
   needs its own approved phase, not a per-short patch.
5. **Section-counter labels.** Add "01 / 04 · MEMORY"-style eyebrows to
   scenes. Cheap, no component change risk beyond `Label` props.
6. **Audio target −14 LUFS.** His −13.7 sits at YouTube's normalization
   target; ours measures −12.2. Proposal already flagged: adjust the shared
   mix recipe (`scripts/mix_short.py`) once, applies to every short.
   Voice provider stays free (edge-tts) until revenue exists; test one
   ElevenLabs free-tier render only to A/B naturalness, do not buy.
7. **Topic mix.** Roughly 70% quirk hooks (retention-proven) / 30% searchable
   comparisons (discovery). Judge weekly by TikTok views, not YouTube
   day-one batches.
8. **Titles.** Comparison format gets "X vs Y: which wins in 2026?" with one
   emoji. Quirk format keeps contradiction-as-question. No title names the
   concept neither way.

## Not adopted

- His 1.5/day volume on day one — we batch to 1/day first; volume without
  the topic filter just makes more 7-view uploads.
- Mascot character — our HUD/rail branding already plays that role.
- Paid TTS — $0 constraint stands.

## First three comparison builds (order)

1. JavaScript vs TypeScript — same code, one extra compiler (fits pipeline).
2. SQL vs NoSQL — where each answer lives.
3. REST vs GraphQL — who chooses the shape.
