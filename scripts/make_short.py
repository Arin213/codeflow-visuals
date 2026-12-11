"""One-command shorts audio pipeline: tts -> bed -> mix.

    python scripts/make_short.py <name> [--skip-tts] [--skip-bed] [--dry-run]
    python scripts/make_short.py obj nan

Runs the three existing stages as subprocesses (scripts/short_tts.py,
scripts/synth_bed_short.py, scripts/mix_short.py) using the short's entry in
scripts/shorts_registry.py. Pre-checks the name and narration text before
anything is synthesised, and after each stage verifies its output exists.
For per-short modules it also verifies the SHARED legacy timing file was not
touched — the old hand-patched-registry trap.

Existing outputs are overwritten by default (same as running the stages by
hand); each run prints a warning listing every existing file it is about to
replace. `--dry-run` prints the plan — stages and outputs, marking which
files already exist — and writes nothing.

Outputs (unchanged from running the stages by hand):
    scripts/v7/sh/<name>/narration.wav + timing.json
    src/videos/shorts/<name>/timing.ts        (per-short modules)
    src/videos/video-7-shorts/timing.ts       (legacy dns/tcp/latency only)
    scripts/v7/sh/<name>/bed.wav
    public/short-<name>-mix.wav
"""
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shorts_registry as registry  # noqa: E402

BASE = registry.BASE
PY = sys.executable


def run_stage(script, name):
    print(f"\n=== {script} {name} ===", flush=True)
    r = subprocess.run([PY, os.path.join(BASE, "scripts", script), name])
    if r.returncode != 0:
        raise SystemExit(f"{script} failed for {name!r} (exit {r.returncode})")


def must_exist(path, what):
    if not os.path.exists(path):
        raise SystemExit(f"stage finished but {what} is missing: {path}")
    return os.path.getmtime(path)


def planned_outputs(name, flags):
    """(path, stage) for every file this run would write, in stage order."""
    d = os.path.join(BASE, "scripts", "v7", "sh", name)
    outs = []
    if "--skip-tts" not in flags:
        outs += [(os.path.join(d, "narration.wav"), "tts"),
                 (os.path.join(d, "timing.json"), "tts"),
                 (registry.timing_path(name) or registry.shared_timing_path(), "tts")]
    if "--skip-bed" not in flags:
        outs.append((os.path.join(d, "bed.wav"), "bed"))
    outs.append((os.path.join(BASE, "public", f"short-{name}-mix.wav"), "mix"))
    return outs


def warn_overwrites(name, outs):
    existing = [p for p, _ in outs if os.path.exists(p)]
    if existing:
        print(f"WARNING {name}: overwriting {len(existing)} existing file(s):", file=sys.stderr)
        for p in existing:
            print(f"  {p}", file=sys.stderr)
    else:
        print(f"  {name}: no existing outputs to overwrite")


def main(argv):
    flags = {a for a in argv if a.startswith("--")}
    names = [a for a in argv if not a.startswith("--")]
    unknown_flags = flags - {"--skip-tts", "--skip-bed", "--dry-run"}
    if unknown_flags:
        raise SystemExit(f"unknown flag(s): {', '.join(sorted(unknown_flags))}")
    if not names:
        raise SystemExit("usage: python scripts/make_short.py <name>... [--skip-tts] [--skip-bed] [--dry-run]")

    # Pre-check everything before any stage runs.
    for name in names:
        registry.check(name)
        txt = os.path.join(BASE, "scripts", "v7", f"short-{name}.txt")
        if not os.path.exists(txt):
            raise SystemExit(f"{name}: narration text missing: {txt}")

    shared_ts = registry.shared_timing_path()

    for name in names:
        print(f"\n######## {name} ########", flush=True)
        outs = planned_outputs(name, flags)

        if "--dry-run" in flags:
            stages = [s for s in ("short_tts.py", "synth_bed_short.py", "mix_short.py")
                      if not (s == "short_tts.py" and "--skip-tts" in flags)
                      and not (s == "synth_bed_short.py" and "--skip-bed" in flags)]
            print("  dry-run: would run " + ", ".join(stages))
            for path, stage in outs:
                tag = "EXISTS (will overwrite)" if os.path.exists(path) else "new"
                print(f"  dry-run [{stage}] {tag}: {path}")
            print("  dry-run: nothing written")
            continue

        warn_overwrites(name, outs)
        shared_before = os.path.getmtime(shared_ts) if os.path.exists(shared_ts) else None
        d = os.path.join(BASE, "scripts", "v7", "sh", name)

        if "--skip-tts" not in flags:
            run_stage("short_tts.py", name)
            must_exist(os.path.join(d, "narration.wav"), "narration.wav")
            must_exist(os.path.join(d, "timing.json"), "timing.json")
            own = registry.timing_path(name)
            if own:
                must_exist(own, "timing.ts")
                shared_after = os.path.getmtime(shared_ts) if os.path.exists(shared_ts) else None
                if shared_after != shared_before:
                    raise SystemExit(
                        f"{name}: TRAP — shared timing file changed during tts ({shared_ts}). "
                        "A per-short short must never write there; check shorts_registry.py."
                    )
            print(f"  ok: narration + timing for {name}")
        else:
            must_exist(os.path.join(d, "narration.wav"), "narration.wav (--skip-tts needs it)")
            must_exist(os.path.join(d, "timing.json"), "timing.json (--skip-tts needs it)")
            print("  skip-tts: reusing existing narration/timing")

        if "--skip-bed" not in flags:
            run_stage("synth_bed_short.py", name)
            must_exist(os.path.join(d, "bed.wav"), "bed.wav")
            print(f"  ok: bed for {name} (punch={registry.is_punch(name)}, cuts={registry.cuts(name)})")
        else:
            must_exist(os.path.join(d, "bed.wav"), "bed.wav (--skip-bed needs it)")
            print("  skip-bed: reusing existing bed")

        run_stage("mix_short.py", name)
        out = os.path.join(BASE, "public", f"short-{name}-mix.wav")
        must_exist(out, "mix")
        print(f"DONE {name} -> {out}")

    print("\nALL_DONE")


if __name__ == "__main__":
    main(sys.argv[1:])
