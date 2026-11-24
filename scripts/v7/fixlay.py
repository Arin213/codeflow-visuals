p = r"src\videos\video-7-shorts\Film.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace(
 '<g transform={`translate(0 ${-60 - 60 * op(f, 52, 20)}) scale(${1.22 + 0.05 * op(f, 52, 20)})`} style={{ transformOrigin: "540px 860px" }}>',
 '<g transform={`translate(0 ${-150 - 26 * op(f, 52, 20)})`}>')
open(p, "w", encoding="utf-8", newline="\n").write(s)

p = r"src\videos\video-7-shorts\parts.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace('<rect x={60} y={1252} width={960} height={190} rx={26}', '<rect x={60} y={1108} width={960} height={190} rx={26}')
s = s.replace('<T x={540} y={1347} size={size}', '<T x={540} y={1203} size={size}')
s = s.replace('<line x1={x0} y1={1770} x2={x1} y2={1770}', '<line x1={x0} y1={1452} x2={x1} y2={1452}')
s = s.replace('cy={1770} r={here ? 8 : 5}', 'cy={1452} r={here ? 8 : 5}')
s = s.replace('y={1806}', 'y={1490}')
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
