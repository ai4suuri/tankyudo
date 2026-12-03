---
title: Lowest stack in a falling-block puzzle with one piece type
summary: Drop n copies of a single piece type, take the lowest possible final height H(n), and predict the pattern.
tags: [combinatorial games, sequence prediction]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["state transition graph","counting by residue classes"],"warnings":[{"type":"ambiguity","detail":"Interpreted 'without knowing n' as achieving the optimum for all n simultaneously"},{"type":"uncertain_judgment","detail":"E2: the irregularity for I piece, w=5 may only be an artifact of small n"},{"type":"unverified_example","detail":"For examples 2 and 4, n≥2 and the branching in the unknown-n case are only expected"}]}
ja_source: 6f9193990a44
---

# Lowest stack in a falling-block puzzle with one piece type

## Problem {#statement}

Pieces of a single type are dropped one at a time onto an empty board with w columns and 8 rows. The piece is fixed to be either the "I piece", a bar of 4 cells (horizontal or vertical; horizontal only when w ≥ 4), or the "O piece", a 2×2 square. Each time, the player chooses the orientation and the column of the piece's leftmost cell. The piece, placed so that it stays within the board's sides, falls straight down and stops when it hits the floor or a filled cell.

If, right after stopping, any cell of the piece sticks out above the top of the board, the player loses. Otherwise, every completely filled row vanishes, and the cells above move down one row each.

After placing exactly n pieces without losing, the final height is the row number, counted from the bottom, of the highest filled cell (0 if the board is empty). The player knows n from the start and wants the final height as low as possible. Let H(n) be that minimum.

Fix the piece type and w, and predict the pattern of the sequence H(1), H(2), H(3), … from small cases. Also consider whether, if the player places pieces one by one without knowing n, there is a way of placing that achieves H(n) no matter at which n the game ends.

## See an example {#demo}

<div id="single-piece-drop-heights-demo"></div>

## Try it {#viewer}

<div id="single-piece-drop-heights-viewer"></div>

## What's next? {#questions}

- For the I piece with w = 5, find H(1), H(2), H(3).
- What does the sequence H(n) look like for the I piece with w = 4, and for the O piece with w = 4?
- For the I piece with w = 5 or w = 6, after how many terms does H(n) repeat?
- For which piece types and widths can H(n) be achieved for every n without knowing n?
- How does the sequence H(n) change if the board height is 4 rows instead of 8?

## Related {#source}

- Matthias Gehnen, Luca Venier, [Tetris Is Not Competitive](https://doi.org/10.4230/LIPIcs.FUN.2024.16), FUN 2024, LIPIcs 291, 16:1–16:16.
- The paper studies the gap between a player who places pieces without knowing the next ones and a player who knows the whole sequence in advance, and it also treats minimizing the final height when only one piece type is used. This problem replaces comparing a single minimum value with listing the minimum for each n as a sequence and predicting its pattern.
