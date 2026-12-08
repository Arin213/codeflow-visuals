# YouTube posting slot

**21:00 NPT** (15:15 UTC), every short, from Dec 8 2026.

Why: the last 40 uploads of WebDevSimplified land at 21:00 NPT 28 times out of 40;
developedbyed at 21:00; Fireship and beyondfireship at 23:00. All four sit in
21:00-23:00 NPT = 15:15-17:15 UTC, which is US morning and UK afternoon.

Own data agrees weakly: every video over 100 views published at 20:00 NPT, one hour
earlier. Moving to 21:00 puts the upload inside the peer window without abandoning
the hour that worked.

Caveat: the same 20:00 hour produced 1,104 views for the sort short and 3 for the
== short. The slot is not what decides. Hook first, slot second.

## Setting it

`publishAt` must be UTC: 21:00 NPT = **15:15:00Z** the same calendar day.

```bash
python scripts/upload_<name>.py     # publish_at "2026-12-DD T15:15:00Z"
```

To move an already-scheduled video, `videos.update` with `part=status` and
`{"privacyStatus": "private", "publishAt": "...T15:15:00Z"}`.
