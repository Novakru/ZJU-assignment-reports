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


## Integrated reader comparisons

The tables and MATLAB figure use data/expanded.csv and data/expanded_items.csv. These include GPT-6.2 Sol in the same four conditions as every other reader. There are 9 readers on 79 open questions and 7 readers on 120 matched choices, or 6,204 trials. The separate 484-question analysis uses one reader. The older readers.csv is retained for auditing the initial three runs only.

Run python expansion.py, python sol.py and python accounting.py in that order, then ./rebuild.ps1. To refresh only the cross-reader figure, run matlab -batch "memory_plots('readers')" before typesetting. The English comparison is on pages 6–8 and the Chinese comparison is on pages 3–4. Both end with a consolidated ledger.

The combined data/all_model_usage.csv includes the earlier data/accounting.csv and the full Sol and Terra usage from data/sol_usage.csv. The pilot appears once. Do not sum the combined file with its inputs. The older check_results.py checks only the original snapshots. Per-call latencies are in sol_calls.csv. Concurrent durations overlap. The choice batch and grading overlap, so end-to-end time uses the last end offset.
