---
title: Counting Single Loops Through a Grid of Dots
summary: How many loops visit every dot of an m-by-n grid exactly once and return? Explore as the board size changes.
tags: [graph theory, enumeration]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["transfer matrix","domino tilings"],"warnings":[{"type":"ambiguity","detail":"Cycles are counted as edge sets. Distinguishing direction and starting point would double the count"},{"type":"uncertain_judgment","detail":"The score 3 for E2 depends on the expectation that the growth is irregular"},{"type":"unverified_example","detail":"The hint about symmetry is only an expectation"}]}
ja_source: dbfc4cda3381
---

# Counting Single Loops Through a Grid of Dots

## Problem {#statement}

Place a dot at the center of every cell of a grid with m rows and n columns (m and n are integers, at least 2). A line may be drawn only between two dots that are next to each other up, down, left or right; diagonal lines are not allowed.

A "tour" is a single loop that follows drawn lines, passes through every dot exactly once, and returns to its starting dot. Tours are distinguished by the set of lines they use: changing only the direction of travel or the starting dot gives the same tour. On the other hand, two tours that coincide after rotating or reflecting the board are counted as different if they use different sets of lines.

Make a table of the number of tours as m and n vary, and investigate what properties the sequence of numbers has.

## See an example {#demo}

<div id="grid-loop-count-demo"></div>

## Try it {#viewer}

<div id="grid-loop-count-viewer"></div>

## What's next? {#questions}

- Find the number of tours on a board with 2 rows and 3 columns (6 dots).
- Find the number of tours on 3-by-4 and 4-by-4 boards.
- With the number of rows fixed, how does the number of tours grow as columns are added?
- For which pairs m, n is there no tour at all?
- If we go back to asking only "is there a tour?", how does the table look?

## Related {#source}

- MIT Hardness Group, J. Brunner, L. Chung, E. D. Demaine, D. Hendrickson, A. Tockman, [ASP-Completeness of Hamiltonicity in Grid Graphs, with Applications to Loop Puzzles](https://doi.org/10.4230/LIPIcs.FUN.2024.23), FUN 2024, LIPIcs 23:1–23:20.
- The paper studies how hard it is to find a loop visiting every dot once in figures made of grid dots and lines, using transformations that preserve the number of loops, and applies this to loop-drawing puzzles. This problem replaces the question it mentions, "does a full rectangular board have such a loop?", with counting how many loops an m-by-n board has.
