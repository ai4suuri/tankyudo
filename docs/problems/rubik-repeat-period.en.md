---
title: Repeating a Move Sequence on a 2×2×2 Cube
summary: On a 2×2×2 cube, repeat a sequence of R and U moves; study how many runs it takes to return to solved.
tags: [Rubik's cube, permutations]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["order of a group element","cyclic equivalence classes of words"],"warnings":[{"type":"ambiguity","detail":"It is unclear whether the distribution counts all 2^L sequences with repetition or identifies cyclic shifts etc. Counting with repetition was adopted."},{"type":"missing_or_contradiction","detail":"The values for L=2 to 4 rely on the problem statement and were not recomputed in this evaluation."},{"type":"uncertain_judgment","detail":"Unsure whether E2 counts as an irregular phenomenon and whether E5's viewpoints are independent; both were lowered by one level."},{"type":"unverified_example","detail":"The correspondence of counts via R⇔U symmetry is an expectation, and part of the E2 judgment relies on it."}]}
ja_source: c9418fe5dcc0
---

# Repeating a Move Sequence on a 2×2×2 Cube

## Problem {#statement}

Take a 2×2×2 Rubik's cube. Let R be the move that turns the right face 90° clockwise as seen when facing that face, and let U be the same kind of turn of the top face. The cube as a whole is never reoriented, and the left, bottom and back parts never move.

Fix one sequence of L moves made of R and U (for example RRU), and starting from the solved state, perform it again and again. The number of runs needed to return to the solved state for the first time is called the period of the sequence.

There are 2^L sequences of length L. Find the distribution of periods when all of them are counted (each sequence once, even if periods coincide), and think about how the distribution changes as L changes.

## See an example {#demo}

<div id="rubik-repeat-period-demo"></div>

## Try it {#viewer}

<div id="rubik-repeat-period-viewer"></div>

## What's next? {#questions}

- Find the period of each length-2 sequence RR, RU, UR, UU.
- Find the distribution of periods over the 8 sequences with L=3.
- How are the periods of sequences related when letters are rotated from front to back (such as RRU and RUR)?
- How do the periods that appear differ between odd L and even L?
- If the front-face turn F may also be used, how does the distribution of periods change?

## Related {#source}

- Jenny Quan, Noah Kim, Bernardo Subercaseaux, John Mackey, [Solving Small Rubik's Cubes as Slowly as Possible](https://doi.org/10.4230/LIPIcs.FUN.2026.38), FUN 2026, LIPIcs 38:1–38:20.
- The paper asks whether a small cube can be turned so that it passes through every state exactly once and ends in the solved state. This problem replaces that "visit every state without repetition" condition with "how many runs of a fixed sequence bring the cube back to solved".
