"""Pull per-video YouTube Analytics: impressions, CTR, views, retention.

Needs the token written by scripts/yt_auth.py. Read-only.

Run:  python scripts/yt_stats.py            # last 28 days
      python scripts/yt_stats.py 7          # last 7 days
"""
import json
import os
import sys

import requests

sys.stdout.reconfigure(encoding="utf-8")

STORE = os.path.expanduser("~/.yt-analytics")
TOKEN = os.path.join(STORE, "token.json")
KEYS = os.path.expanduser("~/.gmail-mcp/gcp-oauth.keys.json")
API = "https://youtubeanalytics.googleapis.com/v2/reports"

TITLES = {
    "zvI1QV5qZVY": "V1",
    "wq9-W6cMELU": "V2",
    "0aEnqr6I6uo": "V3",
    "OoQ-hGPAoIA": "V4 Evolution of Async",
    "0AohAgrgf8M": "V5 Scope & Closures",
    "4wUxK93XlNg": "V6 useState",
    "a2ZpNSzRPag": "CTA short",
    "XX95JpDB1Yg": "V5 short",
    "wragegmG_GM": "Callback Hell 100s",
    "xeaWkMXDYK8": "Callbacks short",
}


def access_token():
    tok = json.load(open(TOKEN, encoding="utf-8"))
    cid, secret = (lambda d: (d["client_id"], d["client_secret"]))(
        json.load(open(KEYS, encoding="utf-8"))["installed"]
    )
    r = requests.post("https://oauth2.googleapis.com/token", data={
        "client_id": cid,
        "client_secret": secret,
        "refresh_token": tok["refresh_token"],
        "grant_type": "refresh_token",
    }, timeout=30)
    if r.status_code != 200:
        raise SystemExit(
            "Token refresh failed (%s). The 7-day Testing limit likely expired — "
            "run: python scripts/yt_auth.py\n%s" % (r.status_code, r.text[:300])
        )
    return r.json()["access_token"]


def report(token, start, end, metrics, sort="-views", max_results=50):
    r = requests.get(API, headers={"Authorization": "Bearer " + token}, params={
        "ids": "channel==MINE",
        "startDate": start,
        "endDate": end,
        "metrics": metrics,
        "dimensions": "video",
        "sort": sort,
        "maxResults": max_results,
    }, timeout=30)
    if r.status_code != 200:
        return None, r.text[:300]
    return r.json(), None


def main():
    days = int(sys.argv[1]) if len(sys.argv) > 1 else 28
    import datetime
    end = datetime.date.today() - datetime.timedelta(days=1)
    start = end - datetime.timedelta(days=days - 1)
    token = access_token()

    base = "views,averageViewDuration,averageViewPercentage,estimatedMinutesWatched"
    data, err = report(token, start, end, base)
    if err:
        raise SystemExit("Analytics API error: " + err)

    rows = data.get("rows", [])
    cols = [c["name"] for c in data.get("columnHeaders", [])]
    idx = {c: i for i, c in enumerate(cols)}

    print(f"{start} .. {end}  ({days} days)\n")
    print(f"{'video':28} {'views':>6} {'avgView':>8} {'retained':>9} {'minutes':>8}")
    for row in rows:
        vid = row[idx["video"]]
        name = TITLES.get(vid, vid)
        avd = row[idx["averageViewDuration"]] or 0
        pct = row[idx["averageViewPercentage"]] or 0
        print(f"{name:28} {row[idx['views']]:>6} {avd:>7.0f}s {pct:>8.1f}% {row[idx['estimatedMinutesWatched']]:>8.0f}")

    # impressions and impressionClickThroughRate are NOT in the YouTube
    # Analytics API (Studio-only), so there is nothing more to query here.
    print("\nimpressions / CTR: Studio only - Analytics API does not expose them.")


if __name__ == "__main__":
    main()
