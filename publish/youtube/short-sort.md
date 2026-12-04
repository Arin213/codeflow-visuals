# Short 5 — `.sort()` (scheduled)

**Video:** `K-EDL7WiDsQ` · **publishAt:** 2026-12-06T14:15:00Z (Sun 20:00 NPT)
**File:** `out/short-sort.mp4` · 27.2 s · 1080×1920 · 30 fps · rms −16.5 dBFS · peak 0.709
**Composition:** `ShortSort` · `n = 08 · 02` · gold `#F5B942`

## Title
```
Why JavaScript sorts 10 before 2 (and how to fix it)
```

## Description
```
[10, 9, 1].sort() gives [1, 10, 9]. Nothing is broken: with no comparator, sort() converts every element to a string and compares characters. "10" starts with 1, so it lands before "9".

The fix is one argument: .sort(function (a, b) { return a - b; })

More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc

#javascript #webdev #arrays #shorts
```

## Tags
`javascript`, `sort`, `arrays`, `javascript interview`, `webdev`, `shorts`

## Rules that applied
- No thumbnail (Shorts ignore it in the feed).
- Not added to the `JavaScript Visualized` playlist — shorts never join it.
- Description must not contain `<` or `>`; the first upload attempt was rejected with
  `invalidDescription` because of the arrow in `.sort((a, b) => a - b)`. Written out as
  `function (a, b) { return a - b; }` instead.

## Pinned comment (post from Studio after it goes live)
```
The fix is one argument: .sort((a, b) => a - b). Without it, sort() compares strings. What else in JavaScript quietly converts before it compares?
```

## Meta
Hosted copy `docs/assets/short-sort.mp4`; `scripts/meta_post.py sort` posts to IG + FB.
Scheduled Dec 6 20:00 NPT, one hour after the YouTube slot.
