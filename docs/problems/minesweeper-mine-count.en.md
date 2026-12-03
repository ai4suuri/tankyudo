---
title: Counting Mine Placements in Minesweeper
summary: On a Minesweeper board with numbers, count the mine placements that fit the numbers, and see how the count changes with the board.
tags: [combinatorics, puzzles]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["0/1 system of linear equations","constraint satisfaction problem"],"warnings":[{"type":"ambiguity","detail":"Whether covered cells not adjacent to any uncovered cell are counted. The interpretation that includes them is adopted (the count changes only by a power-of-2 factor)"},{"type":"missing_or_contradiction","detail":"The range over which the board shape and number pattern are varied is undefined"},{"type":"uncertain_judgment","detail":"E2 set to 2 because irregularity at type transitions is unverified"},{"type":"unverified_example","detail":"Symmetry and its breaking, and doubling from non-adjacent covered cells, are conjectures and were used in judging E2"}]}
ja_source: 3b8b984cc0df
---

# Counting Mine Placements in Minesweeper

## Problem {#statement}

A board has R rows and C columns of cells, and each cell is either "uncovered" or "covered". An uncovered cell has no mine and shows a number from 0 to 8. The number is how many mines lie in the (up to 8) cells above, below, left, right, and diagonal to it.

Choosing which covered cells get a mine is called a "mine placement". The total number of mines is not specified. Covered cells that touch no uncovered cell are still counted as cells where a mine may or may not be placed.

How many mine placements make every number on the uncovered cells correct? How does this count change as the board shape and the pattern of numbers change?

## See an example {#demo}

<div id="minesweeper-mine-count-demo"></div>

## Try it {#viewer}

<div id="minesweeper-mine-count-viewer"></div>

## What's next? {#questions}

- On a 2-row, 3-column board whose top row is uncovered and shows 1, 1, 1 from the left, with the bottom row covered, how many mine placements are there?
- On the same board, how does the count change if the top row is 2, 2, 2?
- On a 2-row, 4-column board whose top row is 1, 2, 2, 1, how many placements are there?
- Keeping the top-row numbers, how does the count change when one more covered row is added at the bottom?
- How does the count change as the board gets wider and the pattern of top-row numbers changes?

## Related {#source}

- MIT Hardness Group, Della Hendrickson, Andy Tockman, [Complexity of Planar Graph Orientation Consistency, Promise-Inference, and Uniqueness, with Applications to Minesweeper Variants](https://doi.org/10.4230/LIPIcs.FUN.2024.25), FUN 2024, LIPIcs 25:1–25:20.
- The paper studies how hard decision problems are for Minesweeper, such as whether a board has any mine placement fitting its numbers. This problem replaces "is there one?" with "how many are there?".
