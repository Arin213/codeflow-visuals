p = r"src\videos\video-7-shorts\scenes.tsx"
s = open(p, encoding="utf-8").read()
n1 = s.count("<Frame>")
s = s.replace("<Frame>", "<>").replace("</Frame>", "</>")
s = s.replace("import { Arrow, Card, Check, clamp01, ease, Frame, op, Packet, Pill, T, Wrap } from \"./parts\";",
              "import { Arrow, Card, Check, clamp01, ease, op, Packet, Pill, T, Wrap } from \"./parts\";")
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("frames replaced:", n1)
