p = r"src\videos\video-7-shorts\parts.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace('import { BG, CORAL, GOLD, ICE, MINT, MONO, MUTED, SKY, UI } from "../video-7-http/lesson";',
              'import { GOLD, ICE, MINT, MONO, MUTED, UI } from "../video-7-http/lesson";')
open(p, "w", encoding="utf-8", newline="\n").write(s)

p = r"src\videos\video-7-shorts\scenes.tsx"
s = open(p, encoding="utf-8").read()
s = s.replace('import { CORAL, GOLD, ICE, MINT, MONO, MUTED, SKY, UI } from "../video-7-http/lesson";',
              'import { CORAL, GOLD, ICE, MINT, MUTED, SKY } from "../video-7-http/lesson";')
s = s.replace('''        <Card x={740} y={700} w={280} h={200} r={22} fill="rgba(13,32,44,0.9)" stroke={`${GOLD}55`} opacity={answer}>
          <Label x={764} y={742} color={GOLD}>IP ADDRESS</Label>
        </Card>
        <g opacity={answer}>
          <T x={764} y={800} size={26} fill={ICE} mono>93.184.</T>''',
'''        <g opacity={answer}>
          <Card x={740} y={700} w={280} h={200} r={22} fill="rgba(13,32,44,0.9)" stroke={`${GOLD}55`} />
          <Label x={764} y={742} color={GOLD}>IP ADDRESS</Label>
          <T x={764} y={800} size={26} fill={ICE} mono>93.184.</T>''')
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
