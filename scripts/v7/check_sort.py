import os, subprocess, wave
import numpy as np
BASE = os.getcwd()
FF = os.path.join(BASE, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe")
p = os.path.join(BASE, "out", "short-sort.mp4")
w = os.path.join(BASE, "out", "sort-a.wav")
subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y", "-i", p, "-vn", "-ac", "1", "-ar", "48000", w], check=True)
wf = wave.open(w, "rb")
a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
wf.close()
print("dur %.2fs rms %.1f dBFS peak %.3f" % (len(a)/48000, 20*np.log10(np.sqrt(np.mean(a**2))), np.max(np.abs(a))))
