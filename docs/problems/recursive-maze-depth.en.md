---
title: How deep does a nested maze go?
summary: In a maze that contains shrunken copies of itself, limit how many boxes you may be inside at once and study the depth needed to escape.
tags: [graphs, puzzles]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":2},"reframe_mentions":["pushdown automaton","recursive state machine"],"warnings":[{"type":"ambiguity","detail":"Unclear whether mazes of depth 0 are meant to be excluded"},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for U3. Enumeration may become heavy for n>=5"},{"type":"unverified_example","detail":"Examples for n=1,2 are unchecked. The irregular growth of the E2 maximum is a conjecture"}]}
ja_source: 96894f5f9adc
---

# How deep does a nested maze go?

## Problem {#statement}

Consider a room whose outer wall has doors 1, 2, …, n. Inside the room are "boxes" A, B, … that are exact shrunken copies of the room, and each box has doors A.1, …, A.n. The points of the room (the starting point start, the outer doors, and the box doors) are grouped by "passages"; you can move freely between points of the same passage. Every point belongs to exactly one passage (a passage may consist of a single point).

From a box door X.i you may enter box X, and you then stand on the passage of outer door i in the room one level inside. From an outer door i you may leave the box X you entered last, returning to the passage of X.i one level outside. Reaching an outer door in the outermost room means you have escaped. Entering and leaving are always optional, and each one counts as one move. The example maze M has doors 1–5 and boxes A–D, with passages {start, A.4}, {4, B.1}, {1, 2, C.3, D.1}, {3, 5, A.2, C.5}, {D.3, B.2}.

Now allow at most d boxes to be entered at the same time, and call the smallest d that allows escape the "required depth" of the maze. Among mazes with a single box A and n doors (one maze for each way of grouping the points start, 1, …, n, A.1, …, A.n into passages; points are named, and mazes where start shares a passage with an outer door, or from which escape is impossible, are excluded), how large can the required depth be?

## See an example {#demo}

<div id="recursive-maze-depth-demo"></div>

## Try it {#viewer}

<div id="recursive-maze-depth-viewer"></div>

## What's next? {#questions}

- In maze M, determine for each of d = 1, 2, 3 whether you can escape from start.
- Count the single-box mazes with 3 doors by their required depth.
- Find the largest required depth among single-box mazes with 4 doors.
- How does the largest required depth change as the number of doors n grows?
- How does the largest required depth change with two boxes A and B?

## Related {#source}

- C. Bouillaguet, O. Cosseron, [MIDTERM Is a Deterministic Technique to Exit Recursive Mazes](https://doi.org/10.4230/LIPIcs.FUN.2026.9), FUN 2026, LIPIcs 9:1–9:21.
- The paper studies how to decide quickly whether a maze containing copies of itself can be exited, and how to build an exit route. This problem adds a limit on how many boxes may be entered at once and asks how large that limit must be for each maze.
