---
title: A Grid Shading Game Without Touching
summary: Players alternately shade cells so shaded cells never touch and white cells stay connected; who wins on each board size?
tags: [combinatorial games, pencil puzzles]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["vertex-selection game on a graph","placement rules of Hitori (puzzle)"],"warnings":[{"type":"ambiguity","detail":"\"No cell left to shade\" is interpreted as having no legal move"},{"type":"missing_or_contradiction","detail":"It is not stated that on 1×1 there is no first move"},{"type":"uncertain_judgment","detail":"The rare-pattern judgment for E2 relies only on the given 2×n data"},{"type":"unverified_example","detail":"Results for 2×n and larger were only checked against the problem text, not computed independently"}]}
ja_source: 9bffb10c05ef
---

# A Grid Shading Game Without Touching

## Problem {#statement}

Start with an all-white grid of m rows and n columns. The first and second players take turns choosing one white cell and shading it black.

After each move, the board must satisfy two conditions. (1) No two black cells are adjacent up, down, left, or right (touching diagonally is fine). (2) At least one white cell remains, and all white cells are connected through up/down/left/right steps. A player who, on their turn, has no move satisfying both conditions loses. For example, on a 1×1 board the first player cannot move at all.

With best play from both sides, who wins: the first player or the second? Investigate how the answer depends on m and n.

## See an example {#demo}

<div id="shading-turn-game-demo"></div>

## Try it {#viewer}

<div id="shading-turn-game-viewer"></div>

## What's next? {#questions}

- On a 1×3 board, examine every first move and determine who wins.
- On a 1×n board, how does the winner change with n?
- On a 2×n board, how does the winner change with n?
- Who wins on the 3×3, 3×4, and 4×4 boards?
- If one person shades as many cells as possible while keeping conditions (1)(2), how many final patterns are there on an m×n board?
- How does the outcome change on non-rectangular boards such as an L shape?

## Related {#source}

- Kosuke Susukita, [An ASP-Completeness Framework for Dynasty Puzzles](https://doi.org/10.4230/LIPIcs.FUN.2026.40), FUN 2026, LIPIcs 40:1–40:20.
- The paper studies puzzles sharing the rule that black cells never touch and white cells stay connected (Hitori, Heyawake, Kurodoko, and others), giving a way to prove their hardness while preserving the number of solutions. This problem turns the one-player task of finding a valid shading into a two-player game in which players shade one cell at a time and the one who cannot move loses.
