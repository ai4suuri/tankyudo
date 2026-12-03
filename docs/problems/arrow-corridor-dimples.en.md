---
title: Arrow corridor with dimples
summary: A crossbow with a 6-step card guards a corridor; find the fewest moves to the goal and how many shortest walks exist.
tags: [puzzle games, shortest paths]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 2, "E3": 2, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 3}, "reframe_mentions": ["shortest path in the state-space graph", "scheduling with periodic time constraints"], "warnings": [{"type": "ambiguity", "detail": "A crossbow with card 0 is read as triggered only in step (iv). Walks are counted as distinct move sequences"}, {"type": "uncertain_judgment", "detail": "E2 is 2 because the behavior of g is not settled"}, {"type": "unverified_example", "detail": "Examples with d≠3 and unreachable cases are unverified; parts of E6 and U2 rely on expectations"}]}
ja_source: 9fd49315611e
---

# Arrow corridor with dimples

## Problem {#statement}

The board is a grid; each cell is floor, wall, or a crossbow. The piece moves only on floor. The "range" of a right-facing crossbow is the floor cells in a line to its right, up to the first wall. The crossbow carries a card 0–5, initially 0. Each turn: (i) move the piece one cell up, down, left or right onto floor (staying is not allowed); (ii) if the new cell is in range and the card is 1, the arrow hits and you lose; (iii) otherwise, if the card is not 0, increase it by 1 (after 5 comes 0); (iv) if the new cell is in range and the card is 0, set it to 1.

The board has 3 rows. The middle row is the crossbow at the left end followed by a corridor of length n (all in range); the goal is the right end of the corridor. The start is directly below corridor cell 1. In the top row, only the cells directly above corridor cells 1, 4, 7, … (up to n) are floor, called "dimples"; the rest are walls. The start and the dimples are out of range.

Among the walks from start to goal without losing, let f(n) be the fewest number of moves, and g(n) the number of walks (move sequences) reaching the goal in that many moves. Investigate whether f(n) and g(n) can be expressed as formulas in n.

## See an example {#demo}

<div id="arrow-corridor-dimples-demo"></div>

## Try it {#viewer}

<div id="arrow-corridor-dimples-viewer"></div>

## What's next? {#questions}

- Find f(2) and g(2) for n=2.
- Find f(n) and g(n) for n=2 to 12 and spot the pattern of growth.
- Express f(n) and g(n) as formulas in n.
- How do f(n) and g(n) change if the dimple spacing is 2 or 4 instead of 3?
- However wide the dimple spacing gets, can the goal be reached for every n?

## Related {#source}

- Christian Ikenmeyer, Dylan Khangure, [Advanced Spikes 'n' Stuff: An NP-Hard Puzzle Game in Which All Tutorials Are Efficiently Solvable](https://doi.org/10.4230/LIPIcs.FUN.2024.18), FUN 2024, LIPIcs 291, 18:1–18:13.
- The paper shows that, in a puzzle game with spikes and two kinds of crossbow traps, deciding whether the goal is reachable is NP-complete with all three traps, and polynomial-time solvable when any one is removed. This problem narrows it to a small board with a single horizontal crossbow, and replaces "can you reach the goal?" with "the fewest moves, and the number of walks with that many moves."
