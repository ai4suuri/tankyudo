---
title: Distribution of the Largest Black Frame
summary: Color an n×n grid black and white. How is the largest all-black-border rectangle distributed over all colorings?
tags: [combinatorics, counting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 2, "E3": 3, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 2}, "reframe_mentions": ["bipartite graph", "submatrix of a 0/1 matrix"], "warnings": [{"type": "ambiguity", "detail": "Area is read as the number of cells of the whole block. It could also be read as the number of border cells"}, {"type": "uncertain_judgment", "detail": "For E2 and U3 the lower score was chosen because large n is hard to compute"}, {"type": "unverified_example", "detail": "The square-only and all-black examples are unverified; non-monotonicity is only expected"}]}
ja_source: 1794b2629096
---

# Distribution of the Largest Black Frame

## Problem {#statement}

Color each cell of an n-by-n grid black or white. There are 2^(n×n) colorings in all.

Choose a rectangular block of the grid formed by at least 2 consecutive rows and at least 2 consecutive columns. If every cell in its top row, bottom row, leftmost column and rightmost column is black, call the block a "frame". The colors of the inner cells do not matter. For one coloring, the "largest frame" is the maximum area (number of cells in the whole block) of a frame, or 0 if there is no frame.

Compute the largest frame for every coloring and find how many colorings give each value (the distribution of values). How does this distribution change as n changes?

## See an example {#demo}

<div id="max-black-frame-distribution-demo"></div>

## Try it {#viewer}

<div id="max-black-frame-distribution-viewer"></div>

## What's next? {#questions}

- For n = 2, find the largest frame of each of the 16 colorings and count how many give each value.
- For n = 3, find the number of colorings for each value of the largest frame.
- Find which values can occur as the largest frame, for each n.
- How does the fraction of colorings with largest frame 0 change as n grows?
- How does the distribution change if blocks are restricted to squares?
- How does the distribution change for an m-by-n grid?

## Related {#source}

- A. Abdelmonsef, X. Dong, D. Průša, M. Wehar, C. Xu, [Finding Maximum and Minimum Size Matrices: The Algorithmic Complexity of Coding Challenges](https://doi.org/10.4230/LIPIcs.FUN.2026.1), FUN 2026, LIPIcs 1:1–1:10.
- The paper studies fast ways to find, in one given 0/1 table, the largest rectangle whose border is all positive. This problem replaces the maximum for a single table with the distribution of that maximum over all colorings.
