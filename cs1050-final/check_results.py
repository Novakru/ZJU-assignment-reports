"""Check reported hit counts, denominators and paired differences with Python 3.10+.

No model calls, credentials or external libraries are required.
"""

import csv
from pathlib import Path
from math import isclose

data = Path(__file__).resolve().parent / "data"


def read(name):
    with (data / f"{name}.csv").open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


cohort = {r["id"]: r for r in read("cohort")}
item = {}
for r in read("open_items"):
    q = r["id"]
    assert cohort[q]["stage"] == r["stage"] and cohort[q]["category"] == r["category"]
    k = q, r["model"], r["method"]
    assert k not in item
    item[k] = int(r["correct"])
models = {
    "mini_complete": "gpt-4o-mini",
    "flash_complete": "DeepSeek-V4-Flash",
    "mini": "gpt-4o-mini",
    "flash": "DeepSeek-V4-Flash",
}


def selection(r):
    sample = r["sample"]
    model = models.get(sample, "DeepSeek-V4.1-Flash")
    stage = "test" if sample in ("revisit", "common", "field") else "fresh"
    ids = {
        q
        for q, v in cohort.items()
        if v["stage"] == stage and r["category"] in ("all", v["category"])
    }
    if sample in ("field", "common", "cached"):
        ids = {q for q in ids if (q, model, "fact") in item}
    if sample == "field":
        ids = {q for q in ids if cohort[q]["category"] == "temporal-reasoning"}
    if sample == "disjoint":
        ids = {q for q in ids if cohort[q]["seen_events"] == "0"}
    if sample.endswith("complete"):
        ids = {
            q
            for q in ids
            if all((q, model, m) in item for m in ("raw", "S", "D", "SD"))
        }
    assert len(ids) == int(r["n"]), r
    return model, ids


summ = read("open_summary")
for r in summ:
    mod, ids = selection(r)
    rows = [item[q, mod, r["method"]] for q in ids if (q, mod, r["method"]) in item]
    assert len(rows) == int(r["completed"]) and sum(rows) == int(r["hits"]), r
    assert isclose(100 * sum(rows) / len(ids), float(r["acc"]), abs_tol=0.000051)
pairs = read("open_pairs")
for r in pairs:
    mod, ids = selection(r)
    delta = [
        item.get((q, mod, r["method"]), 0) - item.get((q, mod, r["ref"]), 0)
        for q in ids
    ]
    for i, k in [(1, "wins"), (-1, "losses"), (0, "ties")]:
        assert delta.count(i) == int(r[k]), r
    assert isclose(100 * sum(delta) / len(ids), float(r["delta"]), abs_tol=0.000051)
for r in read("open_flow"):
    ids = selection(
        {
            **r,
            "n": next(
                row["n"]
                for row in pairs
                if all(r[k] == row[k] for k in ["sample", "category", "method", "ref"])
            ),
        }
    )[1]
    model = models.get(r["sample"], "DeepSeek-V4.1-Flash")
    count = sum(
        item.get((q, model, r["method"]), 0) == int(r["post"])
        and item.get((q, model, r["ref"]), 0) == int(r["pre"])
        for q in ids
    )
    assert count == int(r["count"])
usd = sum(float(r["usd"]) for r in read("cumulative"))
assert usd < 15
print(
    f"Verified {len(item)} open QA records, {len(summ)} summary rows and {len(pairs)} paired comparisons. Estimated USD {usd:.2f}."
)
