import re

def parse(p):
    return [m[0] for m in re.findall(r'\{ text: "((?:[^"\\]|\\.)*)", s: (\d+), e: (\d+) \}',
                                     open(p, encoding="utf-8").read())]

old = parse("scripts/v7/timing_old.ts")
new = parse("src/videos/video-7-http/timing.ts")
i = j = 0
while i < len(old) and j < len(new):
    if old[i] == new[j]:
        i += 1; j += 1; continue
    if j + 1 < len(new) and old[i] == new[j + 1]:
        print(f"NEW EXTRA @{j}: {new[j][:60]}"); j += 1; continue
    if i + 1 < len(old) and old[i + 1] == new[j]:
        print(f"OLD EXTRA @{i}: {old[i][:60]}"); i += 1; continue
    print(f"MISMATCH old@{i} {old[i][:50]!r} vs new@{j} {new[j][:50]!r}"); i += 1; j += 1
while i < len(old):
    print(f"OLD TAIL @{i}: {old[i][:60]}"); i += 1
while j < len(new):
    print(f"NEW TAIL @{j}: {new[j][:60]}"); j += 1
print("done", len(old), len(new))
