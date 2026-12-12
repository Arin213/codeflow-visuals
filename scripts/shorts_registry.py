"""Single registry for the shorts audio pipeline — the ONLY place a short is
declared for scripts/short_tts.py, scripts/synth_bed_short.py and
scripts/mix_short.py.

Before this file, adding a short meant patching four separate dicts by hand
(NAMES + TS_PER_NAME in short_tts.py, CUTS + PUNCH in synth_bed_short.py),
and a missed TS_PER_NAME patch silently wrote the new short's timing into the
SHARED video-7-shorts/timing.ts. Now:

    python scripts/make_short.py <name>     # tts -> bed -> mix, one command

Adding a new short:
  1. Add ONE entry to SHORTS below (const, timing_ts, cuts, punch).
  2. Write scripts/v7/short-<name>.txt (one narration line per line).
  3. Create src/videos/shorts/<name>/{Film.tsx,scenes.tsx} and register the
     composition in src/Root.tsx (the React side is unchanged by Phase 2).
  4. Run make_short.py, then render.

Fields per short:
  const      TypeScript export name in its timing.ts (e.g. "OBJ").
  timing_ts  Repo-relative path of the per-short timing.ts, or None for the
             three legacy shorts (dns/tcp/latency) that share
             src/videos/video-7-shorts/timing.ts.
  cuts       Narration line indices where the bed puts a riser + whoosh.
  punch      True = 128 BPM + clap on 2&4 + hook melody. False = 120 BPM bed.
  voice      Optional. edge-tts voice name, "gemini:<Name>" for Google
             AI Studio TTS (needs GEMINI_API_KEY), or "voicebox:<Profile>"
             for the local Voicebox server on 127.0.0.1:17493.
             Default: AndrewNeural.

Importing this module from the pipeline scripts derives their old NAMES /
TS_PER_NAME / CUTS / PUNCH dicts, so nothing else in the repo changes.
"""
import os

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SHARED_TIMING_TS = "src/videos/video-7-shorts/timing.ts"

SHORTS = {
    # --- legacy shorts: timing lives in the shared video-7-shorts/timing.ts
    "dns":     {"const": "DNS",     "timing_ts": None, "cuts": [2, 5, 7],    "punch": False},
    "tcp":     {"const": "TCP",     "timing_ts": None, "cuts": [2, 6, 8],    "punch": False},
    "latency": {"const": "LATENCY", "timing_ts": None, "cuts": [1, 3, 7, 9], "punch": False},
    # --- per-short modules: src/videos/shorts/<name>/timing.ts
    "hoist":   {"const": "HOIST",   "timing_ts": "src/videos/shorts/hoist/timing.ts",   "cuts": [2, 3, 5, 7, 8], "punch": False},
    "sort":    {"const": "SORT",    "timing_ts": "src/videos/shorts/sort/timing.ts",    "cuts": [2, 5],          "punch": False},
    "eq":      {"const": "EQ",      "timing_ts": "src/videos/shorts/eq/timing.ts",      "cuts": [1, 3],          "punch": False},
    "remove":  {"const": "REMOVE",  "timing_ts": "src/videos/shorts/remove/timing.ts",  "cuts": [2, 5],          "punch": False},
    "tofixed": {"const": "TOFIXED", "timing_ts": "src/videos/shorts/tofixed/timing.ts", "cuts": [2, 6],          "punch": False},
    "coerce":  {"const": "COERCE",  "timing_ts": "src/videos/shorts/coerce/timing.ts",  "cuts": [2, 5],          "punch": False},
    "tofixed2": {"const": "TOFIXED2", "timing_ts": "src/videos/shorts/tofixed2/timing.ts", "cuts": [2, 5],       "punch": True},
    "nan":     {"const": "NAN",     "timing_ts": "src/videos/shorts/nan/timing.ts",     "cuts": [2],             "punch": True},
    "jsts":    {"const": "JSTS",    "timing_ts": "src/videos/shorts/jsts/timing.ts", "cuts": [2, 7, 15, 19, 22], "punch": True},
    "sql":     {"const": "SQLDB",   "timing_ts": "src/videos/shorts/sql/timing.ts", "cuts": [2, 7, 10, 13, 16], "punch": True, "voice": "voicebox:Aiden"},
    "obj":     {"const": "OBJ",     "timing_ts": "src/videos/shorts/obj/timing.ts",     "cuts": [2, 5],          "punch": True},
}


def check(name):
    """Return the registry entry, or exit before any file is touched."""
    if name not in SHORTS:
        raise SystemExit(
            f"unknown short {name!r} — not in scripts/shorts_registry.py. "
            f"Known: {', '.join(sorted(SHORTS))}"
        )
    return SHORTS[name]


def const_name(name):
    return check(name)["const"]


def timing_path(name):
    """Absolute path of this short's own timing.ts, or None if it shares the
    legacy combined file (see SHARED_TIMING_TS)."""
    rel = check(name)["timing_ts"]
    return os.path.join(BASE, rel) if rel else None


def shared_timing_path():
    return os.path.join(BASE, SHARED_TIMING_TS)


def cuts(name):
    return list(check(name)["cuts"])


def is_punch(name):
    return bool(check(name)["punch"])


def per_short_names():
    return [n for n, e in SHORTS.items() if e["timing_ts"]]


def shared_names():
    return [n for n, e in SHORTS.items() if not e["timing_ts"]]
