---
title: Clearing a Board Full of Knights Down to One
summary: Knights fill a rectangular board and capture each other at most twice each; for which boards can one remain?
tags: [combinatorial games, chess]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["solitaire on a graph"],"warnings":[{"type":"ambiguity","detail":"Interpreted jump squares as limited to squares on the board"},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for E2. For U3, could not fully confirm whether known results exist"},{"type":"unverified_example","detail":"The parity clue and the irregularity of the transitions between patterns rely on expectation"}]}
ja_source: fcb1091c4429
---

# Clearing a Board Full of Knights Down to One

## Problem {#statement}

Place one chess knight on every square of a rectangular board with a rows and b columns (a, b positive integers, a×b ≥ 2). A knight can jump to a square on the board that is 2 away in one direction and 1 away in the other. Every piece starts with 2 points.

In one move, choose a piece with at least 1 point and let it capture a piece on a square it can jump to. The capturing piece moves to that square and loses 1 point. The captured piece leaves the board together with its points; the capturing piece gains no points.

For which pairs a, b can exactly one piece be left?

## See an example {#demo}

<div id="knight-two-captures-demo"></div>

## Try it {#viewer}

<div id="knight-two-captures-viewer"></div>

## What's next? {#questions}

- On a 2 × 3 board, can you get down to one piece? If not, find the fewest pieces you can reach.
- Find the fewest pieces you can reach on 3 × 3 and 3 × 4 boards.
- With 2 rows, how does the fewest number of pieces change as the board gets longer?
- Where is the boundary between boards that can be cleared to one piece and boards that cannot?
- If the starting points are changed from 2 to another number, how do the clearable boards change?

## Related {#source}

- Kolja Kühn, Wendy Yi, [Completing the Complexity Classification of 2-Solo Chess: Knights and Kings Are Hard](https://doi.org/10.4230/LIPIcs.FUN.2026.27), FUN 2026, LIPIcs 27:1–27:21.
- The paper shows that, in a one-player chess game where each piece may capture at most twice, deciding whether an arbitrary position of only knights (or only kings) can be reduced to one piece is NP-complete (in a family of hard problems with no known efficient method). This problem restricts the position to a completely filled rectangular board and asks how the answer depends on the board size.
