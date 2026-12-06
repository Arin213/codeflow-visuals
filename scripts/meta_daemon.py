"""Runs scripts/meta_post.py at wall-clock times without OpenCode.

    python scripts/meta_daemon.py            # foreground loop, 30 s tick
    python scripts/meta_daemon.py --list     # show the schedule and what fired

Reads scripts/meta-schedule.json:
    [{"id": "eq", "at": "2026-12-07T07:45:00", "args": ["ig", "eq"]}, ...]
     one entry per platform call: args are passed straight to meta_post.py

A job fires once, at or after its time, if it is less than 6 hours late.
Fired ids are kept in out/meta-fired.json so a restart never reposts.
"""
import json
import os
import subprocess
import sys
import time
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEDULE = os.path.join(ROOT, "scripts", "meta-schedule.json")
FIRED = os.path.join(ROOT, "out", "meta-fired.json")
POSTER = os.path.join(ROOT, "scripts", "meta_post.py")
GRACE_HOURS = 6

sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def load(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def save_fired(ids):
    os.makedirs(os.path.dirname(FIRED), exist_ok=True)
    with open(FIRED, "w", encoding="utf-8") as f:
        json.dump(sorted(ids), f, indent=2)


def due(jobs, fired, now):
    for job in jobs:
        if job["id"] in fired:
            continue
        at = datetime.fromisoformat(job["at"])
        late = (now - at).total_seconds() / 3600
        if 0 <= late < GRACE_HOURS:
            yield job


def main():
    jobs = load(SCHEDULE, [])
    fired = set(load(FIRED, []))
    if "--list" in sys.argv:
        for job in jobs:
            print("%-12s %s  %s" % (job["id"], job["at"], " ".join(job.get("args", []))))
        print("fired:", sorted(fired) or "none")
        return

    print("meta daemon up, %d job(s)" % len(jobs), flush=True)
    while True:
        for job in list(due(jobs, fired, datetime.now())):
            cmd = [sys.executable, POSTER] + job.get("args", [])
            print("%s fire %s" % (datetime.now().strftime("%H:%M:%S"), job["id"]), flush=True)
            try:
                r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=900)
                print((r.stdout or "")[-800:], flush=True)
                if r.returncode != 0:
                    print("FAILED:", (r.stderr or "")[-400:], flush=True)
                    continue
            except Exception as exc:  # noqa: BLE001 - keep the daemon alive
                print("ERROR:", exc, flush=True)
                continue
            fired.add(job["id"])
            save_fired(fired)
        time.sleep(30)


if __name__ == "__main__":
    main()
