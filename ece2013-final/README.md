# When Does Hybrid Retrieval Help Long-Term Dialogue Memory?

Individual ECE2013 report. The ten-page manuscript uses IEEEtran conference mode. The six [core papers](literature/README.md) are ACL 2024 and 2025 main-conference long papers.

## Files

- [Read the report](paper/report.pdf) or compile [report.tex](paper/report.tex) twice with pdfLaTeX from the paper directory. Keep the figures directory beside report.tex. All eight vector figures are bundled. The [MATLAB figure sources](analysis/matlab/README.md) include the exact data and font settings used for all eight figures. Layout references from [AgentFigureGallery](https://github.com/Dsadd4/AgentFigureGallery) include BENCH-40673EC105, HEAT-8D59C0BAB0 and MULTI-3F00B82228.
- [Audit script](analysis/audit.py) takes one positional argument, the path to the local CS1050 repository at [bb35a56](https://github.com/parisvacation/CS1050/tree/bb35a5611615def6c3c04ca28159587a4f13f390). It reads archived results and the public case database without calling any model.
- The [prior group report](https://github.com/Novakru/ZJU-assignment-reports/tree/4e08ea14633e4185d4a1efdaef66a0bc52ff5e36/cs1050-final) provides engineering context. The new analysis compares reader-level and question-level changes, missing grades and two evidence traces.

## Data boundaries

Use results/final/expanded_items.csv for the 6,204 matched outcomes, and results/final/expanded.csv for per-reader summaries. The 8,060 answer records in cache/public/cases.sqlite overlap these outcomes and include earlier phases. They are for case inspection only. The compiled report and source are separate from the locally held Blackboard archive, which includes the report and six core reference PDFs.
