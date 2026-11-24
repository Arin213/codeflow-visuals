import re
p = r"src\videos\video-7-shorts\Film.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace(
  'import { AbsoluteFill, Audio, staticFile } from "remotion";',
  'import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";')
for name in ("Dns", "Tcp", "Latency"):
    s = s.replace(
      f'export const V7Short{name}: React.FC<{{ f: number }}> = ({{ f }}) => (',
      f'export const V7Short{name}: React.FC = () => {{\n  const f = useCurrentFrame();\n  return (')
# close the arrow-body functions: the Shell block ends with "  </Shell>\n);"
s = s.replace("  </Shell>\n);", "  </Shell>\n  );\n};")
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
