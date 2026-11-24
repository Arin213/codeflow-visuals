import re
base = r"C:\Users\lim\Documents\CodeFlow-Visuals\src\videos\video-7-http"
tim = open(base + r"\timing.ts", encoding="utf-8").read()
les = open(base + r"\lesson.ts", encoding="utf-8").read()

body = tim.split("export const SENT")[1]
starts = [int(m) for m in re.findall(r"s:\s*(\d+)", body)]
ends = [int(m) for m in re.findall(r"e:\s*(\d+)", body)]
print("sentences:", len(starts), "last end:", ends[-1])

amap = les.split("export const A = {")[1].split("} as const")[0]
anchors = {}
for line in amap.splitlines():
    for k, v in re.findall(r"(\w+):\s*(\d+)", line):
        anchors[k] = int(v)

scenes = les.split("export const SCENES: Scene[] = [")[1].split("];")[0]
print(f"{'chapter':<26} {'title':<30} start  mm:ss")
for line in scenes.splitlines():
    m = re.match(r'\s*sc\("(\w+)",\s*A\.(\w+),\s*A\.(\w+),\s*"([^"]*)",\s*"([^"]*)"', line)
    if not m:
        continue
    sid, a, b, chap, title = m.groups()
    f = starts[anchors[a]]
    sec = f / 30.0
    print(f"{chap:<26} {title:<30} {f:>5}  {int(sec)//60}:{int(sec)%60:02d}")
print("total:", round(ends[-1]/30.0, 2), "s")
