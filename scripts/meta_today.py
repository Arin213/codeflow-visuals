"""Pick today's Meta posts for the GitHub Actions job.

Reads scripts/meta-schedule.json, keeps entries whose date is today in NPT,
and writes `args=ig eq;fb eq` to $GITHUB_OUTPUT (empty when nothing is due).
A manual workflow dispatch overrides the file.
"""
import json
import os
from datetime import datetime, timedelta, timezone

NPT = timezone(timedelta(hours=5, minutes=45))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEDULE = os.path.join(ROOT, "scripts", "meta-schedule.json")


def main() -> None:
    manual = (os.environ.get("MANUAL") or "").strip()
    if manual:
        out = manual.replace(",", ";")
    else:
        today = datetime.now(NPT).date().isoformat()
        jobs = json.load(open(SCHEDULE, encoding="utf-8"))
        out = ";".join(" ".join(j["args"]) for j in jobs if j.get("date") == today)
        print(f"today={today} due={out or 'none'}")
    path = os.environ.get("GITHUB_OUTPUT")
    if path:
        with open(path, "a", encoding="utf-8") as f:
            f.write(f"args={out}\n")
    else:
        print(f"args={out}")


if __name__ == "__main__":
    main()
