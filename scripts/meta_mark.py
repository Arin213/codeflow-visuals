"""Record fired Meta posts so the next tick never posts them again.

    python scripts/meta_mark.py "2026-12-08T07:45|ig remove" ...
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FIRED = os.path.join(ROOT, "scripts", "meta-fired.json")


def main() -> None:
    ids = [a for a in sys.argv[1:] if a.strip()]
    if not ids:
        return
    fired = set(json.load(open(FIRED, encoding="utf-8"))) if os.path.exists(FIRED) else set()
    before = len(fired)
    fired.update(ids)
    with open(FIRED, "w", encoding="utf-8", newline="\n") as f:
        json.dump(sorted(fired), f, indent=2)
        f.write("\n")
    print(f"fired +{len(fired) - before} -> {len(fired)} total")


if __name__ == "__main__":
    main()
