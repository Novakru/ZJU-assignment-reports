"""Regenerate the bilingual accounting table from aggregate records only."""

import csv
from pathlib import Path
from collections import defaultdict

base = Path(__file__).parent
with (base / "data/all_model_usage.csv").open(encoding="utf8") as f:
    rows = list(csv.DictReader(f))
groups = defaultdict(lambda: [0] * 5)
names = {
    "personamem": "PersonaMem",
    "longmemeval": "LongMemEval-S",
    "unassigned": "Unassigned",
    "demo": "Local demo",
}
for r in rows:
    values = [
        int(r["input"]),
        int(r["output"]),
        float(r["request_seconds"]),
        float(r["usage_usd"]),
        float(r["reserve_usd"]),
    ]
    for key in [(r["dataset"], r["model"]), (r["dataset"], "Total"), ("all", "Total")]:
        groups[key] = [x + y for x, y in zip(groups[key], values)]
assert abs(sum(groups["all", "Total"][3:]) - 147.14310124) < 1e-7
assert sum(groups["all", "Total"][:2]) == 58904644
lines = []


def line(model, v):
    i, o, t, u, b = v
    model = model.replace(
        "Llama-4-Maverick-17B-128E-Instruct-FP8", "Llama 4 Maverick"
    ).replace("_", r"\_")
    return f"{model} & {i:,} & {o:,} & {t:,.1f} & {u:.5f} & {b:.5f} " + r"\\"


for ds, label in names.items():
    lines.append(r"\midrule\multicolumn{6}{@{}l}{\textbf{" + label + r"}}\\")
    for (d, m), v in sorted(groups.items()):
        if d == ds and m != "Total":
            lines.append(line(m, v))
    if ds != "demo":
        lines.append(line(r"\textit{Subtotal}", groups[ds, "Total"]))
lines.append(r"\midrule " + line(r"\textbf{Total}", groups["all", "Total"]))
(base / "account-rows.tex").write_text("\n".join(lines) + "\n", encoding="utf8")
print(groups["all", "Total"])
