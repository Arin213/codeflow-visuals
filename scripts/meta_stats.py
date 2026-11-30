"""Meta (Instagram + Facebook Page) performance readout.

Token file: C:\\Users\\lim\\.meta-mcp\\token.json  (never committed)
  {
    "app_id":     "1234567890",
    "app_secret": "abcdef...",
    "user_token": "EAAG..."        <- short-lived token from Graph API Explorer
  }

First run exchanges user_token for a ~60-day token and writes it back as
"long_token". Later runs reuse it until it expires (then re-paste from the
Explorer and delete the "long_token" key).

Usage:
  python scripts\\meta_stats.py            # last 20 IG posts + page posts
  python scripts\\meta_stats.py --pages    # just list pages / IG accounts
"""

import json
import os
import sys

import requests

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

GRAPH = "https://graph.facebook.com/v21.0"
TOKEN_FILE = os.path.join(os.path.expanduser("~"), ".meta-mcp", "token.json")


def load():
    if not os.path.exists(TOKEN_FILE):
        sys.exit(f"no token file at {TOKEN_FILE}")
    with open(TOKEN_FILE, encoding="utf-8") as f:
        return json.load(f)


def save(cfg):
    with open(TOKEN_FILE, "w", encoding="utf-8") as f:
        json.dump(cfg, f, indent=2)
    try:
        os.chmod(TOKEN_FILE, 0o600)
    except OSError:
        pass


def long_lived(cfg):
    if cfg.get("long_token"):
        return cfg["long_token"]
    r = requests.get(
        f"{GRAPH}/oauth/access_token",
        params={
            "grant_type": "fb_exchange_token",
            "client_id": cfg["app_id"],
            "client_secret": cfg["app_secret"],
            "fb_exchange_token": cfg["user_token"],
        },
        timeout=30,
    )
    if r.status_code != 200:
        sys.exit(f"token exchange failed {r.status_code}: {r.text[:300]}")
    tok = r.json()["access_token"]
    cfg["long_token"] = tok
    save(cfg)
    return tok


def get(path, token, **params):
    params["access_token"] = token
    r = requests.get(f"{GRAPH}/{path}", params=params, timeout=60)
    if r.status_code != 200:
        return {"_error": r.json().get("error", {}).get("message", r.text[:200])}
    return r.json()


def pages(token):
    data = get("me/accounts", token, fields="id,name,access_token,instagram_business_account")
    out = []
    for p in data.get("data", []):
        ig = p.get("instagram_business_account") or {}
        out.append(
            {
                "page_id": p["id"],
                "page_name": p["name"],
                "page_token": p.get("access_token"),
                "ig_id": ig.get("id"),
            }
        )
    if not out:
        print("no pages returned:", json.dumps(data)[:300])
    return out


def ig_posts(ig_id, token, limit=20):
    m = get(f"{ig_id}/media", token, fields="id,caption,media_type,timestamp,permalink", limit=limit)
    rows = []
    for p in m.get("data", []):
        ins = get(
            f"{p['id']}/insights",
            token,
            metric="reach,views,likes,comments,saved,shares",
            period="lifetime",
        )
        kv = {}
        for item in ins.get("data", []):
            vals = item.get("values") or [{}]
            kv[item.get("name")] = vals[0].get("value")
        rows.append(
            {
                "when": p.get("timestamp", "")[:10],
                "type": p.get("media_type", ""),
                "caption": (p.get("caption") or "")[:46].replace("\n", " "),
                "reach": kv.get("reach"),
                "views": kv.get("views"),
                "likes": kv.get("likes"),
                "comments": kv.get("comments"),
                "saves": kv.get("saved"),
                "shares": kv.get("shares"),
                "url": p.get("permalink", ""),
            }
        )
    return rows


def page_summary(page_id, token, days=7):
    """Page-level totals. Per-video insights are not exposed for Page reels."""
    out = {}
    for metric in (
        "page_media_view",
        "page_total_media_view_unique",
        "page_video_views",
        "page_post_engagements",
    ):
        r = get(f"{page_id}/insights", token, metric=metric, period="day")
        vals = []
        for item in r.get("data", []):
            vals += [v.get("value", 0) for v in item.get("values", [])]
        out[metric] = sum(vals[-days:]) if vals else None
    return out


def page_reels(page_id, token, limit=20):
    r = get(f"{page_id}/video_reels", token, fields="id,description,created_time", limit=limit)
    rows = []
    for p in r.get("data", []):
        rows.append(
            {
                "when": p.get("created_time", "")[:10],
                "description": (p.get("description") or p["id"])[:52].replace("\n", " "),
            }
        )
    return rows


def table(rows, cols):
    if not rows:
        print("  (nothing returned)")
        return
    widths = {c: max(len(c), *(len(str(r.get(c) or "-")) for r in rows)) for c in cols}
    print("  " + "  ".join(c.ljust(widths[c]) for c in cols))
    for r in rows:
        print("  " + "  ".join(str(r.get(c) or "-").ljust(widths[c]) for c in cols))


def main():
    cfg = load()
    tok = long_lived(cfg)
    ps = pages(tok)
    if not ps:
        return
    for p in ps:
        print(f"\nPAGE  {p['page_name']}  ({p['page_id']})   IG: {p['ig_id'] or '-'}")
        if "--pages" in sys.argv:
            continue
        ptok = p["page_token"] or tok
        if p["ig_id"]:
            print("\n  INSTAGRAM")
            table(ig_posts(p["ig_id"], ptok), ["when", "type", "reach", "views", "likes", "comments", "saves", "caption"])
        s = page_summary(p["page_id"], ptok)
        print("\n  FACEBOOK (last 7 days)")
        for k, v in s.items():
            print(f"  {k.replace('page_', ''):<26} {v if v is not None else '-'}")
        print("\n  FACEBOOK REELS")
        table(page_reels(p["page_id"], ptok), ["when", "description"])


if __name__ == "__main__":
    main()
