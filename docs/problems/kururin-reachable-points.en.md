---
title: Points a nine-move piece can occupy after t seconds
summary: A piece moves a squares straight or b squares diagonally; study how many points it can occupy after exactly t seconds.
tags: [lattice points, counting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["Minkowski sum","additive combinatorics"],"warnings":[{"type":"uncertain_judgment","detail":"U3: could not fully check the range of known results; hesitated between 2 and 3 and chose 2"},{"type":"unverified_example","detail":"The irregularity in E2 is an expectation. t=3 for (1,2) is unverified"}]}
ja_source: 219afba50206
---

# Points a nine-move piece can occupy after t seconds

## Problem {#statement}

A piece sits at the origin of a square grid with no walls. Every second it chooses one of nine moves: stay in place; go a squares east, west, south or north; or go northeast, northwest, southeast or southwest, moving b squares horizontally and b squares vertically. Here a and b are fixed positive integers.

Let N(t) be the number of lattice points where the piece could be after exactly t seconds. For example, when (a, b) = (3, 2), N(1), N(2), N(3) are 9, 41, 129.

Vary a and b, examine the sequence N(1), N(2), N(3), …, and find what patterns it has and how they depend on a and b.

## See an example {#demo}

<div id="kururin-reachable-points-demo"></div>

## Try it {#viewer}

<div id="kururin-reachable-points-viewer"></div>

## What's next? {#questions}

- Find N(1), N(2), N(3) when a = 1, b = 1.
- How does the sequence for (a, b) = (2, 1) compare with that for (1, 1)?
- Can the sequences for (a, b) = (3, 2) or (1, 2) be written as formulas in t?
- If a and b have the same ratio, is the sequence the same?
- How does the sequence change if "after exactly t seconds" becomes "within t seconds"?
- If walls are placed, how should one think about whether a chosen goal can be reached within t seconds?

## Related {#source}

- Mickaël Laurent, Maher Mallem, [Finding Shortest Walks in Kuru Kuru Kururin](https://doi.org/10.4230/LIPIcs.FUN.2026.29), FUN 2026, LIPIcs 29:1–29:20.
- The paper studies how hard it is to decide whether a constantly spinning stick, moved in nine ways through a maze, can reach a goal by a deadline, and practical search methods for it. This problem removes walls and rotation, and replaces "can the goal be reached by the deadline" with "the sequence of counts of points reachable after exactly t seconds".
