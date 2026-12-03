---
title: Increasing and Decreasing Labels on a Staircase Board
summary: Label each row and column of a staircase-shaped board "increase" or "decrease", and count the labelings that can be filled with numbers.
tags: [combinatorics, enumeration]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["acyclicity of directed graphs","linear extensions of posets"],"warnings":[{"type":"uncertain_judgment","detail":"U3: set to 2 because the range of known results was not checked, nor whether every modified question has instances one can try"},{"type":"unverified_example","detail":"The 2×3 board is unchecked. The rare types in E2 and how the variations in E6 continue rely on expectation"}]}
ja_source: cc47c3529a8b
---

# Increasing and Decreasing Labels on a Staircase Board

## Problem {#statement}

A staircase board of size n has n cells in the top row, n−1 cells in the second row, …, and 1 cell in the n-th row, all aligned on the left. It has n(n+1)/2 cells in total.

Each row and each column gets one label, A (increasing) or D (decreasing). In an A row the numbers grow from left to right, and in an A column they grow from top to bottom; D means the opposite, they shrink. A label on a row or column with only one cell restricts nothing, but when counting labelings, A and D are still counted as different. So there are 2^(2n) labelings. A labeling is called "solvable" if the numbers 1 to n(n+1)/2 can be written in the cells, once each, so that every label is satisfied.

For each n, how many labelings are solvable? And which labelings are not solvable?

## See an example {#demo}

<div id="staircase-sort-labels-demo"></div>

## Try it {#viewer}

<div id="staircase-sort-labels-viewer"></div>

## What's next? {#questions}

- For n=2, find how many of the 16 labelings are solvable.
- For n=3, list all labelings that are not solvable.
- Describe the shape that unsolvable labelings have in common.
- Express the number of solvable labelings as a formula in n.
- If the board goes back to an n×n square, how does the share of solvable labelings change?
- If the board becomes a rectangle such as 2×3, or another sequence of row lengths, how does the number of solvable labelings change?

## Related {#source}

- Kshitij Gajjar, Neeldhara Misra, [Permutation Match Puzzles: How Young Tanvi Learned About Computational Complexity](https://doi.org/10.4230/LIPIcs.FUN.2026.20), FUN 2026, LIPIcs 20:1–20:16.
- The paper studies the puzzle on an n×n square board with A/D labels on rows and columns: when it can be solved, how many solutions there are, and the fewest label flips that make it solvable. This problem replaces the square board with a staircase-shaped one.
