# Source-Linked Memory for Personalized Dialogue

Open [the five-page report](output/report.pdf). The technical report is based on [Novakru/ZJU-assignment-reports](https://github.com/Novakru/ZJU-assignment-reports), zju-tech-report at 83e4ea2. Keep its sibling assets directory alongside this folder. The team member list has been left blank. Set ReportAuthors and change ReportAuthorPlacement to front in report.tex when ready.

## Rebuild locally

From cs1050-final, run the following twice with TeX Live and TeX Gyre Termes installed. The vector figures are included, so this step requires neither MATLAB nor network access.

    xelatex -output-directory=output -interaction=nonstopmode -halt-on-error report.tex

Regenerate the five quantitative figures with MATLAB R2025a by running draw_figures in this folder. For the workflow diagram open figures/framework.drawio in diagrams.net Desktop, then export a cropped PDF with a four-point border. Labels in this diagram and prose in report.tex are tied to the December 19 run. Recheck them against the CSV files if the data change.

## Data and interpretation

Experiment code lives in parisvacation/CS1050, local branch codex/memory-evidence at 96bc0e2. The original plan and run directions are research/GOAL.md and research/README.md. The report branch is separate. No API credentials, conversation dumps or paid calls are required to typeset the report.

- summary.csv and by_type.csv include development. Filter to test and the main reader for the primary result.
- paired.csv records matched wins, losses, ties and bootstrap intervals. Use whole-user resampling for PersonaMem. The item test treats items as independent.
- topics.csv, users.csv and trace.csv supply the category plots, user effects and example ranks. Trace labels 1 and 2 identify the August and November sessions. Zero denotes other sessions.
- old_matched.csv uses common successful questions only. Eight earlier open-question runs failed. Keep the denominator of 92 separate from 100.
- same_questions.csv and replication.csv provide the three-reader checks on the common sample. ledger.csv contains estimated usage. Provider billing can differ.

## Visual references

The overall structure follows the [ACL 2023 award list](https://2023.aclweb.org/program/best_papers/) as a reading shortlist. The matrix and trajectory charts adapt [Tang et al., Figure 6](https://aclanthology.org/2023.acl-long.310.pdf#page=7) and [Feng et al., Figure 2](https://aclanthology.org/2023.acl-long.656.pdf#page=5). The figures use original data, with paired counts beside percentages, common axes across readers, direct labels and redundant shape or sign cues.

Practical references include [Principles of Beautiful Figures](https://www.youtube.com/watch?v=i-HAjex6VtM), [Nature Portfolio](https://www.youtube.com/watch?v=iQh63DH9H5w), and [Ten Simple Rules for Better Figures](https://journals.plos.org/ploscompbiol/article?id=10.1371%2Fjournal.pcbi.1003833). The tool choice also considered [Capterra reviews](https://www.capterra.com/diagram-software/). Popularity was a selection signal, not a global ranking.
