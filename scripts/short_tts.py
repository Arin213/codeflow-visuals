"""V7 shorts — narration per line with exact timing.

Voice comes from the registry entry: a plain edge-tts voice name,
"gemini:<VoiceName>" for Google AI Studio (Gemini) TTS (needs
GEMINI_API_KEY in the env), or "voicebox:<ProfileName>" for the local
Voicebox server (127.0.0.1:17493, auto-started if down). Default (no
voice field) is edge-tts en-US-AndrewNeural at +4%, the long-form voice.

Each LINE is synthesised separately, so boundaries are exact; lines are then
concatenated with a short breath gap to scripts/v7/sh/{name}/narration.wav.

Writes: scripts/v7/sh/{name}/timing.json and the short's timing.ts.
Per-short modules write src/videos/shorts/{name}/timing.ts; dns/tcp/latency
still share src/videos/video-7-shorts/timing.ts. Which is which is declared
ONCE in scripts/shorts_registry.py — do not patch dicts here.
Usage:  python scripts/short_tts.py dns tcp latency
        python scripts/make_short.py obj        (tts + bed + mix, one command)
"""
import asyncio, base64, json, os, subprocess, sys, time, wave
import numpy as np

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V7 = os.path.join(BASE, "scripts", "v7")
SH = os.path.join(V7, "sh")
OUT_TS = os.path.join(BASE, "src", "videos", "video-7-shorts", "timing.ts")
FF = os.path.join(BASE, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe")
FPS = 30
SR = 48000
VOICE = "en-US-AndrewNeural"
RATE = "+4%"
GAP = 0.16          # breath between lines (s)
LEAD = 0.55         # silence before the first word (title card lands)
TAIL = 0.85         # silence after the last word (outro card)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shorts_registry  # single source of truth for every short

# Derived from the registry (scripts/shorts_registry.py) — kept as NAMES /
# TS_PER_NAME so the rest of this file is unchanged. To add a short, add one
# entry there; never patch these dicts by hand (a missed TS_PER_NAME entry
# used to write timing into the shared file silently).
NAMES = {n: shorts_registry.const_name(n) for n in shorts_registry.SHORTS}
TS_PER_NAME = {n: shorts_registry.timing_path(n) for n in shorts_registry.per_short_names()}


async def synth_line(text, mp3_path, voice=None):
    if voice and voice.startswith("gemini:"):
        synth_gemini_line(text, voice.split(":", 1)[1], mp3_path)
        return
    if voice and voice.startswith("voicebox:"):
        synth_voicebox_line(text, voice.split(":", 1)[1], mp3_path)
        return
    import edge_tts
    c = edge_tts.Communicate(text, voice or VOICE, rate=RATE)
    with open(mp3_path, "wb") as f:
        async for chunk in c.stream():
            if chunk.get("type") == "audio":
                f.write(chunk["data"])


def synth_gemini_line(text, voice_name, wav24_path):
    """Google AI Studio (Gemini) TTS: one line -> 24 kHz PCM wav on disk.

    API key comes from the GEMINI_API_KEY env var. Returns nothing; the
    caller converts with mp3_to_wav (ffmpeg reads the wav fine).
    """
    import requests
    key = os.environ.get("GEMINI_API_KEY", "")
    if not key:
        raise RuntimeError("GEMINI_API_KEY not set")
    body = {
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice_name}}},
        },
    }
    r = requests.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent",
        headers={"x-goog-api-key": key, "Content-Type": "application/json"},
        json=body, timeout=90)
    r.raise_for_status()
    parts = r.json()["candidates"][0]["content"]["parts"]
    raw = None
    for part in parts:
        if "inlineData" in part:
            raw = base64.b64decode(part["inlineData"]["data"])
            break
    if not raw:
        raise RuntimeError("Gemini TTS returned no audio")
    wf = wave.open(wav24_path, "wb")
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(24000)
    wf.writeframes(raw)
    wf.close()


VOICEBOX_URL = "http://127.0.0.1:17493"
VOICEBOX_EXE = r"C:\Program Files\Voicebox\voicebox-server.exe"
_VB_PROFILES = {}


def _voicebox_up():
    try:
        import requests
        return requests.get(VOICEBOX_URL + "/health", timeout=3).status_code == 200
    except Exception:
        return False


