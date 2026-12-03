---
title: Counting loops through a grid
summary: On an m-by-n board, how many loops pass through every cell exactly once and return? Study it by board size.
tags: [enumeration, graphs]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["transfer matrix","bipartiteness of the graph"],"warnings":[{"type":"ambiguity","detail":"Unclear whether rotations and reflections are identified; interpreted as identifying by edge set"},{"type":"ambiguity","detail":"Unclear whether the 'pattern' is in n for fixed m or in both variables"},{"type":"uncertain_judgment","detail":"E2 set to 2 because prospects for irregular phenomena are unclear"},{"type":"unverified_example","detail":"E2 and U3 partly rely on expected behaviour on large boards"}]}
ja_source: 6c97ee05fac6
---

# Counting loops through a grid

## Problem {#statement}

Take a board of m rows and n columns of cells (m, n are integers at least 2). Join cells that are next to each other horizontally or vertically with lines, and make a loop that starts at one cell, passes through every cell exactly once, and returns to the start. We call this a "full loop".

Loops that differ only in the starting cell or the direction of travel, but draw the same lines on the board, count as the same full loop. On the other hand, two loops that match after rotating or flipping the board count as different if their lines differ.

As m and n change, how many full loops are there? Investigate what patterns appear in the sequence of these numbers.

## See an example {#demo}

<div id="hamilton-loop-grid-demo"></div>

## Try it {#viewer}

<div id="hamilton-loop-grid-viewer"></div>

## What's next? {#questions}

- Find the number of full loops on a 2×3 board.
- Find the number of full loops on a 3×4 board.
- With 3 rows fixed, how does the number change as columns are added?
- On a 4-row board, how does the number change each time one column is added?
- On boards with some cells missing, how does the existence of a full loop change?

## Related {#source}

- M. Deurloo, M. Donkers, M. Maarse, B. G. Rin, K. Schutte, [Hamiltonian Paths and Cycles in NP-Complete Puzzles](https://doi.org/10.4230/LIPIcs.FUN.2024.11), FUN 2024, LIPIcs 291, 11:1–11:25.
- The paper uses the problem of deciding whether a board made from part of a grid (each cell with at most 3 neighbours) has a full loop, to show that several pen-and-paper puzzles are computationally hard. This problem replaces "is there one?" with "how many are there?" on rectangular boards.
