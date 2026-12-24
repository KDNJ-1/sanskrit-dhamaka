#!/usr/bin/env python3
"""Rebuild js/data.js from the JSON files in data/ (run after editing a table or adding dhatus)."""
import json, pathlib
r = pathlib.Path(__file__).resolve().parent.parent
L = lambda n: json.load(open(r / "data" / n, encoding="utf-8"))
d = dict(S=L("shabda.json"), D=L("dhatu.json"), E=[]  # errata.json is kept for the teacher only; students never see it, K=L("karaka.json"), SH=L("shatadhatu.json"))
(r / "js" / "data.js").write_text("window.DATA=" + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";", encoding="utf-8")
print("js/data.js rebuilt:", len(d["S"]), "noun tables,", len(d["D"]), "verb sets")