def _voicebox_ensure_server():
    """Local Voicebox FastAPI server. If it is down, start it headless with
    the app's real data dir and wait for /health (torch import takes ~1 min).
    NOTE the flag is --data-dir (hyphen); --data_dir exits 2."""
    if _voicebox_up():
        return
    appdata = os.path.join(os.environ.get("APPDATA", ""), "sh.voicebox.app")
    subprocess.Popen(
        [VOICEBOX_EXE, "--host", "127.0.0.1", "--port", "17493",
         "--data-dir", appdata],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(60):
        time.sleep(2)
        if _voicebox_up():
            return
    raise RuntimeError("Voicebox server did not come up on 127.0.0.1:17493")


def synth_voicebox_line(text, profile_name, wav_path):
    """Voicebox (local) TTS: one line -> wav on disk (24 kHz PCM natively;
    the caller converts to 48 kHz via mp3_to_wav). /generate auto-loads the
    profile's model — do NOT call /models/load (its model_size param maps to
    the wrong model and 500s). Status replies are SSE, so extract the last
    "status" with a regex. Engine must be the preset's own engine
    (Aiden=qwen_custom_voice, jessica=kokoro); anything else 400s."""
    import requests
    _voicebox_ensure_server()
    if profile_name not in _VB_PROFILES:
        profiles = requests.get(VOICEBOX_URL + "/profiles", timeout=30).json()
        _VB_PROFILES.update({p["name"]: p for p in profiles})
    profile = _VB_PROFILES.get(profile_name)
    if not profile:
        raise RuntimeError(f"Voicebox profile {profile_name!r} not found; "
                           f"known: {sorted(_VB_PROFILES)}")
    engine = profile.get("preset_engine") or profile.get("default_engine") or "kokoro"
    body = {"profile_id": profile["id"], "text": text, "language": "en",
            "engine": engine}
    if engine == "qwen_custom_voice":
        body["model_size"] = "1.7B"
    r = requests.post(VOICEBOX_URL + "/generate", json=body, timeout=120)
    r.raise_for_status()
    gen_id = r.json()["id"]
    import re
    status = None
    for _ in range(200):  # ~10 min cap per line (first line loads the model)
        time.sleep(3)
        raw = requests.get(f"{VOICEBOX_URL}/generate/{gen_id}/status",
                           timeout=30).text
        m = re.findall(r'"status"\s*:\s*"([^"]+)"', raw)
        status = m[-1] if m else status
        if status == "completed":
            break
        if status in ("failed", "error"):
            raise RuntimeError(f"Voicebox generation {gen_id} {status}: {raw[-400:]}")
    if status != "completed":
        raise RuntimeError(f"Voicebox generation {gen_id} timed out, last status={status}")
    audio = requests.get(f"{VOICEBOX_URL}/audio/{gen_id}", timeout=120)
    audio.raise_for_status()
    with open(wav_path, "wb") as f:
        f.write(audio.content)


def mp3_to_wav(mp3_path, wav_path):
    subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y",
                    "-i", mp3_path, "-ac", "1", "-ar", str(SR), wav_path], check=True)
    wf = wave.open(wav_path, "rb")
    a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    wf.close()
    return a


def wav_write(path, audio, sr):
    wf = wave.open(path, "wb")
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(sr)
    wf.writeframes((np.clip(audio, -1, 1) * 32767).astype(np.int16).tobytes())
    wf.close()


