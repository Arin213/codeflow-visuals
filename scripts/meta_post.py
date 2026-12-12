"""Publish CodeFlow shorts to Instagram Reels and Facebook Reels.

Instagram pulls the video from a public URL, so the mp4 must already be served
by GitHub Pages under docs/assets/ (repo -> www.arin213.github.io).

Token file: C:\\Users\\lim\\.meta-mcp\\token.json (never committed)
  { "app_id", "app_secret", "user_token", "long_token" }

Usage:
  python scripts\\meta_post.py status          # ids + token reach
  python scripts\\meta_post.py stats           # IG reach per reel + FB page 28d
  python scripts\\meta_post.py ig dns          # publish now
  python scripts\\meta_post.py ig dns --test   # build the container, do NOT publish
  python scripts\\meta_post.py fb dns
  python scripts\\meta_post.py ig all          # every short, in order

Instagram containers expire after 24 h, so --test is safe to leave behind.
"""

import json
import os
import sys
import time
from datetime import datetime, timedelta, timezone

import requests

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

GRAPH = "https://graph.facebook.com/v21.0"
TOKEN_FILE = os.path.join(os.path.expanduser("~"), ".meta-mcp", "token.json")
BASE = "https://arin213.github.io/codeflow-visuals/assets"

PAGE_ID = "1416609171540032"
IG_ID = "17841429024289872"

SHORTS = {
    "dns": {
        "file": "short-dns.mp4",
        "ig": (
            "You type a name. The browser needs a number. DNS is the translator.\n\n"
            "Full film - How an HTTP Request Travels (link in bio)\n\n"
            "#javascript #webdev #dns #coding #learnjavascript"
        ),
        "fb": (
            "You type a name. The browser needs a number. DNS is the translator.\n\n"
            "Full film: https://youtu.be/ksxESx1gDZ4"
        ),
    },
    "tcp": {
        "file": "short-tcp.mp4",
        "ig": (
            "SYN, SYN-ACK, ACK. Three messages before a single byte of the page moves.\n\n"
            "#javascript #webdev #tcp #coding #learnjavascript"
        ),
        "fb": (
            "SYN, SYN-ACK, ACK. Three messages before a single byte of the page moves.\n\n"
            "Full film: https://youtu.be/ksxESx1gDZ4"
        ),
    },
    "latency": {
        "file": "short-latency.mp4",
        "ig": (
            "Your internet is fast. Your page is slow. Bandwidth is how wide the pipe is; "
            "latency is how long it is.\n\n"
            "#javascript #webdev #performance #coding #learnjavascript"
        ),
        "fb": (
            "Your internet is fast. Your page is slow. Bandwidth is how wide the pipe is; "
            "latency is how long it is.\n\n"
            "Full film: https://youtu.be/ksxESx1gDZ4"
        ),
    },
    "hoist": {
        "file": "short-hoist.mp4",
        "ig": (
            "Three lines that look identical, three different answers. Only the name moves "
            "to the top of the scope - the value stays behind.\n\n"
            "#javascript #webdev #hoisting #coding #interviewprep"
        ),
        "fb": (
            "Three lines that look identical, three different answers. Hoisting, and the "
            "temporal dead zone, in 35 seconds.\n\n"
            "https://youtu.be/0Za1Ap48G9o"
        ),
    },
    "sort": {
        "file": "short-sort.mp4",
        "ig": (
            "This sorts wrong. And it is not a bug - sort() compares text, not numbers.\n\n"
            "#javascript #webdev #arrays #coding #learnjavascript"
        ),
        "fb": (
            "Ten, nine, one goes in. One, ten, nine comes out. sort() turns every number "
            "into text first.\n\n"
            "https://youtu.be/K-EDL7WiDsQ"
        ),
    },
    "eq": {
        "file": "short-eq.mp4",
        "ig": (
            "An empty array equals not-an-empty-array. Both sides become 0.\n\n"
            "#javascript #webdev #coding #learnjavascript #programming"
        ),
        "fb": (
            "JavaScript says an empty array is equal to not-an-empty-array. "
            "Double equals converts both sides to 0.\n\n"
            "https://youtu.be/A8_10WdEc0o"
        ),
    },
    "remove": {
        "file": "short-remove.mp4",
        "ig": (
            "Delete the middle item. Count what is left. Three.\n\n"
            "#javascript #webdev #coding #learnjavascript #programming"
        ),
        "fb": (
            "delete arr[1] empties the slot, it does not remove it. The length "
            "is still 3 and every loop skips the hole.\n\n"
            "https://youtu.be/14aEZwfq5vc"
        ),
    },
    "tofixed": {
        "file": "short-tofixed2.mp4",
        "ig": (
            "Two decimals. That is it. The answer comes back as 1.00.\n\n"
            "#javascript #webdev #coding #learnjavascript #programming"
        ),
        "fb": (
            "1.005 rounded to two decimals is 1.00, and the method is not the "
            "problem. The stored double is 1.00499999999999989, so it rounds "
            "down. Store money as whole cents.\n\n"
            "https://youtu.be/EPS7ssbCars"
        ),
    },
    "coerce": {
        "file": "short-coerce.mp4",
        "ig": (
            "Same two values. Two operators. Two answers that disagree.\n\n"
            "#javascript #webdev #coding #learnjavascript #programming"
        ),
        "fb": (
            "1 + '1' is the string '11'. 1 - '1' is the number 0. Plus is the "
            "only operator that prefers text; every other one converts both "
            "sides to numbers first.\n\n"
            "https://youtu.be/OyMWO8K-X7M"
        ),
    },
    "nan": {
        "file": "short-nan.mp4",
        "ig": (
            "The only value in JavaScript that is not equal to itself.\n\n"
            "#javascript #webdev #coding #learnjavascript #programming"
        ),
        "fb": (
            "NaN === NaN is false. Any operation that cannot produce a number "
            "leaves a NaN behind: 0 / 0, a failed parse, a missing property. "
            "Two failures are not the same value, so the comparison never "
            "holds. typeof NaN even answers number.\n\n"
            "https://youtu.be/IZ5n0udmlrY"
        ),
    },
    "obj": {
        "file": "short-obj.mp4",
        "ig": (
            "Two objects with identical contents. Not equal.\n\n"
            "#javascript #webdev #coding #learnjavascript #programming"
        ),
        "fb": (
            "{} === {} is false, and adding the same property to both does "
            "not change it. Compare one object to itself and it becomes "
            "true. Triple equals never looks inside: an object is a "
            "reference, so every literal is a new address in memory. Same "
            "contents, two addresses, never equal. Same address twice, "
            "always equal.\n\n"
            "https://youtu.be/-JOqn12j-08"
        ),
    },
    "jsts": {
        "file": "short-jsts.mp4",
        "ig": (
            "Same code. JavaScript runs the bug, TypeScript stops it.\n\n"
            "#javascript #typescript #webdev #coding #learnjavascript"
        ),
        "fb": (
            "add(1, \"2\") returns the text \"12\" in JavaScript and stops "
            "in your editor in TypeScript. Types turn the editor into a "
            "safety net; the cost is a compile step and types to maintain. "
            "Start fast with JavaScript, scale with TypeScript.\n\n"
            "https://youtu.be/GSVuDu5CtjI"
        ),
    },
    "sql": {
        "file": "short-sql.mp4",
        "ig": (
            "Same app, two databases. One forces a shape, one adapts.\n\n"
            "#sql #nosql #database #webdev #coding"
        ),
        "fb": (
            "SQL keeps data in fixed tables and joins them in one query. "
            "NoSQL stores flexible documents fetched in one trip. Pick "
            "SQL when connections matter, NoSQL when the shape keeps "
            "changing.\n\n"
            "https://youtu.be/H1M7ske7YTI"
        ),
    },
}


