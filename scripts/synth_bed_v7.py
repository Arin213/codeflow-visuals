"""V7 STEP 3 — the bed. Driving network pulse: Dm-Bb-F-C @ 96bpm,
pad + sub + arp + 16th tick (the "request travelling" feel) + SFX taps
at sentence starts. Loudness applied downstream in mix_v7.py."""
import json, os, wave

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(BASE, "scripts", "v7")
SR = 48000

import numpy as np

timing = json.load(open(os.path.join(V, "timing.json")))
S = lambda i: timing[i]["s"]

CH = {
    "Dm":  [146.83, 174.61, 220.00, 293.66, 349.23],
    "Bb":  [116.54, 146.83, 174.61, 233.08, 293.66],
    "F":   [174.61, 220.00, 261.63, 349.23, 440.00],
    "C":   [130.81, 164.81, 196.00, 261.63, 329.63],
}
SEQ = ["Dm", "Bb", "F", "C"]
SUB = {"Dm": 73.42, "Bb": 58.27, "F": 87.31, "C": 65.41}

BPM = 96
BEATS_PER_CHORD = 8
CHORD_LEN = BEATS_PER_CHORD * 60.0 / BPM
XFADE = 1.0

PAD_LEVEL = 0.40
SUB_LEVEL = 0.18
ARP_LEVEL = 0.10
TICK_LEVEL = 0.05
PULSE_LEVEL = 0.18
SFX_LEVEL = 0.11

N = int((timing[-1]["e"] + 1.5) * SR)
bed = np.zeros(N)

def env(n, atk, rel):
    e = np.ones(n)
    a_ = min(int(atk * SR), n // 2)
    r = min(int(rel * SR), n - a_)
    e[:a_] = np.linspace(0, 1, a_) ** 2
    e[-r:] *= np.linspace(1, 0, r) ** 1.5
    return e

# ---- pad
pos = 0.0
k = 0
while pos < N / SR:
    name = SEQ[k % len(SEQ)]
    seg_n = int(CHORD_LEN * SR)
    t = np.arange(seg_n) / SR
    seg = np.zeros(seg_n)
    for j, f in enumerate(CH[name]):
        d = 1 + 0.0014 * (1 if j % 2 else -1)
        seg += (np.sin(2 * np.pi * f * d * t) + 0.34 * np.sin(2 * np.pi * 2 * f * d * t)) / len(CH[name])
    seg *= env(seg_n, 1.2, 1.6)
    a0 = int(pos * SR)
    a1 = min(N, a0 + seg_n)
    bed[a0:a1] += seg[: a1 - a0] * PAD_LEVEL
    tn = int(XFADE * SR)
    if a1 < N:
        bed[a1:a1 + tn] += (seg[-tn:] * np.linspace(1, 0, tn) ** 1.2)[: N - a1] * 0.25
    pos += CHORD_LEN - XFADE
    k += 1

# ---- sub root
pos = 0.0
k = 0
while pos < N / SR:
    f = SUB[SEQ[k % len(SEQ)]]
    seg_n = int(CHORD_LEN * SR)
    a0 = int(pos * SR)
    a1 = min(N, a0 + seg_n)
    t = np.arange(a1 - a0) / SR
    bed[a0:a1] += np.sin(2 * np.pi * f * t) * env(a1 - a0, 0.4, 0.9) * SUB_LEVEL
    pos += CHORD_LEN
    k += 1

# ---- arp: 8th-note plucks up the chord
step = CHORD_LEN / BEATS_PER_CHORD / 2
pos = 0.0
k = 0
while pos < N / SR:
    tones = CH[SEQ[k % len(SEQ)]]
    f = tones[(k * 3) % len(tones)]
    n_pluck = int(0.24 * SR)
    t = np.arange(n_pluck) / SR
    seg = (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 11)
    a0 = int(pos * SR)
    a1 = min(N, a0 + n_pluck)
    bed[a0:a1] += seg[: a1 - a0] * ARP_LEVEL
    pos += step
    k += 1

# ---- 16th tick: the "packet" texture
tick = (60.0 / BPM) / 4
nt = int(N / SR / tick)
for i in range(nt):
    a0 = int(i * tick * SR)
    n_t = int(0.03 * SR)
    t = np.arange(n_t) / SR
    seg = np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 90)
    a1 = min(N, a0 + n_t)
    if a0 < N:
        bed[a0:a1] += seg[: a1 - a0] * (TICK_LEVEL if i % 2 == 0 else TICK_LEVEL * 0.5)

# ---- beat pulse
beat = 60.0 / BPM
nb = int(N / SR / beat)
for b in range(nb):
    a0 = int(b * beat * SR)
    n_th = int(0.15 * SR)
    t = np.arange(n_th) / SR
    seg = np.sin(2 * np.pi * 52 * t) * np.exp(-t * 24)
    a1 = min(N, a0 + n_th)
    bed[a0:a1] += seg[: a1 - a0] * PULSE_LEVEL

# ---- SFX tap at each sentence start
for i in range(len(timing)):
    a0 = int(S(i) * SR)
    n_sfx = int(0.18 * SR)
    t = np.arange(n_sfx) / SR
    seg = (np.sin(2 * np.pi * 780 * t) + 0.4 * np.sin(2 * np.pi * 1560 * t)) * np.exp(-t * 18)
    a1 = min(N, a0 + n_sfx)
    if a0 < N:
        bed[a0:a1] += seg[: a1 - a0] * SFX_LEVEL

fade = int(0.8 * SR)
bed[-fade:] *= np.linspace(1, 0, fade)
peak = np.max(np.abs(bed))
bed *= 0.72 / peak

wf = wave.open(os.path.join(V, "bed.wav"), "wb")
wf.setnchannels(1)
wf.setsampwidth(2)
wf.setframerate(SR)
wf.writeframes((bed * 32767).astype(np.int16).tobytes())
wf.close()
print(f"bed.wav written: {len(bed) / SR:.2f}s")
