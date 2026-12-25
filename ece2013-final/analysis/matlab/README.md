# Rebuilding the eight figures

The CSV files under data/ are sufficient to regenerate every figure. They contain the plotted observations and summaries. No model calls are made.

1. From this directory, use MATLAB R2025a and run `paperfig('output')`. The MATLAB renderer creates a PDF layer for the marks and a JSON layer for the exact label positions, font specifications and sizes.
2. In the same directory, use `python typeset.py output` with PyMuPDF and fontTools. This embeds the label fonts into the MATLAB pages, then writes PDF, SVG and PNG files to output/final/. The SVGs use glyph outlines for portability. Edit labels in paperfig.m. The finished PDFs have searchable text.
3. Typesetting looks for SourceSansPro-Regular.ttf, SourceSansPro-Semibold.ttf, DejaVuSans.ttf and DejaVuSans-Bold.ttf in fonts/, the Windows font folder and standard font locations. The local Matplotlib font directory is also supported for DejaVu Sans. Rendering uses MATLAB. The report already contains all finished graphics.

Optional input refresh with the archived data trees and SciPy

    python prepare.py PATH_TO_EXPERIMENT_SNAPSHOT PATH_TO_SUMMARY_DATA

The first input contains cache/public/cases.sqlite and results/final/expanded_items.csv. The second contains trace.csv, users.csv and open_summary.csv. Neither tree is needed for steps 1 and 2. prepare.py opens the database read-only.

## Reading the data

Method codes 1–4 denote dense, linked dense, hybrid and linked hybrid retrieval, in that order. The key.csv order applies to accuracy.csv and changes.csv. Only seven readers have personalized choice results. Blank evaluations appear as NaN.

| Figure | File | Measurements |
| --- | --- | --- |
| 1 | trace.csv | Dialogue 945e3d21. Groups 1 and 2 denote Aug 11 and Nov 30. Group 0 marks other dates. Exact statements occur at turns 46 and 189. |
| 2 | coverage.csv | Item 0db4c65d and 100 diagnostic items. For each prefix of k fragments, repeated turns equal k minus the number of distinct turn positions. Reference share is the percentage flagged from_gold_session out of 100k fragments. |
| 3 | users.csv | Accuracy changes in percentage points over 16 users, from a 484-question run. |
| 4 | accuracy.csv | Scores in percent over 79 open or 120 choice questions per reader. Underlines include tied maxima. |
| 5 | categories.csv | Choice pairs and net changes by category in display order. |
| 6 | changes.csv, tree.csv, order.csv, profile.csv | Average-linkage clustering uses Euclidean distance on open corrections and regressions. The shaded band spans the minimum and maximum change by baseline count. No confidence interval is implied. |
| 7 | cases.csv, casecounts.csv | Bins contain consecutive sets of 20 turns starting from zero. Highlights in the two questions mark turns 51 and 284, then 67 and 446. Hits are the total over nine readers. |
| 8 | control.csv | Mean tokens and accepted answers across 79 questions. The rows denote linked dense, dense, linked dense with calendar, linked hybrid with limits 12 and 24, and hybrid with limit 24. |

## Layout references

AgentFigureGallery at revision 0b55f26. The selected reference identifiers were BENCH-40673EC105 (aligned tracks), HEAT-8D59C0BAB0 (clustered heatmap and profile) and MULTI-3F00B82228 (four aligned plots). All marks in the report are drawn from the dialogue memory data.
