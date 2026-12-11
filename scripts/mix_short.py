"""V7 shorts — pre-mix. Voice (edge-tts, en-US-AndrewNeural) + hook bed ->
public/short-{name}-mix.wav. Voice peak 0.90; bed rms = 0.20 x voice rms
(BED_RATIO); +5.5 dB with a soft knee at 0.68 to cancel Remotion's 0.707
<Audio> attenuation. Shorts are declared in scripts/shorts_registry.py.

Usage: python scripts/mix_short.py dns tcp latency
       python scripts/make_short.py <name>   # tts -> bed -> mix in one command
"""
import os, sys, wave

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V7 = os.path.join(BASE, "scripts", "v7")
SR = 48000
BED_RATIO = 0.20
GAIN_DB = 5.5
KNEE = 0.68

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shorts_registry as registry  # noqa: E402


def load(p):
    wf = wave.open(p, "rb")
    a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    sr = wf.getframerate()
    wf.close()
    return a, sr


def resample_lin(a, sr_from, sr_to):
    if sr_from == sr_to:
        return a
    n = int(len(a) * sr_to / sr_from)
    x = np.linspace(0, len(a) - 1, n)
    return np.interp(x, np.arange(len(a)), a).astype(np.float32)


def main(name):
    registry.check(name)  # fail before touching any file on an unknown name
    d = os.path.join(V7, "sh", name)
    voice, sr = load(os.path.join(d, "narration.wav"))
    voice = resample_lin(voice, sr, SR)
    bed, bsr = load(os.path.join(d, "bed.wav"))
    bed = resample_lin(bed, bsr, SR)

    n = max(len(voice), len(bed))
    voice = np.pad(voice, (0, n - len(voice)))
    bed = np.pad(bed, (0, n - len(bed)))

    voice *= 0.90 / np.max(np.abs(voice))
    v_rms = np.sqrt(np.mean(voice ** 2))

    b_rms = np.sqrt(np.mean(bed ** 2))
    g = min(BED_RATIO * v_rms / b_rms, 0.34 / np.max(np.abs(bed)))
    bed *= g
    b_rms = np.sqrt(np.mean(bed ** 2))

    mix = (voice + bed) * 10 ** (GAIN_DB / 20)
    over = np.abs(mix) > KNEE
    mix[over] = np.sign(mix[over]) * (KNEE + (1 - KNEE) * np.tanh((np.abs(mix[over]) - KNEE) / (1 - KNEE)))
    mix = np.clip(mix, -0.995, 0.995)
    m_rms = np.sqrt(np.mean(mix ** 2))
    print(f"{name}: {n / SR:.2f}s voice {20 * np.log10(v_rms):.1f} dBFS  "
          f"bed {20 * np.log10(b_rms):.1f} ({20 * np.log10(b_rms / v_rms):.1f} dB under)  "
          f"mix {20 * np.log10(m_rms):.1f} dBFS peak {np.max(np.abs(mix)):.3f} "
          f"limited {np.mean(np.abs(voice + bed) * 10 ** (GAIN_DB / 20) > KNEE) * 100:.1f}%")

    out = os.path.join(BASE, "public", f"short-{name}-mix.wav")
    wf = wave.open(out, "wb")
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes((mix * 32767).astype(np.int16).tobytes())
    wf.close()
    print("  ->", out)


if __name__ == "__main__":
    for n in (sys.argv[1:] or ["dns", "tcp", "latency"]):
        main(n)