def main(names):
    # Fail BEFORE any synthesis or file write if a name is not in the
    # registry or its narration file is missing — this is what prevents the
    # old silent shared-timing corruption.
    for name in names:
        shorts_registry.check(name)
        txt = os.path.join(V7, f"short-{name}.txt")
        if not os.path.exists(txt):
            raise SystemExit(f"{name}: missing narration file {txt}")

    all_blocks = {}

    for name in names:
        d = os.path.join(SH, name)
        os.makedirs(d, exist_ok=True)
        lines = [l.strip() for l in open(os.path.join(V7, f"short-{name}.txt"), encoding="utf-8").read().splitlines() if l.strip()]
        blocks, marks = [], []
        t = LEAD
        for i, line in enumerate(lines):
            t0 = time.time()
            mp3 = os.path.join(d, f"line{i:02d}.mp3")
            tmpw = os.path.join(d, f"line{i:02d}.tmp.wav")
            a = None
            voice = shorts_registry.SHORTS[name].get("voice")
            cached = os.path.join(d, f"line{i:02d}.wav")
            if voice and (voice.startswith("gemini:") or voice.startswith("voicebox:")) and os.path.exists(cached):
                wf = wave.open(cached, "rb")
                a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
                wf.close()
                if len(a):
                    print(f"  {name} {i:2d} cached {len(a) / SR:5.2f}s  {line[:46]}")
            for attempt in range(8):
                if a is not None:
                    break
                try:
                    asyncio.run(synth_line(line, mp3, voice))
                    a = mp3_to_wav(mp3, tmpw)
                    break
                except Exception as e:
                    print(f"  {name} line {i} attempt {attempt + 1} failed: {type(e).__name__}: {e}")
                    time.sleep(30 if "429" in str(e) else 2 + attempt * 2)
            if a is None:
                raise SystemExit(f"{name} line {i} failed")
            if os.path.exists(tmpw):
                os.remove(tmpw)
            if len(a) == 0:
                raise SystemExit(f"{name} line {i} produced empty audio")
            a = np.clip(a, -1, 1)
            wav_write(os.path.join(d, f"line{i:02d}.wav"), a, SR)
            dur = len(a) / SR
            blocks.append(a)
            marks.append({"text": line, "s": round(t, 3), "e": round(t + dur, 3)})
            print(f"  {name} {i:2d} {dur:5.2f}s  synth {time.time() - t0:4.1f}s  {line[:46]}")
            t += dur + GAP
            if i < len(lines) - 1:
                blocks.append(np.zeros(int(GAP * SR), dtype=np.float32))
        blocks.append(np.zeros(int(TAIL * SR), dtype=np.float32))
        audio = np.concatenate(blocks)
        wav_write(os.path.join(d, "narration.wav"), audio, SR)
        total = len(audio) / SR
        json.dump({"lines": marks, "duration": round(total, 3), "sr": SR, "fps": FPS},
                  open(os.path.join(d, "timing.json"), "w"), indent=1)
        all_blocks[name] = (marks, total)
        print(f"{name}: {len(marks)} lines, {total:.2f}s -> {d}/narration.wav")

    for name, (marks, total) in all_blocks.items():
        target = TS_PER_NAME.get(name)
        if not target:
            continue
        os.makedirs(os.path.dirname(target), exist_ok=True)
        rows = [f"/* GENERATED by scripts/short_tts.py - {total:.2f}s */",
                f"export const FPS = {FPS};",
                "export type Line = { text: string; s: number; e: number };",
                f"export const {NAMES[name]}: Line[] = ["]
        for m in marks:
            txt = m["text"].replace("\\", "\\\\").replace('"', '\\"')
            rows.append(f'  {{ text: "{txt}", s: {round(m["s"] * FPS)}, e: {round(m["e"] * FPS)} }},')
        rows += ["];", ""]
        open(target, "w", encoding="utf-8", newline="\n").write("\n".join(rows))
        print("wrote", target)

    all_blocks = {k: v for k, v in all_blocks.items() if k not in TS_PER_NAME}
    if not all_blocks:
        return
    os.makedirs(os.path.dirname(OUT_TS), exist_ok=True)
    out = [
        "/* GENERATED by scripts/short_tts.py — do not edit by hand.",
        " * edge-tts voice (en-US-AndrewNeural, the film voice); every line is",
        " * synthesised separately, so the windows below are exact.",
        " * Regenerate: python scripts/short_tts.py dns tcp latency",
        " */",
        "",
        f"export const FPS = {FPS};",
        "",
        "export type Line = { text: string; s: number; e: number };",
        "",
    ]
    for name, (marks, total) in all_blocks.items():
        out.append(f"/* {name}: {total:.2f}s */")
        out.append(f"export const {NAMES[name]}: Line[] = [")
        for m in marks:
            txt = m["text"].replace("\\", "\\\\").replace('"', '\\"')
            out.append(f'    {{ text: "{txt}", s: {round(m["s"] * FPS)}, e: {round(m["e"] * FPS)} }},')
        out.append("];")
        out.append("")
    open(OUT_TS, "w", encoding="utf-8", newline="\n").write("\n".join(out))
    print("wrote", OUT_TS)


if __name__ == "__main__":
    main(sys.argv[1:] or ["dns", "tcp", "latency"])
