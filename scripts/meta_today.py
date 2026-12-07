"""Pick the Meta posts that are due right now, for the GitHub Actions job.

scripts/meta-schedule.json holds one entry per post:

    { "at": "2026-12-08T07:45", "args": ["ig", "remove"] }

`at` is Asia/Kathmandu local time. The workflow runs every 30 minutes, so an
entry fires on the first tick at or after `at`, once. Fired entries are
recorded in scripts/meta-fired.json, which the workflow commits back, so a
retry or a second tick never double-posts.

A manual dispatch overrides everything: MANUAL="ig eq;fb eq" posts immediately.
"""
import json
import os
from datetime import datetime, timedelta, timezone

NPT = timezone(timedelta(hours=5, minutes=45))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEDULE = os.path.join(ROOT, "scripts", "meta-schedule.json")
FIRED = os.path.join(ROOT, "scripts", "meta-fired.json")
GRACE_MIN = 90


def key(entry: dict) -> str:
    return entry["at"] + "|" + " ".join(entry["args"])


def main() -> None:
    manual = (os.environ.get("MANUAL") or "").strip()
    if manual:
        out, ids = manual.replace(",", ";"), ""
    else:
        raw = os.environ.get("NOW")
        now = datetime.fromisoformat(raw).replace(tzinfo=NPT) if raw else datetime.now(NPT)
        fired = set(json.load(open(FIRED, encoding="utf-8"))) if os.path.exists(FIRED) else set()
        due = []
        for e in json.load(open(SCHEDULE, encoding="utf-8")):
            at = datetime.fromisoformat(e["at"]).replace(tzinfo=NPT)
            if now < at or now - at > timedelta(minutes=GRACE_MIN):
                continue
            if key(e) in fired:
                continue
            due.append(e)
        out = ";".join(" ".join(e["args"]) for e in due)
        ids = ";".join(key(e) for e in due)
        print(f"now={now.isoformat()} due={len(due)}")

    path = os.environ.get("GITHUB_OUTPUT")
    lines = f"args={out}\nids={ids}\n"
    if path:
        with open(path, "a", encoding="utf-8") as f:
            f.write(lines)
    else:
        print(lines, end="")


if __name__ == "__main__":
    main()
