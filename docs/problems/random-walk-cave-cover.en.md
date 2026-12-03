---
title: A Patrol Robot Wandering a Cave at Random
summary: A robot moves at random each second through a cave of cubic rooms. What is the expected time to visit every room?
tags: [probability, random walk]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["electrical circuits (effective resistance)","Markov chains"],"warnings":[{"type":"ambiguity","detail":"Read \"investigate as a function\" as an inquiry covering both exact formulas and rough growth rates"},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for E3. Since the contents of the verified examples were withheld, the basis for a one-sentence comparison was weak, so 2 was chosen"},{"type":"unverified_example","detail":"E2 and U2 rely on simulation values and expectations"}]}
ja_source: 16e8db6120dc
---

# A Patrol Robot Wandering a Cave at Random

## Problem {#statement}

A cave consists of cubic rooms of side 1 stacked X long, Y wide and Z high (X×Y×Z rooms in all). The patrol robot cannot tell directions, so every second it moves to one of the rooms sharing a face with its current room (rooms outside the cave do not count), chosen with equal probability.

The robot starts at time 0 from the corner room (0,0,0), which counts as visited at time 0. The number of seconds until every room has been visited at least once is called the cover time.

Investigate the expected cover time as a function of the cave size X, Y, Z. Compare a cave in a single row (Y = Z = 1), a flat cave (Z = 1), and a 3D cave.

## See an example {#demo}

<div id="random-walk-cave-cover-demo"></div>

## Try it {#viewer}

<div id="random-walk-cave-cover-viewer"></div>

## What's next? {#questions}

- Find the expected cover time for a row of 3 rooms (X = 3, Y = Z = 1) starting from an end room.
- Express the expected cover time for a row of n rooms as a formula in n.
- For an n×n floor and an n×n×n cube, how fast does the expectation grow with the number of rooms?
- How does the expectation change if the robot starts from the center room instead of a corner?
- For a flat X×Y cave, how does the expectation change if the side ratio varies while the number of rooms stays the same?

## Related {#source}

- Q. Bramas, S. Devismes, A. Durand, P. Lafourcade, A. Lamani, [77 Shades of Grey](https://doi.org/10.4230/LIPIcs.FUN.2026.10), FUN 2026, LIPIcs 10:1–10:19.
- The paper studies how three luminous robots with no sense of direction can patrol a 3D grid-shaped cave forever using fixed rules, where moves whose direction is not determined are decided by an opponent choosing the worst option. This problem uses a single robot instead and lets each move be chosen at random with equal probability.
