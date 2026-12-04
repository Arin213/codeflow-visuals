"""Upload the three V7 verticals as YouTube Shorts on a schedule.

Reads the channel token from ~/.yt-analytics/token.json, uploads each file
as private with a publishAt time, then sets its thumbnail.
"""

import json
import os
import sys
import time

import requests

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOKEN = os.path.join(os.path.expanduser("~"), ".yt-analytics", "token.json")
KEYS = os.path.join(os.path.expanduser("~"), ".gmail-mcp", "gcp-oauth.keys.json")

FILM = "https://youtu.be/ksxESx1gDZ4"

SHORTS = [
    {
        "file": "out/short-dns.mp4",
        "thumb": "src/videos/video-7-shorts/thumb-dns.png",
        "title": "Your browser has no idea where that site lives",
        "desc": (
            "You type a name. The browser needs a number. DNS is the translator.\n\n"
            "Full film - How an HTTP Request Travels: " + FILM + "\n\n"
            "#javascript #webdev #dns #shorts"
        ),
        "tags": ["dns", "javascript", "web development", "http", "shorts"],
        "publish_at": "2026-12-02T14:15:00Z",  # 20:00 NPT
    },
    {
        "file": "out/short-tcp.mp4",
        "thumb": "src/videos/video-7-shorts/thumb-tcp.png",
        "title": "Three messages before anything loads",
        "desc": (
            "SYN, SYN-ACK, ACK. That is the handshake, and it happens before a single byte of the page moves.\n\n"
            "Full film - How an HTTP Request Travels: " + FILM + "\n\n"
            "#javascript #webdev #tcp #shorts"
        ),
        "tags": ["tcp", "tls", "javascript", "http", "shorts"],
        "publish_at": "2026-12-03T14:15:00Z",
    },
    {
        "file": "out/short-latency.mp4",
        "thumb": "src/videos/video-7-shorts/thumb-latency.png",
        "title": "Your internet is fast. Your page is slow.",
        "desc": (
            "Bandwidth is how much data fits through the pipe. Latency is how long the pipe is.\n\n"
            "Full film - How an HTTP Request Travels: " + FILM + "\n\n"
            "#javascript #webdev #performance #shorts"
        ),
        "tags": ["latency", "cdn", "performance", "javascript", "shorts"],
        "publish_at": "2026-12-04T14:15:00Z",
    },
]


def token():
    k = json.load(open(KEYS, encoding="utf-8"))["installed"]
    t = json.load(open(TOKEN, encoding="utf-8"))
    r = requests.post(
        "https://oauth2.googleapis.com/token",
        data={
            "client_id": k["client_id"],
            "client_secret": k["client_secret"],
            "refresh_token": t["refresh_token"],
            "grant_type": "refresh_token",
        },
        timeout=30,
    )
    return r.json()["access_token"]


def upload(at, item):
    path = os.path.join(ROOT, item["file"])
    size = os.path.getsize(path)
    body = {
        "snippet": {
            "title": item["title"],
            "description": item["desc"],
            "tags": item["tags"],
            "categoryId": "27",
            "defaultLanguage": "en",
            "defaultAudioLanguage": "en",
        },
        "status": {
            "privacyStatus": "private",
            "publishAt": item["publish_at"],
            "selfDeclaredMadeForKids": False,
        },
    }
    h = {
        "Authorization": f"Bearer {at}",
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Length": str(size),
        "X-Upload-Content-Type": "video/mp4",
    }
    r = requests.post(
        "https://www.googleapis.com/upload/youtube/v3/videos",
        params={"part": "snippet,status", "uploadType": "resumable"},
        headers=h,
        data=json.dumps(body),
        timeout=60,
    )
    print("init", r.status_code)
    url = r.headers["Location"]
    with open(path, "rb") as f:
        up = requests.put(url, headers={"Content-Type": "video/mp4"}, data=f, timeout=900)
    print("upload", up.status_code)
    if up.status_code not in (200, 201):
        print(up.text[:400])
        return None
    vid = up.json()["id"]
    print(f"VIDEO {vid} | {item['publish_at']} | {item['title']}")

    tp = os.path.join(ROOT, item["thumb"]) if item.get("thumb") else ""
    if tp and os.path.exists(tp):
        t = requests.post(
            "https://www.googleapis.com/upload/youtube/v3/thumbnails/set",
            params={"videoId": vid},
            headers={"Authorization": f"Bearer {at}"},
            files={"file": ("thumb.png", open(tp, "rb"), "image/png")},
            timeout=180,
        )
        print("thumb", t.status_code)
    else:
        print("thumb SKIP (no file)", tp)
    return vid


def main():
    at = token()
    for item in SHORTS:
        if not os.path.exists(os.path.join(ROOT, item["file"])):
            print("MISSING", item["file"])
            continue
        upload(at, item)
        time.sleep(2)
    print("DONE")


if __name__ == "__main__":
    main()
