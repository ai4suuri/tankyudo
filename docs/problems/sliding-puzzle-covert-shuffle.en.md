---
title: Scrambling a Sliding Puzzle Without Anyone Knowing
summary: How many cyclic shuffles are needed to pick a solvable arrangement of a 2×3 sliding puzzle uniformly at random?
tags: [permutations, probability]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":2},"U":{"U1":2,"U2":3,"U3":2},"reframe_mentions":["group factorization","alternating group"],"warnings":[{"type":"ambiguity","detail":"\"Minimum\" was read as exact uniformity; it could also be read as approximate uniformity"},{"type":"missing_or_contradiction","detail":"The direction in which g^r acts and the initial row are undefined"},{"type":"uncertain_judgment","detail":"For U3, the scope of known results is unclear"},{"type":"unverified_example","detail":"E2 and E6 rely on expectations"}]}
ja_source: 0b52f460917b
---

# Scrambling a Sliding Puzzle Without Anyone Knowing

## Problem {#statement}

Consider a sliding puzzle on a board 2 cells high and 3 cells wide, with tiles 1–5 and the bottom-right cell empty. You slide a tile next to the empty cell into it, aiming to line up 1–5 in order. An arrangement that can be brought to the solved state, with the bottom-right cell still empty, is called a "solvable arrangement".

Turn tiles 1–5 face down, line them up in numerical order, perform several "cyclic shuffles" in turn, and then place the i-th tile of the row on the i-th cell of the board (cells numbered row by row from the top left). For a cyclic shuffle, fix a rearrangement g of the row (moving the i-th tile to position g(i)); if repeating g k times first returns the row to its start, apply g r times, where r is chosen uniformly from 0 to k−1 so that nobody knows it. You may choose g freely for each shuffle, but no unsolvable arrangement may ever be possible.

What is the minimum number of cyclic shuffles needed so that only solvable arrangements appear, each with exactly equal probability? Also construct one such procedure.

## See an example {#demo}

<div id="sliding-puzzle-covert-shuffle-demo"></div>

## Try it {#viewer}

<div id="sliding-puzzle-covert-shuffle-viewer"></div>

## What's next? {#questions}

- On a 2×2 board (3 tiles), list all solvable arrangements and construct a cyclic-shuffle procedure that produces exactly those with equal probability.
- On the 2×3 board, find the total number of solvable arrangements.
- How does the minimum number change for boards 2×2, 2×4, 3×3 (3, 7, 8 tiles)?
- If the board is returned to the original 15 Puzzle (4×4 board, 15 tiles), how does the minimum number change?

## Related {#source}

- K. Shinagawa, K. Kanai, K. Miyamoto, K. Nuida, [How to Covertly and Uniformly Scramble the 15 Puzzle and Rubik's Cube](https://doi.org/10.4230/LIPIcs.FUN.2024.30), FUN 2024, LIPIcs 30:1–30:15.
- The paper builds procedures, as sequences of cyclic shuffles, that produce a solvable state of the 15 Puzzle (4×4 board) and of Rubik's Cube uniformly at random while keeping it hidden. This problem shrinks the board to 2×3 and others, and asks for the minimum number of shuffles.
