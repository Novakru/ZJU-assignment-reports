"""Check Sol against the merged trials and rebuild timing and cost tables."""

from pathlib import Path
from collections import defaultdict
from statistics import median
from math import ceil
import csv

root = Path(__file__).parent


def read(name):
    with (root / "data" / (name + ".csv")).open(encoding="utf8") as f:
        return list(csv.DictReader(f))


old = read("expanded_items")
items = read("sol_items")
calls = read("sol_calls")
usage = read("sol_usage")
assert len(items) == 796
methods = ["raw", "A", "B", "AB"]


merged = {
    (r["dataset"], r["id"], r["method"]): r for r in old if r["model"] == "gpt-6.2-sol"
}
assert len(merged) == len(items)
for r in items:
    v = merged[r["dataset"], r["id"], r["method"]]
    assert (r["category"], r["hit"], r["valid"]) == (
        v["category"],
        v["hit"],
        v["completed"],
    )


def row(vals):
    return " & ".join(map(str, vals)) + r"\\"


timing = []
for u in usage:
    s = u["stage"]
    assert (
        abs(
            float(u["usd"])
            - (
                (int(u["input"]) + 5 * int(u["output"])) / 1e6
                if s == "judge"
                else int(u["quota"]) / 500000
            )
        )
        < 1e-7
    )
    group = [x for x in calls if x["stage"] == s]
    assert len(group) == int(u["attempts"])
    assert {int(x["trial"]) for x in group if x["status"] == "stop"} == set(
        range(480 if s == "choice" else 316)
    )
    for k in ["input", "output"]:
        assert sum(int(x[k]) for x in group) == int(u[k])
    lat = sorted(float(x["seconds"]) for x in group)
    assert abs(sum(lat) - float(u["seconds"])) < 0.01
    timing.append(
        row(
            [
                {"fresh": "Open", "choice": "Choice", "judge": "Terra"}[s],
                len(group),
                f"{int(u['input']):,}",
                f"{int(u['output']):,}",
                f"{median(lat):.2f}",
                f"{lat[ceil(0.95 * len(lat)) - 1]:.2f}",
                f"{float(u['wall']) / 60:.2f}",
                f"{float(u['usd']):.4f}",
            ]
        )
    )
(root / "sol-timing.tex").write_text("\n".join(timing) + "\n", encoding="utf8")
print("Invalid", sum(x["valid"] == "0" for x in items))
print("USD", sum(float(u["usd"]) for u in usage))


def total(k):
    return sum(float(x[k]) for x in usage)


usd = total("usd")
tokens = int(total("input") + total("output"))
mins = max(float(u["end_offset"]) for u in usage) / 60
print(tokens, mins, total("seconds"))
# Combined model and dataset ledger. Include the development pilot exactly once.
groups = defaultdict(lambda: [0, 0, 0, 0.0, 0.0, 0.0])
for r in read("accounting") + usage:
    key = (r["dataset"].lower().removesuffix("-s"), r["model"])
    v = groups[key]
    v[0] += int(r.get("attempts", r.get("calls")))
    v[1] += int(r["input"])
    v[2] += int(r["output"])
    v[3] += float(r["seconds"])
    v[4] += float(r.get("usage_usd", r.get("usd")))
    v[5] += float(r.get("reserve_usd", 0))
assert sum(v[1] + v[2] for v in groups.values()) == 57082832 + tokens
assert abs(sum(v[4] + v[5] for v in groups.values()) - 15.00658324 - usd) < 1e-7
with (root / "data/all_model_usage.csv").open("w", encoding="utf8", newline="") as f:
    w = csv.writer(f, lineterminator="\n")
    w.writerow(
        [
            "dataset",
            "model",
            "calls",
            "input",
            "output",
            "request_seconds",
            "usage_usd",
            "reserve_usd",
        ]
    )
    for k, v in sorted(groups.items()):
        w.writerow([*k, *v[:3], f"{v[3]:.6f}", f"{v[4]:.9f}", f"{v[5]:.9f}"])
