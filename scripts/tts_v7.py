"""V7 STEP 1 (chunked) — narration via edge-tts, chunk-resilient.
Synths the script in ~8-line chunks (each with retries), concatenates the
chunk MP3s byte-wise into scripts/v7/narration_raw.mp3, and merges the
SentenceBoundary events with per-chunk time offsets into scripts/v7/events.json.
"""
import asyncio, json, os, subprocess, time, wave

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(BASE, "scripts", "v7")
FF = os.path.join(BASE, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe")

async def synth_chunk(text, path):
    import edge_tts
    c = edge_tts.Communicate(text, "en-US-AndrewNeural", rate="+4%")
    sentences = []
    with open(path, "wb") as f:
        async for chunk in c.stream():
            t = chunk.get("type")
            if t == "audio":
                f.write(chunk["data"])
            elif t == "SentenceBoundary":
                sentences.append({"start": chunk["offset"] / 1e7,
                                  "end": (chunk["offset"] + chunk["duration"]) / 1e7,
                                  "text": chunk["text"]})
    return sentences

def chunk_duration(path):
    wav = path + ".wav"
    subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y",
                    "-i", path, "-ac", "1", "-ar", "48000", wav], check=True)
    wf = wave.open(wav, "rb")
    d = wf.getnframes() / wf.getframerate()
    wf.close()
    os.remove(wav)
    return d

def main():
    os.makedirs(V, exist_ok=True)
    text = open(os.path.join(BASE, "scripts", "video-7-http-script.txt"), encoding="utf-8").read()
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    chunks, step = [], 8
    for i in range(0, len(lines), step):
        chunks.append(" ".join(lines[i:i + step]))
    print(f"{len(chunks)} chunks")

    all_mp3, events, offset = [], [], 0.0
    for ci, ctext in enumerate(chunks):
        path = os.path.join(V, f"chunk_{ci:02d}.mp3")
        sents = None
        for attempt in range(6):
            try:
                sents = asyncio.run(synth_chunk(ctext, path))
                break
            except Exception as e:
                print(f"chunk {ci} attempt {attempt + 1} failed: {type(e).__name__}")
                time.sleep(5 + attempt * 5)
        if sents is None:
            raise SystemExit(f"chunk {ci} failed after retries")
        d = chunk_duration(path)
        for s in sents:
            events.append({"text": s["text"],
                           "start": s["start"] + offset,
                           "end": s["end"] + offset})
        offset += d
        all_mp3.append(path)
        print(f"chunk {ci}: {len(sents)} sentences, {d:.2f}s (total {offset:.2f}s)")

    with open(os.path.join(V, "narration_raw.mp3"), "wb") as out:
        for p in all_mp3:
            out.write(open(p, "rb").read())
    for p in all_mp3:
        os.remove(p)
    json.dump({"sentences": events}, open(os.path.join(V, "events.json"), "w"), indent=1)
    print(f"done: {len(events)} sentences, {offset:.2f}s total")

if __name__ == "__main__":
    main()
