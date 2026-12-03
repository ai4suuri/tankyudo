---
title: A Token Walk on a Grid Where Each Cell Can Be Entered Twice
summary: Two players move a token on a grid where each cell may be entered at most twice; how does the winner depend on the board size?
tags: [combinatorial games, grids]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["Game on a graph (Geography type)","Impartial game"],"warnings":[{"type":"ambiguity","detail":"The pass count is read as the number of entries; a reading that counts both entering and leaving is also possible"},{"type":"missing_or_contradiction","detail":"The range of answers sought (how many boards to classify) is not stated"},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for E2 and E5"},{"type":"unverified_example","detail":"The irregularity in E2 and the change of winner with k are based on expectations"}]}
ja_source: 49782cd32327
---

# A Token Walk on a Grid Where Each Cell Can Be Entered Twice

## Problem {#statement}

There is a board of m rows and n columns, with one token on the top-left corner cell. Each cell records how many times it has been entered. At the start the top-left cell has count 1 and every other cell has count 0.

Players A and B, starting with A, take turns moving the token one cell up, down, left, or right. The token may not move to a cell whose count is already 2. After a move, the count of the destination cell increases by 1. A player who cannot move on their turn loses (on a 1×1 board, A loses).

Assuming both play optimally, investigate which player wins depending on m and n, and compare with the case where each cell can be entered only once (including no return to the starting cell).

## See an example {#demo}

<div id="twice-grid-walk-demo"></div>

## Try it {#viewer}

<div id="twice-grid-walk-viewer"></div>

## What's next? {#questions}

- On a 1×2 board, how does the token move, on which move does it stop, and who wins?
- On a 1×n board, how does the winner change with n?
- On a 2×n board, how does the winner change with n?
- Is there a board where the winner differs from the enter-only-once case?
- If the limit on entries is changed from 2 to 3, how does the winner change?

## Related {#source}

- Daniël I. Andel, Benjamin G. Rin, [Hive Is PSPACE-Hard](https://doi.org/10.4230/LIPIcs.FUN.2026.3), FUN 2026, LIPIcs 3:1–3:20.
- The paper shows that deciding the winner in the board game Hive is computationally very hard, by way of "Generalized Geography", a game on a graph in which marked points may never be entered again. This problem plays that game on a rectangular grid and replaces "never enter again" with "each cell may be entered at most twice".
