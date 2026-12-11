"""V7 shorts — the hook bed. Four-on-the-floor in D minor with a sub-bass
pulse, offbeat hats, 16th arp, risers into each section, impact on the title
and a whoosh on every panel cut. Loudness is set downstream in mix_short.py.

Default recipe: 120 BPM. Punch shorts (see scripts/shorts_registry.py):
128 BPM + clap on 2 and 4 + a four-notes-per-bar hook melody.

Usage: python scripts/synth_bed_short.py dns|tcp|latency
       python scripts/make_short.py <name>   # tts -> bed -> mix in one command
"""
import json, os, sys, wave

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V7 = os.path.join(BASE, "scripts", "v7")
SR = 48000

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shorts_registry as registry  # noqa: E402

# Derived from scripts/shorts_registry.py — edit cuts/punch THERE, not here.
CUTS = {name: registry.cuts(name) for name in registry.SHORTS}
PUNCH = {name for name in registry.SHORTS if registry.is_punch(name)}

CH = {
    "Dm": [146.83, 174.61, 220.00, 293.66],
    "Bb": [116.54, 146.83, 174.61, 233.08],
    "F":  [174.61, 220.00, 261.63, 349.23],
    "C":  [130.81, 164.81, 196.00, 261.63],
}
SEQ = ["Dm", "Bb", "F", "C"]
SUB = {"Dm": 73.42, "Bb": 58.27, "F": 87.31, "C": 65.41}
BPM = 120
BEAT = 60.0 / BPM
BAR = BEAT * 4


