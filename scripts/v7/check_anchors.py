import re
L = [m[0] for m in re.findall(r'text: "((?:[^"\\]|\\.)*)"',
     open("src/videos/video-7-http/timing.ts", encoding="utf-8").read())]
checks = {
    "tcp": 21, "ordered": 22, "tls": 33, "ready": 37, "reqLine": 40,
    "methods": 42, "del": 45, "saying": 46, "server": 48, "query": 53,
    "sql": 54, "notice": 59, "security": 61, "response": 64,
    "backBrowser": 76, "dom": 77, "whyTime": 83, "fifty": 86,
    "whereTime": 95, "breakdown1": 96, "caseA": 102, "caseB": 108,
    "km": 115, "putTogether": 116, "q1": 122, "q2": 125, "q3": 128,
    "q3a": 130, "journey2": 132, "nextTime": 133,
}
for k, i in checks.items():
    print(f"{k:12s} {i:3d}  {L[i][:64]}")
print("len", len(L))
