# When Did It Happen? Reading Long-Term Dialogue Memory

[English technical report](output/report.pdf) · [中文实验复核](output/chinese.pdf)

## Rebuild

This folder uses the ZJUI technical-report preamble and horizontal mark from [Novakru/ZJU-assignment-reports](https://github.com/Novakru/ZJU-assignment-reports) at 83e4ea2. Keep the sibling zju-tech-report/assets folder. No names were supplied. Set ReportAuthors and change ReportAuthorPlacement to front when adding authors.

On Windows, run ./rebuild.ps1 for typesetting or ./rebuild.ps1 -Redraw to regenerate the full set. Run python check_results.py to check counts, paired effects, flow data and the cost estimate using the standard library.

Use TeX Live 2025 with TeX Gyre Termes, Arial and Fandol. From this directory run each of the following twice. The source archive includes vector PDFs, so neither the API nor MATLAB is required for typesetting.

    xelatex -output-directory=output -interaction=nonstopmode -halt-on-error report.tex
    xelatex -output-directory=output -interaction=nonstopmode -halt-on-error chinese.tex

To redraw the figures, run memory_plots in MATLAB R2025a. It reads local CSVs. Compile framework.tex with XeLaTeX, copying output/framework.pdf to figures/architecture.pdf. Labels on the architecture drawing refer to LongMemEval question 0db4c65d. A change of data also requires revisiting the captions, result paragraphs and tables. The previous edition and its draw.io source are available at commit 286d508.

## Reproduction

The experiment lives on codex/memory-evidence in parisvacation/CS1050. Its research/OPEN_PLAN.md records the scope change and the final evaluation plan at 77d518c. research/README.md documents the cache replay and data columns. The report worktree is separate from the experiment worktree. No credentials, conversation transcripts or caches are needed for this report. The released open_items.csv records IDs, verdicts, method, reader, prompt length, reply length and session coverage. Analysis in open_pairs.csv uses 10,000 paired bootstrap draws with seed 1050 and sample percentiles. The offline checker verifies observed counts and means. It does not reassess the grader or regenerate percentile intervals.

- summary.csv, paired.csv, topics.csv and users.csv cover the first experiment. For primary choices use test, personamem and DeepSeek-V4.1-Flash.
- open_summary.csv contains the updated open-answer results. S, D and SD denote the new A, B and A+B. A, B and AB in older files and revisit refer to the first version. SC applies calendar presentation to A's existing ten hits. SD12 caps the new joint system at twelve.
- open_pairs.csv stores question-level paired differences and uncertainty. open_flow.csv is the underlying table for the flow chart. readers.csv is the matched new sample across readers.
- The old diagnostic sets revisit and common have 100 and 92 questions. Field removal uses the 46 historical temporal questions in common. Fresh is the prespecified evaluation. Disjoint omits questions sharing an annotated session ID with an earlier item. Cached uses only available fact comparisons.
- ledger.csv is the original cost snapshot. cumulative.csv includes both rounds, retries and reservations. Do not add these two ledgers together.

## Illustration references

The visual organization draws on the [A-MEM architecture](https://arxiv.org/pdf/2502.12110#page=3) and the index, retrieval and reader distinctions in [LongMemEval](https://arxiv.org/abs/2410.10813). The diagram is original TikZ artwork. Message snippets are paraphrased, and the calendar values are taken from the actual reading example.

The plots use native MATLAB objects with fixed physical dimensions. The practical references were [Gramm](https://github.com/piermorel/gramm) for aligned facets, [MATLAB Plot Cheat Sheet](https://github.com/slandarer/MATLAB-PLOT-CHEAT-SHEET) for marks and [Slandarer's Sankey example](https://www.mathworks.com/matlabcentral/fileexchange/128679-sankey-plot) for flow geometry. The plotting code has no third-party runtime dependency. The earlier edition used the [ACL 2023 award list](https://2023.aclweb.org/program/best_papers/) as a shortlist and looked at [Tang et al.](https://aclanthology.org/2023.acl-long.310.pdf#page=7) and [Feng et al.](https://aclanthology.org/2023.acl-long.656.pdf#page=5).

## Five additional readers

See pp. 7–8 of the English PDF and p. 4 of the Chinese PDF. Run python expansion.py before ./rebuild.ps1 to verify the 5,408 matched trial slots and regenerate the supplementary tables. The export includes the three original readers. The 120 choice questions are a subset of the original 484. Use expanded_items.csv for per-question checks and expanded.csv for category and method totals. Missing verdicts count as misses in the main comparison. Common counts use the intersection of completed IDs within each reader.

The USD 9.11 estimate from check_results.py covers the original rounds. Add additional_cost.csv once to cumulative.csv for USD 14.89 including reservations. See the [experiment scripts](https://github.com/parisvacation/CS1050/tree/4156c7a/research) for model settings and batch definitions.

## Accounting and timing

Run python accounting.py before typesetting to regenerate account-rows.tex from data/accounting.csv. See English page 9 or Chinese page 5. This supersedes the earlier cost snapshots. Only the Sol development check used the new endpoint. All earlier attribution used cached records. Timings sum overlapping calls and exclude missing durations. No raw chat payloads or credentials are required for the public tables.

## Full GPT-6.2 Sol replication

See English page 10 and Chinese page 6. Run python sol.py after accounting.py to verify the matched sets and generate the Sol tables and data/all_model_usage.csv. This combined file already includes all earlier rows, the development pilot, the full Sol run and separate GPT-6.1 Terra grading. The earlier accounting page remains a snapshot through the pilot.

- sol_items.csv contains question-level hits and timings. No prompts, answers or credentials are published.
- sol_calls.csv records client request durations, status and token counts including retries. Each stage uses zero-based trial indices, ordered as in the corresponding dataset in sol_items.csv.
- sol_usage.csv reports stage totals and start/end offsets in seconds from the first batch. Choice generation and grading overlap. Only Sol uses channel quota, and Terra costs are estimated from token counts.
