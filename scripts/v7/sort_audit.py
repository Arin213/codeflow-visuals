"""Why did sort get 1,205 views and everything after it 7-26?

Two questions, one script:
  1. Where did each video's views come from (insightTrafficSourceType)?
  2. Is each recent upload eligible for the Shorts feed (duration, aspect)?

Read-only. Run:  python scripts/v7/sort_audit.py
"""
import json
import sys

import requests

sys.path.insert(0, "scripts")
sys.stdout.reconfigure(encoding="utf-8")

from yt_stats import access_token  # noqa: E402
from upload_v7_shorts import token as yt_data_token  # noqa: E402

API = "https://youtubeanalytics.googleapis.com/v2/reports"
START = "2026-11-01"
END = "2026-12-11"

VIDS = [
    ("sort", "K-EDL7WiDsQ"),
    ("TCP", "LCy01oxZsuQ"),
    ("DNS", "QthAFuCAQm4"),
    ("hoist", "0Za1Ap48G9o"),
    ("latency", "yNe0aJapRr8"),
    ("==", "A8_10WdEc0o"),
    ("delete", "14aEZwfq5vc"),
    ("toFixed2", "EPS7ssbCars"),
    ("V7", "ksxESx1gDZ4"),
]


def report(tok, vids, dims, metrics="views"):
    r = requests.get(API, params={
        "ids": "channel==MINE",
        "startDate": START,
        "endDate": END,
        "metrics": metrics,
        "dimensions": dims,
        "filters": "video==" + ",".join(vids),
        "sort": "-views",
        "maxResults": 200,
        "access_token": tok,
    })
    j = r.json()
    if "error" in j:
        print("ERR", j["error"].get("message", "")[:200])
        return []
    return j.get("rows", [])


def main():
    at = access_token()
    names = {v: n for n, v in VIDS}

    print("== traffic sources, per video ==")
    rows = report(at, [v for _, v in VIDS], "video,insightTrafficSourceType")
    agg = {}
    for vid, src, views in rows:
        agg.setdefault(vid, []).append((src, int(views)))
    for _, vid in VIDS:
        parts = sorted(agg.get(vid, []), key=lambda x: -x[1])
        tot = sum(v for _, v in parts) or 1
        line = "  ".join("%s %d%%" % (s.replace("YT_", ""), round(100 * v / tot)) for s, v in parts[:5])
        print("%-9s %-11s %s" % (names[vid], vid, line or "(no rows)"))

    print()
    print("== duration + aspect (Shorts eligibility) ==")
    dt = yt_data_token()
    v = requests.get("https://www.googleapis.com/youtube/v3/videos", params={
        "part": "contentDetails,snippet,status", "id": ",".join(v for _, v in VIDS),
        "access_token": dt}).json()
    for item in v.get("items", []):
        cd = item["contentDetails"]
        print("%-9s %-11s %-8s %s" % (names[item["id"]], item["id"],
                                      cd.get("duration"), item["status"]["privacyStatus"]))


if __name__ == "__main__":
    main()
