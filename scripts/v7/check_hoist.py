import os, subprocess, wave, numpy as np
BASE=os.getcwd(); FF=os.path.join(BASE,"node_modules","@remotion","compositor-win32-x64-msvc","ffmpeg.exe")
p=os.path.join(BASE,"out","short-hoist.mp4"); w=os.path.join(BASE,"out","_h.wav")
subprocess.run([FF,"-hide_banner","-loglevel","error","-y","-i",p,"-vn","-ac","1","-ar","48000",w],check=True)
wf=wave.open(w,"rb"); a=np.frombuffer(wf.readframes(wf.getnframes()),dtype=np.int16).astype(np.float32)/32768.0; wf.close()
print(f"hoist: {len(a)/48000:.2f}s rms {20*np.log10(np.sqrt(np.mean(a**2))):.1f} dBFS peak {np.max(np.abs(a)):.3f}")
os.remove(w)
