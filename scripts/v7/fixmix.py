p = r"scripts\mix_short.py"
s = open(p, encoding="utf-8").read()
s = s.replace("10 ** (9.0 / 20)", "10 ** (11.0 / 20)")
s = s.replace("> 0.70", "> 0.66").replace("- 0.70) / 0.29))", "- 0.66) / 0.33))").replace("(0.70 + 0.29 *", "(0.66 + 0.33 *")
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok")