def load():
    if os.environ.get("META_TOKEN"):
        return {"long_token": os.environ["META_TOKEN"]}
    with open(TOKEN_FILE, encoding="utf-8") as f:
        return json.load(f)


def user_token(cfg):
    return cfg.get("long_token") or cfg["user_token"]


def page_token(tok):
    r = requests.get(
        f"{GRAPH}/{PAGE_ID}",
        params={"fields": "access_token,name", "access_token": tok},
        timeout=30,
    ).json()
    if "access_token" not in r:
        sys.exit(f"no page token: {json.dumps(r)[:300]}")
    return r["access_token"]


def check(path, **params):
    params["access_token"] = params.pop("token")
    r = requests.post(f"{GRAPH}/{path}", data=params, timeout=120)
    j = r.json()
    if r.status_code != 200:
        sys.exit(f"POST {path} -> {r.status_code}: {json.dumps(j)[:400]}")
    return j


def ig_publish(name, tok, test_only=False):
    s = SHORTS[name]
    url = f"{BASE}/{s['file']}"
    head = requests.head(url, timeout=30)
    if head.status_code != 200:
        sys.exit(f"{url} -> {head.status_code}; push docs/assets first")
    print(f"source ok  {url}  {head.headers.get('content-length')} bytes")

    j = check(
        f"{IG_ID}/media",
        token=tok,
        media_type="REELS",
        video_url=url,
        caption=s["ig"],
        share_to_feed="true",
    )
    cid = j["id"]
    print("container", cid)

    for i in range(60):
        # graph.facebook.com drops connections now and then; retry before failing
        for attempt in range(4):
            try:
                st = requests.get(
                    f"{GRAPH}/{cid}",
                    params={"fields": "status_code,status", "access_token": tok},
                    timeout=20,
                ).json()
                break
            except requests.exceptions.RequestException as e:
                print(f"  {i * 5:>3}s retry {attempt + 1} ({type(e).__name__})")
                time.sleep(6)
        else:
            sys.exit("gave up polling the container")
        code = st.get("status_code")
        print(f"  {i * 5:>3}s {code}")
        if code == "FINISHED":
            break
        if code == "ERROR":
            sys.exit(f"container failed: {st.get('status')}")
        time.sleep(5)
    else:
        sys.exit("timed out waiting for the container")

    if test_only:
        print("TEST ONLY - container ready, not published")
        return None
    p = check(f"{IG_ID}/media_publish", token=tok, creation_id=cid)
    print("published ig", p.get("id"))
    return p.get("id")


