"""Audit the extension against item-level verdicts and regenerate report tables."""

from pathlib import Path
import csv
from collections import defaultdict
from statistics import mean

base = Path(__file__).resolve().parent


def read(file):
    with (base / "data" / f"{file}.csv").open(encoding="utf8", newline="") as f:
        return list(csv.DictReader(f))


labels = {
    "DeepSeek-V4.1-Flash": "DeepSeek V4.1 Flash",
    "DeepSeek-V4-Flash": "DeepSeek V4 Flash",
    "gpt-4o-mini": "GPT-4o mini",
    "gpt-6.2-sol": "GPT-6.2 Sol",
    "gpt-6-luna": "GPT-6 Luna",
    "GLM-5.3-Flash": "GLM-5.3 Flash",
    "Llama-4-Maverick-17B-128E-Instruct-FP8": "Llama 4 Maverick",
    "Kimi-K2.6": "Kimi K2.6",
    "gemini-4-hydrogen": "Gemini 4 Hydrogen",
}
methods = ["raw", "A", "B", "AB"]
items = defaultdict(dict)
for r in read("expanded_items"):
    group = items[r["dataset"], r["model"], r["method"]]
    assert r["id"] not in group
    group[r["id"]] = (int(r["hit"]), int(r["completed"]), r["category"])
for r in read("expanded"):
    b, m, t, c = [r[k] for k in ["dataset", "model", "method", "category"]]
    d = items[b, m, t]
    ids = [k for k in d if c == "all" or d[k][2] == c]
    complete = [k for k in ids if all(items[b, m, x][k][1] for x in methods)]
    assert [
        len(ids),
        sum(d[k][1] for k in ids),
        sum(d[k][0] for k in ids),
        len(complete),
        sum(d[k][0] for k in complete),
    ] == [int(r[x]) for x in ("n", "done", "hits", "common", "common_hits")]
    diff = [d[k][0] - items[b, m, "raw"][k][0] for k in ids]
    assert diff.count(1) == int(r["fixed"]) and diff.count(-1) == int(r["lost"])
for b, n in [("open", 79), ("choice", 120)]:
    rows = []
    common = []
    strat = []
    vals = []
    ids = set(items[b, next(iter(labels)), "raw"])
    assert len(ids) == n
    for model, label in labels.items():
        if (b, model, "raw") not in items:
            continue
        d = [items[b, model, m] for m in methods]
        assert all(set(v) == ids for v in d)
        valid = [k for k in ids if all(v[k][1] for v in d)]
        hits = [sum(v[k][0] for k in ids) for v in d]
        vals.append(hits)
        fmt = lambda a: " & ".join(
            (r"\textbf{" + f"{z * 100 / n:.1f}" + "}")
            if z == max(a)
            else f"{z * 100 / n:.1f}"
            for z in a
        )
        rows.append(
            label
            + " & "
            + fmt(hits)
            + f" & {100 * (hits[3] - hits[0]) / n:+.1f} & {sum(1 - v[k][1] for v in d for k in ids)}"
            + r"\\"
        )
        common.append(
            label
            + f" & {len(valid)} & "
            + " & ".join(str(sum(v[k][0] for k in valid)) for v in d)
            + r"\\"
        )
        if b == "open":
            strat.append(
                label
                + " & "
                + " & ".join(
                    str(sum(z[0] for z in v.values() if z[2] == cat))
                    for cat in ["knowledge-update", "temporal-reasoning"]
                    for v in [d[0], d[3]]
                )
                + r"\\"
            )
    avg = [mean(a) for a in zip(*vals)]
    assert len(vals) == (9 if b == "open" else 7)
    rows.append(
        r"\midrule "
        + r"\ReaderMean{} & "
        + " & ".join(f"{v * 100 / n:.2f}" for v in avg)
        + f" & {(avg[3] - avg[0]) * 100 / n:+.2f} & "
        + str(
            sum(
                1 - x[1]
                for (ds, _, _), g in items.items()
                if ds == b
                for x in g.values()
            )
        )
        + r"\\"
    )
    print(b, len(vals), [round(v * 100 / n, 2) for v in avg])
    for key, table in [("accuracy", rows), ("complete", common), ("strata", strat)]:
        if table:
            (base / f"{b}-{key}.tex").write_text(
                "\n".join(table) + "\n", encoding="utf8"
            )
assert sum(map(len, items.values())) == 6204
print("Verified 6204 matched trials")
