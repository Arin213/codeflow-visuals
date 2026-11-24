import os, subprocess, wave
import numpy as np

BASE = r"C:\Users\lim\Documents\CodeFlow-Visuals"
FF = os.path.join(BASE, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe")
src = os.path.join(BASE, "out", "video7.mp4")
tmp = os.path.join(BASE, "scripts", "v7", "check.wav")

subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y", "-i", src,
                "-ac", "1", "-ar", "48000", tmp], check=True)
wf = wave.open(tmp, "rb")
a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
wf.close()
os.remove(tmp)
SR = 48000
dur = len(a) / SR
rms = np.sqrt(np.mean(a ** 2))
peak = np.max(np.abs(a))
print(f"dur {dur:.2f}s  rms {rms:.4f} ({20 * np.log10(rms):.1f} dBFS)  peak {peak:.3f} ({20 * np.log10(peak):.1f} dBFS)")
print("per-30s rms:")
step = 30
for i in range(0, int(dur), step):
    seg = a[i * SR: min(len(a), (i + step) * SR)]
    r = np.sqrt(np.mean(seg ** 2))
    print(f"  {i:4d}-{min(dur, i + step):6.1f}s  {20 * np.log10(r + 1e-12):6.1f} dBFS")
