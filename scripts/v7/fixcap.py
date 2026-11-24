p = r"src\videos\video-7-shorts\parts.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace('<rect x={60} y={1462} width={960} height={190} rx={26}', '<rect x={60} y={1252} width={960} height={190} rx={26}')
s = s.replace('<T x={540} y={1557} size={size}', '<T x={540} y={1347} size={size}')
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
