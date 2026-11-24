import os, subprocess, wave
BASE = os.getcwd()
FF = os.path.join(BASE, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe")
import numpy as np
for n in ["dns", "tcp", "latency"]:
    p = os.path.join(BASE, "out", f"short-{n}.mp4")
    w = os.path.join(BASE, "out", f"short-{n}-a.wav")
    subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y", "-i", p, "-vn", "-ac", "1", "-ar", "48000", w], check=True)
    wf = wave.open(w, "rb")
    a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    wf.close()
    dur = len(a) / 48000
    rms = np.sqrt(np.mean(a ** 2))
    print(f"{n}: {dur:.2f}s rms {20*np.log10(rms):.1f} dBFS peak {np.max(np.abs(a)):.3f}")
