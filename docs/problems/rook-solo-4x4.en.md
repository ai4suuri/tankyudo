---
title: Rook-only Solo Chess on a 4×4 Board
summary: Place k rooks at random on a 4×4 board; how does the probability p(k) of capturing down to one piece change with k?
tags: [probability, puzzle games]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 3, "E3": 2, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 3}, "reframe_mentions": ["graph connectivity", "peg solitaire"], "warnings": [{"type": "uncertain_judgment", "detail": "Boundary between 2 and 3 for E3"}, {"type": "unverified_example", "detail": "k=9 to 16 and k>=3 on the 3×3 board are unverified, so E2 and U2 rely on expectations"}]}
ja_source: 1577dab92ab1
---

# Rook-only Solo Chess on a 4×4 Board

## Problem {#statement}

Place some rook pieces on a 4×4 grid board, at most one piece per square. Every piece has a "remaining captures" count, which starts at 2 for all pieces.

In one move, choose a piece X with at least 1 remaining capture, and capture a piece Y that is in the same row or column as X with no other piece between them. Y is removed from the board, X moves to Y's square, and X's remaining captures go down by 1. No moves other than captures are allowed. Keep moving; you succeed if you can reduce the board to a single piece.

Choose k of the 16 squares, every choice equally likely, and place rooks there. Let p(k) be the probability that success is possible. As k runs from 2 to 16, how does p(k) change?

## See an example {#demo}

<div id="rook-solo-4x4-demo"></div>

## Try it {#viewer}

<div id="rook-solo-4x4-viewer"></div>

## What's next? {#questions}

- Find p(2) for k=2.
- Find p(3) and p(4) for k=3 and k=4.
- As k runs from 2 to 16, does p(k) keep increasing with k?
- How does the behavior of p(k) change on a 3×3 board?
- How does the behavior of p(k) change if the initial remaining captures are 1 or 3?

## Related {#source}

- D. Bilò, L. Di Donato, L. Gualà, S. Leucci, [Uniform-Budget Solo Chess with Only Rooks or Only Knights Is Hard](https://doi.org/10.4230/LIPIcs.FUN.2024.4), FUN 2024, LIPIcs 4:1–4:19.
- The paper studies deciding whether a single given arrangement can be reduced to one piece, and shows this is computationally hard (NP-hard) even with only rooks all starting with 2 remaining captures. This problem replaces the given arrangement with a random arrangement on a 4×4 board and asks for the probability of success.