def fb_publish(name, tok, test_only=False, scheduled_epoch=None):
    s = SHORTS[name]
    ptok = page_token(tok)
    url = f"{BASE}/{s['file']}"

    if scheduled_epoch:
        # video_reels finish rejects scheduled_publish_time ("must have a
        # scheduled time in the future" even for a correct epoch, and a
        # draft+scheduled conflict with published=false). The classic Page
        # /videos endpoint with file_url schedules reliably.
        res = check(
            f"{PAGE_ID}/videos",
            token=ptok,
            file_url=url,
            description=s["fb"],
            published="false",
            scheduled_publish_time=str(int(scheduled_epoch)),
        )
        print("scheduled fb video", res.get("id"), "->", int(scheduled_epoch))
        return res.get("id")

    start = check(f"{PAGE_ID}/video_reels", token=ptok, upload_phase="start")
    vid, upload_url = start["video_id"], start["upload_url"]
    print("fb video", vid)

    with open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs", "assets", s["file"]), "rb") as f:
        data = f.read()
    up = requests.post(
        upload_url,
        headers={"Authorization": f"OAuth {ptok}", "offset": "0", "file_size": str(len(data))},
        data=data,
        timeout=900,
    )
    print("upload", up.status_code)
    if up.status_code >= 300:
        sys.exit(f"upload failed: {up.text[:300]}")

    state = "DRAFT" if test_only else "PUBLISHED"
    fin = check(
        f"{PAGE_ID}/video_reels",
        token=ptok,
        upload_phase="finish",
        video_id=vid,
        video_state=state,
        description=s["fb"],
    )
    print("finish", json.dumps(fin)[:200], "->", state)
    return vid


def status(tok):
    r = requests.get(
        f"{GRAPH}/me/permissions", params={"access_token": tok}, timeout=30
    ).json()
    granted = sorted(p["permission"] for p in r.get("data", []) if p.get("status") == "granted")
    print("granted:", ", ".join(granted))
    print("page  ", PAGE_ID)
    print("ig    ", IG_ID)
    for k, v in SHORTS.items():
        u = f"{BASE}/{v['file']}"
        h = requests.head(u, timeout=30)
        print(f"  {k:<8} {h.status_code}  {u}")


def get(path, **params):
    params["access_token"] = params.pop("token")
    r = requests.get(f"{GRAPH}/{path}", params=params, timeout=60)
    try:
        return r.json()
    except ValueError:
        return {"raw": r.text[:300]}


def stats(tok):
    """Instagram per-reel reach plus Facebook page totals for the last 28 days."""
    acct = get(IG_ID, token=tok, fields="username,followers_count,media_count")
    print(
        f"IG @{acct.get('username')}  followers {acct.get('followers_count')}"
        f"  posts {acct.get('media_count')}"
    )
    media = get(
        f"{IG_ID}/media",
        token=tok,
        fields="id,caption,timestamp",
        limit=5,
    )
    for m in media.get("data", []):
        ins = get(
            f"{m['id']}/insights",
            token=tok,
            metric="reach,saved,shares,total_interactions",
        )
        vals = {d["name"]: d["values"][0]["value"] for d in ins.get("data", [])}
        cap = (m.get("caption") or "").replace("\n", " ")[:44]
        print(
            f"  {m['timestamp'][:16]}  reach {vals.get('reach', 0):>4}"
            f"  int {vals.get('total_interactions', 0):>2}  {cap}"
        )
    ptok = page_token(tok)
    page = get(PAGE_ID, token=ptok, fields="name")
    ins = get(
        f"{PAGE_ID}/insights",
        token=ptok,
        metric="page_media_view,page_post_engagements",
        period="days_28",
    )
    for d in ins.get("data", []):
        val = d["values"][-1]["value"] if d.get("values") else None
        print(f"FB {page.get('name')}  {d['name']} 28d: {val}")


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    cfg = load()
    tok = user_token(cfg)
    cmd = args[0]
    if cmd == "status":
        return status(tok)
    if cmd == "stats":
        return stats(tok)
    if cmd not in ("ig", "fb") or len(args) < 2:
        sys.exit(__doc__)
    names = list(SHORTS) if args[1] == "all" else [args[1]]
    test_only = "--test" in args
    scheduled_epoch = None
    if "--at" in args:
        raw = args[args.index("--at") + 1]
        npt = timezone(timedelta(hours=5, minutes=45))
        dt = datetime.strptime(raw, "%Y-%m-%d %H:%M").replace(tzinfo=npt)
        scheduled_epoch = dt.timestamp()
        print(f"scheduled for {raw} NPT (epoch {int(scheduled_epoch)})")
    for n in names:
        if n not in SHORTS:
            sys.exit(f"unknown short {n}; pick from {', '.join(SHORTS)}")
        print(f"\n=== {cmd} {n} ===")
        if cmd == "ig":
            ig_publish(n, tok, test_only)
        else:
            fb_publish(n, tok, test_only, scheduled_epoch)
        time.sleep(2)


if __name__ == "__main__":
    main()
