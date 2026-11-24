"""Voice-clone TTS for V7 shorts — pocket-tts with lim-voice.safetensors."""
import sys, time, wave, numpy as np
from pocket_tts import TTSModel

VOICE = r"C:\Users\lim\Documents\CodeFlow-Visuals\scripts\v7\lim-voice.safetensors"
OUT = sys.argv[2] if len(sys.argv) > 2 else r"C:\Users\lim\Documents\CodeFlow-Visuals\scripts\v7\clone-test.wav"
TEXT = sys.argv[1] if len(sys.argv) > 1 else "Your browser asks DNS, the internet's phone book. You give a name, and it returns a number."

t0 = time.time()
model = TTSModel.load_model()
print("model loaded", f"{time.time() - t0:.1f}s", "sr", model.sample_rate)
state = model.get_state_for_audio_prompt(VOICE)
print("voice state", f"{time.time() - t0:.1f}s")
audio = model.generate_audio(state, TEXT).numpy().squeeze()
audio = np.clip(audio, -1, 1)
wf = wave.open(OUT, "wb")
wf.setnchannels(1)
wf.setsampwidth(2)
wf.setframerate(model.sample_rate)
wf.writeframes((audio * 32767).astype(np.int16).tobytes())
wf.close()
print(f"wrote {OUT} {len(audio) / model.sample_rate:.2f}s in {time.time() - t0:.1f}s")
