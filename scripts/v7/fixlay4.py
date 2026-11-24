p = r"src\videos\video-7-shorts\scenes.tsx"
s = open(p, encoding="utf-8").read()
reps = [
 ('<line x1={90} y1={1120} x2={990} y2={1120}', '<line x1={90} y1={988} x2={990} y2={988}'),
 ('<T x={90} y={1180} size={24} fill={MUTED} mono>TOTAL</T>', '<T x={90} y={1044} size={24} fill={MUTED} mono>TOTAL</T>'),
 ('<T x={990} y={1180} size={30} fill={ICE} mono anchor="end" weight={800}>', '<T x={990} y={1044} size={30} fill={ICE} mono anchor="end" weight={800}>'),
 ('<T x={540} y={1250} size={20} fill={MUTED} mono anchor="middle">before a single pixel</T>', '<T x={540} y={1104} size={20} fill={MUTED} mono anchor="middle">before a single pixel</T>'),
 ('<T x={540} y={640} size={22} fill={MUTED} mono anchor="middle" spacing={4}>DISTANCE</T>', '<T x={540} y={496} size={22} fill={MUTED} mono anchor="middle" spacing={4}>DISTANCE</T>'),
 ('<Pill x={368} y={1090} label="LATENCY"', '<Pill x={368} y={1024} label="LATENCY"'),
 ('<Wrap x={540} y={1200} w={880} size={26} fill={MUTED} anchor="middle" max={2}>', '<Wrap x={540} y={1104} w={880} size={26} fill={MUTED} anchor="middle" max={2}>'),
]
for a, b in reps:
    if a not in s:
        print("MISS:", a[:60])
    s = s.replace(a, b)
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("done")
