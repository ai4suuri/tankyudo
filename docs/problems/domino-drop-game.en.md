---
title: Two-Player Domino Drop
summary: Two players alternately drop 1×2 pieces into a w-by-h box. Which player can always win, first or second?
tags: [combinatorial games, Tetris]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["combinatorial game theory (Grundy numbers)","viewing the position as a state of height differences"],"warnings":[{"type":"ambiguity","detail":"Interpreted the overflow condition for vertical placement as a+2≤h"},{"type":"uncertain_judgment","detail":"U3: could not confirm whether a known result exists for general (w,h)"},{"type":"unverified_example","detail":"The irregularity for E2 is an expectation drawn from the small table in the problem"}]}
ja_source: 14b064c4dd82
---

# Two-Player Domino Drop

## Problem {#statement}

There is an empty box w columns wide and h rows tall. Two players take turns dropping one 1×2 piece from above. A piece lands on top of the column(s) it is dropped into.

A piece can be vertical (two cells in one column) or horizontal (one cell in each of two adjacent columns). A horizontal piece may be placed only when those two columns have equal height. No placement may stick out above the top of the box. Full rows are not cleared. A player who has no place to put a piece on their turn loses.

Determine, depending on w and h, which player — first or second — can always win.

## See an example {#demo}

<div id="domino-drop-game-demo"></div>

## Try it {#viewer}

<div id="domino-drop-game-viewer"></div>

## What's next? {#questions}

- Find which player wins when w = 2, h = 2.
- With w = 2, how does the winner change as h increases from 1?
- With w = 3 or w = 5, how does the sequence of winners change as h increases?
- How does the sequence of winners change as w increases by one?
- How does the sequence of winners change if the pieces are 1×3 instead?

## Related {#source}

- MIT Hardness Group, J. Brunner, E. D. Demaine, D. Hendrickson, J. Li, [Tetris Is Hard with Just One Piece Type](https://doi.org/10.4230/LIPIcs.FUN.2026.32), FUN 2026, LIPIcs 32:1–32:22.
- The paper studies, from the viewpoint of computational difficulty, whether a single player can clear a board or survive using only one piece type. This problem turns the one-player setting with 1×2 pieces into a two-player game in which the player who cannot move loses, and removes row clearing.
