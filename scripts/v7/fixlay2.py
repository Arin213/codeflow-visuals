p = r"src\videos\video-7-shorts\Film.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace("${-150 - 26 * op(f, 52, 20)}", "${-70 - 26 * op(f, 52, 20)}")
open(p, "w", encoding="utf-8", newline="\n").write(s)

p = r"src\videos\video-7-shorts\parts.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace("y={1108} width={960} height={190}", "y={1176} width={960} height={190}")
s = s.replace("y={1203} size={size}", "y={1271} size={size}")
s = s.replace("y1={1452} x2={x1} y2={1452}", "y1={1556} x2={x1} y2={1556}")
s = s.replace("cy={1452} r={here", "cy={1556} r={here")
s = s.replace("y={1490}", "y={1594}")
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
