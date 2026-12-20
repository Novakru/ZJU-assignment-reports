"""Check matched trials, timing and token counts and build the two Sol appendices."""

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


def pct(h, n):
    return f"{h}/{n} ({100 * h / n:.1f}\\%)"


def row(vals):
    return " & ".join(map(str, vals)) + r"\\"


scores = []
effects = []
for ds, n in [("open", 79), ("choice", 120)]:
    expected = {
        (x["id"], x["category"], x["method"]) for x in old if x["dataset"] == ds
    }
    subset = [x for x in items if x["dataset"] == ds]
    assert len(expected) == len(subset) == n * 4
    assert {(x["id"], x["category"], x["method"]) for x in subset} == expected
    by = defaultdict(dict)
    for x in subset:
        by[x["method"]][x["id"]] = int(x["hit"])
    for k in methods:
        assert set(by[k]) == set(by["raw"])
    for cat, label in (
        [
            ("all", "LongMemEval-S"),
            ("temporal-reasoning", "Time"),
            ("knowledge-update", "Updates"),
        ]
        if ds == "open"
        else [("all", "PersonaMem")]
    ):
        ids = {x["id"] for x in subset if cat == "all" or x["category"] == cat}
        hits = [sum(by[k][i] for i in ids) for k in methods]
        scores.append(row([label] + [pct(h, len(ids)) for h in hits]))
        print(label, hits)
    for a, b in [("raw", "AB"), ("B", "AB"), ("A", "AB")]:
        delta = [by[b][i] - by[a][i] for i in by[a]]
        effects.append(
            row(
                [
                    "Open" if ds == "open" else "Choice",
                    ("Raw" if a == "raw" else a) + r" $\to$ A+B",
                    delta.count(1),
                    delta.count(-1),
                    delta.count(0),
                    f"{100 * sum(delta) / n:+.2f}",
                ]
            )
        )


def write(n, lines):
    (root / ("sol-" + n + ".tex")).write_text("\n".join(lines) + "\n", encoding="utf8")


write("scores", scores)
write("effects", effects)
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
write("timing", timing)
print("Invalid", sum(x["valid"] == "0" for x in items))
print("USD", sum(float(u["usd"]) for u in usage))


def total(k):
    return sum(float(x[k]) for x in usage)


usd = total("usd")
tokens = int(total("input") + total("output"))
mins = max(float(u["end_offset"]) for u in usage) / 60
print(tokens, mins, total("seconds"))
write(
    "total-en",
    [
        f"This replication used {tokens:,} tokens in {mins:.2f} minutes elapsed and cost an estimated USD {usd:.6f}. Including all prior work, we recorded {57082832 + tokens:,} tokens and USD {14.05329465 + usd:.6f} in estimated usage. With prior reservations the total is USD {15.00658324 + usd:.6f}. The earlier budget applied through the pilot only."
    ],
)
write(
    "total-cn",
    [
        f"本轮共 {tokens:,} 个 token，并行实耗 {mins:.2f} 分钟，估算费用 {usd:.6f} 美元。计入前期实验后，共 {57082832 + tokens:,} 个 token，用量费用估计 {14.05329465 + usd:.6f} 美元，含历史预留合计 {15.00658324 + usd:.6f} 美元。本轮已解除原预算上限。"
    ],
)

averages = []
for ds, n, count in [("open", 79, 9), ("choice", 120, 7)]:
    prior = [r for r in old if r["dataset"] == ds]
    assert len(set(r["model"] for r in prior)) == count - 1
    group = prior + [r for r in items if r["dataset"] == ds]
    assert len(group) == n * count * 4
    av = [
        100 * sum(int(x["hit"]) for x in group if x["method"] == m) / (n * count)
        for m in methods
    ]
    averages.append(
        row(
            ["LongMemEval-S" if ds == "open" else "PersonaMem", count]
            + [f"{v:.2f}" for v in av]
            + [f"{av[3] - av[0]:+.2f}"]
        )
    )
write("means", averages)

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
