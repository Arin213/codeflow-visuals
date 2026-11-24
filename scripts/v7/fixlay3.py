p = r"src\videos\video-7-shorts\scenes.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace('<T x={540} y={730} size={22} fill={MUTED} mono anchor="middle" opacity={1 - scene * 0.9}>no connection</T>',
              '<T x={540} y={880} size={22} fill={MUTED} mono anchor="middle" opacity={1 - scene}>no connection</T>')
open(p, "w", encoding="utf-8", newline="\n").write(s)

p = r"src\videos\video-7-shorts\Film.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace("<g transform={`translate(0 ${-70 - 26 * op(f, 52, 20)})`}>",
 "<g transform={`translate(0 ${-40 - 26 * op(f, 52, 20)}) scale(1.08)`} style={{ transformOrigin: \"540px 780px\" }}>")
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