def env(n, atk, rel):
    e = np.ones(n)
    a_ = min(int(atk * SR), n // 2)
    r = min(int(rel * SR), n - a_)
    e[:a_] = np.linspace(0, 1, a_) ** 2
    e[-r:] *= np.linspace(1, 0, r) ** 1.5
    return e


def add(buf, i0, seg, level):
    i0 = int(i0 * SR)
    if i0 >= len(buf):
        return
    i1 = min(len(buf), i0 + len(seg))
    buf[i0:i1] += seg[: i1 - i0] * level


def main(name):
    registry.check(name)  # fail before touching any file on an unknown name
    global BPM, BEAT, BAR
    if name in PUNCH:
        BPM = 128
        BEAT = 60.0 / BPM
        BAR = BEAT * 4
    punch = name in PUNCH
    d = os.path.join(V7, "sh", name)
    timing = json.load(open(os.path.join(d, "timing.json")))
    lines = timing["lines"]
    total = timing["duration"]
    N = int(total * SR) + SR // 2
    bed = np.zeros(N)

    # ---- pad (keeps the bed musical, sits far under the drums)
    pos, k = 0.0, 0
    while pos < N / SR:
        tones = CH[SEQ[k % 4]]
        seg_n = int(BAR * 2 * SR)
        t = np.arange(seg_n) / SR
        seg = np.zeros(seg_n)
        for j, f in enumerate(tones):
            det = 1 + 0.0012 * (1 if j % 2 else -1)
            seg += (np.sin(2 * np.pi * f * det * t) + 0.30 * np.sin(2 * np.pi * 2 * f * det * t)) / len(tones)
        add(bed, pos, seg * env(seg_n, 0.6, 1.2), 0.26)
        pos += BAR * 2
        k += 1

    # ---- sub bass on every 8th
    step = BEAT / 2
    n8 = int(N / SR / step)
    for i in range(n8):
        f = SUB[SEQ[(int(i * step / (BAR * 2))) % 4]]
        n_s = int(0.22 * SR)
        t = np.arange(n_s) / SR
        seg = np.sin(2 * np.pi * f * t) * np.exp(-t * 9)
        add(bed, i * step, seg, 0.30)

    # ---- kick, four on the floor
    nb = int(N / SR / BEAT)
    for b in range(nb):
        n_k = int(0.26 * SR)
        t = np.arange(n_k) / SR
        f = 120 * np.exp(-t * 26) + 44
        seg = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 13)
        seg += 0.25 * np.random.default_rng(b).standard_normal(n_k) * np.exp(-t * 160)
        add(bed, b * BEAT, seg, 0.55)

    # ---- offbeat hat
    for b in range(nb):
        n_h = int(0.07 * SR)
        t = np.arange(n_h) / SR
        seg = np.random.default_rng(1000 + b).standard_normal(n_h) * np.exp(-t * 70)
        add(bed, b * BEAT + BEAT / 2, seg, 0.10)

    # ---- clap on 2 and 4 (punch mode only)
    if punch:
        for b in range(nb):
            if b % 4 in (1, 3):
                n_c = int(0.18 * SR)
                t = np.arange(n_c) / SR
                nz = np.random.default_rng(400 + b).standard_normal(n_c)
                seg = nz * np.exp(-t * 28)
                seg += 0.5 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 40)
                add(bed, b * BEAT, seg, 0.22)

    # ---- 16th arp plucks
    tick = BEAT / 4
    nt = int(N / SR / tick)
    for i in range(nt):
        tones = CH[SEQ[(int(i * tick / (BAR * 2))) % 4]]
        f = tones[(i * 3) % len(tones)] * 2
        n_p = int(0.16 * SR)
        t = np.arange(n_p) / SR
        seg = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 20)
        add(bed, i * tick, seg, 0.055 if i % 2 else 0.075)

    # ---- hook melody: four notes per bar, an octave above the chord
    if punch:
        for bar_i in range(int(N / SR / BAR) + 1):
            tones = CH[SEQ[bar_i % 4]]
            for step, idx in enumerate((0, 2, 3, 2)):
                f = tones[idx] * 2
                n_m = int(0.34 * SR)
                t = np.arange(n_m) / SR
                seg = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t))
                seg *= np.exp(-t * 9)
                add(bed, bar_i * BAR + step * BEAT, seg, 0.10)

    # ---- title impact
    n_i = int(1.4 * SR)
    t = np.arange(n_i) / SR
    imp = np.sin(2 * np.pi * np.cumsum(150 * np.exp(-t * 8) + 38) / SR) * np.exp(-t * 4.2)
    imp += 0.5 * np.random.default_rng(7).standard_normal(n_i) * np.exp(-t * 22)
    add(bed, 0.02, imp, 0.55)

    # ---- risers + whooshes on every panel cut
    for idx in CUTS.get(name, []):
        cut = lines[idx]["s"] - 0.05
        n_r = int(0.9 * SR)
        t = np.arange(n_r) / SR
        sweep = np.sin(2 * np.pi * np.cumsum(300 + 2400 * (t / 0.9) ** 2) / SR)
        riser = sweep * (t / 0.9) ** 2 * np.hanning(n_r)
        add(bed, cut - 0.9, riser, 0.16)
        n_w = int(0.5 * SR)
        t = np.arange(n_w) / SR
        noise = np.random.default_rng(idx + 21).standard_normal(n_w)
        # cheap one-pole lowpass sweep for the whoosh
        w = np.zeros(n_w)
        a = 0.02
        for j in range(n_w):
            a = 0.02 + 0.32 * (j / n_w)
            w[j] = noise[j] * a + (w[j - 1] if j else 0) * (1 - a)
        add(bed, cut, w * np.hanning(n_w) ** 0.8, 0.9)

    # ---- tail fade
    fade = int(0.6 * SR)
    bed[-fade:] *= np.linspace(1, 0, fade)
    bed *= 0.85 / np.max(np.abs(bed))

    out = os.path.join(d, "bed.wav")
    wf = wave.open(out, "wb")
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes((bed * 32767).astype(np.int16).tobytes())
    wf.close()
    print(f"{name}: bed {len(bed) / SR:.2f}s -> {out}")


if __name__ == "__main__":
    for n in (sys.argv[1:] or ["dns", "tcp", "latency"]):
        main(n)
