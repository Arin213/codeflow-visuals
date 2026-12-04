"""Publish client/launch/devto.md to dev.to. Key from env DEVTO_KEY."""
import json
import os
import sys
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, "client", "launch", "devto.md")

raw = open(SRC, encoding="utf-8").read()
body = raw.split("\n---\n", 1)[1].lstrip("\n")
lines = body.splitlines()
title = lines[0].lstrip("# ").strip()
body_md = "\n".join(lines[1:]).lstrip("\n")

payload = {
    "article": {
        "title": title,
        "body_markdown": body_md,
        "published": True,
        "tags": ["javascript", "remotion", "video", "productivity"],
        "main_image": "https://arin213.github.io/codeflow-visuals/assets/devto-cover.png",
    }
}

req = urllib.request.Request(
    "https://dev.to/api/articles",
    data=json.dumps(payload).encode("utf-8"),
    headers={
        "api-key": os.environ["DEVTO_KEY"],
        "Content-Type": "application/json",
        "Accept": "application/vnd.forem.api-v1+json",
        "User-Agent": "curl/8.5.0",
    },
    method="POST",
)
try:
    with urllib.request.urlopen(req, timeout=60) as r:
        out = json.loads(r.read().decode("utf-8"))
    print("id", out.get("id"))
    print("url", out.get("url"))
    print("published", out.get("published"), "title", out.get("title"))
    print("tags", out.get("tags"), "cover", out.get("cover_image"))
except urllib.error.HTTPError as e:
    print("HTTP", e.code, e.read().decode("utf-8")[:600])
    sys.exit(1)
