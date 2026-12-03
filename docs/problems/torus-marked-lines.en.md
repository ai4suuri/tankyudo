---
title: Sliding Number Cards Using Only Marked Lines
summary: On a board where rows and columns slide to rearrange cards, how few lines can be movable, and in how many ways?
tags: [permutations, puzzles]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["generating sets of permutation groups","Cayley graph"],"warnings":[{"type":"ambiguity","detail":"Interpreted the \"sorted state\" as the arrangement read in order row by row"},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for U3 because the extent of known results is unclear"},{"type":"unverified_example","detail":"E2 and U3 rely on expectations (a case split by parity, the extent of known results)"}]}
ja_source: 2359c6c013ab
---

# Sliding Number Cards Using Only Marked Lines

## Problem {#statement}

On a grid with m rows and n columns (m, n ≥ 2), place cards numbered 1 to mn, one per cell. The "sorted state" has the cards 1, 2, 3, … from left to right in each row, starting from the top row. In one move you either shift all cards of one row by one cell to the left or right, or shift all cards of one column by one cell up or down. A card pushed off one end enters at the opposite end of the same row (column).

Now put a "movable" mark on some of the m rows and n columns; unmarked lines may not be shifted. Let A be the set of arrangements reachable from the sorted state when every line is movable.

Among the ways of marking lines such that every arrangement in A can still be reached using only the marked lines, what is the smallest number of marks? And how many such markings (sets of lines, order not counted) are there?

## See an example {#demo}

<div id="torus-marked-lines-demo"></div>

## Try it {#viewer}

<div id="torus-marked-lines-viewer"></div>

## What's next? {#questions}

- On a 2×2 board, find the fewest marks needed to reach all 24 arrangements, and list all such markings.
- On a 2×3 board, find the fewest marks and the number of such markings.
- On a 3×3 board, find the fewest marks and the number of such markings.
- How do the fewest marks and the number of markings change with m and n?
- If the board has 2 rows and the number of columns n grows, how does the number of markings change?

## Related {#source}

- M. Caporrella, S. Leucci, [An Almost-Optimal Upper Bound on the Push Number of the Torus Puzzle](https://doi.org/10.4230/LIPIcs.FUN.2026.11), FUN 2026, LIPIcs 11:1–11:21.
- The paper studies how to sort a board on which every row and column can be rotated by one cell (the Torus Puzzle) using few rotations. This problem changes the condition so that only some marked rows and columns can be rotated.
