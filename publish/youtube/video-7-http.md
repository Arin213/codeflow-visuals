# Video #7 — "How an HTTP Request Travels" — upload copy

Duration: 6:52 (411.5s) · Audio: −15.7 dBFS mix → −18 dBFS target in MP4 · Bed: Dm-Bb-F-C @96bpm, 11 dB under voice (bed-ratio 0.28)

## Title (A/B)

- A: How an HTTP Request Travels — Every Step From URL to Pixels
- B: What Happens When You Press Enter? (The Full HTTP Journey)

## Description

```
You type a URL and the page appears. But between the keypress and the pixels: DNS, a TCP handshake, TLS, an HTTP request, a backend, a database, a response, and a render pipeline — nine stages, a few hundred milliseconds.

In this film we slow the whole journey down and follow one request, stage by stage, with animated diagrams: the three-way handshake, what TLS actually protects, why the browser never talks to the database, where page-load milliseconds actually go, and the two classic slowdowns (slow queries and distant servers).

Chapters:
0:00 The journey
0:15 The URL: protocol, domain, path
0:43 DNS: names into addresses
1:20 TCP: the three-way handshake
1:52 TLS: encrypt, then trust
2:14 The HTTP request
2:46 The server: route, handler, logic
3:00 The database: rows out, JSON back
3:20 Why the browser never talks to the database
3:37 The response: status, headers, body
4:08 Rendering: bytes into pixels
4:35 Round trips: where the milliseconds go
5:06 The page-load budget
5:20 Case A: the slow database
5:40 Case B: the distant user
5:58 The whole pipeline
6:16 Check yourself

🛠 The word-sync kit (the template I animate these with):
https://dodo.pe/k4d6oqur6i

Previous in the series:
• Why useState Remembers → https://youtu.be/4wUxK93XlNg
• Evolution of Async JavaScript → https://youtu.be/OoQ-hGPAoIA

#javascript #webdev #networking #http #dns #frontend
```

## Tags

http request, what happens when you type a url, dns explained, tcp handshake, tls explained, http status codes, round trip time, latency, cdn, web fundamentals, javascript visualized, networking for developers, backend, database, page load time

## Pinned comment (publish day)

```
Quick quiz — which stage is NOT optional on a first visit?

1) DNS lookup
2) TCP handshake
3) Both are skippable
4) Neither is skippable

Full kit (make films like this): https://dodo.pe/k4d6oqur6i
```

## Shorts from this film (publish AFTER the long-form)

- Hook cut: 0:00–0:15 + URL anatomy tail ("the URL is three questions")
- Handshake cut: 1:20–1:52 (SYN / SYN-ACK / ACK is self-contained)
- Slow-DB cut: 5:20–5:47 ("a fast network cannot save a slow query")
