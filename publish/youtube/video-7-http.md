# Video #7 — How an HTTP Request Travels (5:29, 9878 frames)

The networking film. The question the whole channel has been circling:
you press Enter, the page appears — what actually happened in the
350ms between? Told as nine stages on the "Deep Current" stage, one
request followed from URL to pixels.

Runtime: 329.28s rendered. 134 sentences. **Every chapter below is
generated from the measured sentence timeline**
(`src/videos/video-7-http/timing.ts`, silence-snapped), not eyeballed —
the old draft of this file was built on a 6:52 cut that no longer
exists, which is why its chapters were all wrong.

## Title (primary)

```
How an HTTP Request Travels — Every Step From URL to Pixels
```

## Title (A/B alternative)

```
What Happens When You Press Enter? The Whole HTTP Journey, Visualized
```

## Description

```
You type a URL. The page appears. In between: nine stages, a few
hundred milliseconds, and about six things that can each make you wait.

This is one request, followed the whole way — DNS, the TCP handshake,
TLS, the HTTP request itself, an Express handler, a SQL query, the
response, and the browser turning bytes into pixels. Animated, no
hand-waving, no "and then magic happens".

What you'll actually learn:
① Why your browser can't use a name — and what DNS hands back instead
② The three-way handshake, and why two of those messages cross the
   network before a single byte of the site moves
③ What TLS protects (your password) and what it doesn't (that the
   server is telling the truth about its content)
④ Why the browser never talks to the database directly — and what
   breaks when someone lets it
⑤ Where page-load milliseconds actually go, and why a fast connection
   can't save a slow query

Chapters:
0:00 The journey
0:13 The URL: protocol, domain, path
0:34 DNS: names into addresses
1:04 TCP: the three-way handshake
1:31 TLS: encrypt, then trust
1:44 The HTTP request
2:10 The server: route, handler, logic
2:21 The database: rows out, JSON back
2:37 Why the browser never talks to the database
2:49 The response: status, headers, body
3:15 Rendering: bytes into pixels
3:38 Round trips: where the milliseconds go
4:04 The page-load budget
4:16 Case A: the slow database
4:31 Case B: the distant user
4:47 The whole pipeline
5:01 Check yourself
5:21 What to take away

The nine stages, in order:
BROWSER → DNS → TCP → TLS → REQUEST → SERVER → DATABASE → RESPONSE → RENDER

► Watch next: "Why useState Remembers — When Your Function Forgets"
  https://youtu.be/4wUxK93XlNg

► Previous: "The Evolution of Async JavaScript"
  https://youtu.be/OoQ-hGPAoIA

► Playlist: JavaScript Visualized — the whole series in order.

🛠 The word-sync kit — the template these films are animated with:
   https://dodo.pe/k4d6oqur6i

► CodeFlow Visuals — complex code, clear visuals.
   Need a technical explainer for your product or course?
   That is literally what we make: animated, narrated, word-synced.

#javascript #webdev #http #dns #networking #frontend
```

## Tags

```
http request, what happens when you type a url, dns explained, tcp handshake, tls explained, three way handshake, http status codes, http headers, round trip time, latency explained, cdn explained, web fundamentals, networking for developers, javascript visualized, page load time, backend explained, sql query, express js, how the web works, technical explainer
```

## Thumbnail

`publish/youtube/thumbnails/thumb-video-7.png` (1280×720, composition
`ThumbHttp`). Series paper style, reads at 320px: **HTTP → DNS** across
the frame. Left: `example.com` scrap with the red "no address!" badge.
Arrow labelled "asks DNS". Right: `93.184.216.34` / `~30 ms` scrap with
the green "the address!" badge. Kicker "the web, in slow motion",
tagline "nine stages. about 400 milliseconds."

## Audio

Voice + BGM ship as ONE pre-mixed WAV (`public/video7-mix.wav`):
bed sits **11.1 dB** under voice (V6 was 12 — this one is hotter still),
+3 dB pre-amplified through a soft-knee limiter to cancel Remotion's
fixed 0.707 `<Audio>` attenuation. Verified from the rendered MP4:
**−19.0 dBFS, peak 0.705**, and uniform across every 30s window
(−18.6 … −19.3, no dead zones). Bed: Dm–Bb–F–C at 96 BPM.

## Pinned comment (publish day)

```
Quick quiz from the film — on a FIRST visit to a site, which stage
could the browser skip?

1) DNS lookup
2) TCP handshake
3) Both
4) Neither

(The film answers it around 5:01.)
```

## Second pinned comment (store, keep it separate)

```
The template I animate these with — word-synced captions measured from
the audio, one timeline → film + verticals:
https://dodo.pe/k4d6oqur6i
```

Do not merge these into one comment. The quiz earns replies; the store
link in the same comment reads as an ad and kills them.

## Shorts from this film — publish AFTER the long-form

Three purpose-built verticals, NOT re-cuts of the film timeline (the
film is narrated in a different voice; the shorts carry their own
timings). All 1080×1920, captions burned in.

| Order | File | Length | Topic | Hook |
|---|---|---|---|---|
| 1 | `out/short-dns.mp4` | 33.0s | DNS is a phone book | "Your browser has no idea where that is" |
| 2 | `out/short-tcp.mp4` | 33.3s | 3 messages before anything loads | "Three messages before anything loads" |
| 3 | `out/short-latency.mp4` | 40.8s | fast internet, slow page | "Fast internet, slow page" |

- **Slot: 20:00 NPT.** The Nov 24 TikTok A/B was decisive — 8 PM got
  100+ views, 17:45 got 29 and 17. Hold 20:00 for all three.
- Pin each one by its TOPIC, never by C-number, format:
  `Full video: <URL> — <hook line>`
- TikTok: Duets/Stitch ON, downloads OFF, **no links in captions**.
- Shorts never join the "JavaScript Visualized" playlist (long-form
  curation only).
- Publish on three consecutive days, not all at once.

## Scheduling notes

- **Published via YouTube Data API (Nov 30).** Video ID **`ksxESx1gDZ4`**
  (`https://youtu.be/ksxESx1gDZ4`), uploaded private with
  `publishAt 2026-11-30T13:15:00Z` = **19:00 NPT, Mon Nov 30**. Custom
  thumbnail set, added to playlist `PLB04dUwlHGBc` (JavaScript Visualized),
  `categoryId 27` (Education), `defaultLanguage`/`defaultAudioLanguage` `en`,
  `selfDeclaredMadeForKids false`, 20 tags.
- **Still manual (no API endpoint):** pinning the two comments and the
  end screen (V6 `4wUxK93XlNg` + Subscribe + playlist, last 20s).
- Upload: `out/video7.mp4` (329.28s, 25.9 MB) + the thumbnail above.
- On publish: add to playlist "JavaScript Visualized"; end screens
  V6 → V7 and V7 → V6 + playlist; wire landing card #7 in
  `docs/index.html`; pin the quiz comment, then the store comment.
- Then commit/push the publish copy + thumbnail.

## Verified against the render

- Duration 329.28s · 1920×1080 · 30fps · 25,906,553 bytes
- Audio −19.0 dBFS · peak 0.705 · bed −11.1 dB under voice
- Chapters start at the measured sentence boundaries listed above
- Typecheck clean; `ThumbHttp` renders at 1280×720
