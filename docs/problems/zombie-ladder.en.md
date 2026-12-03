---
title: Zombie Tag on a Ladder
summary: On a two-row ladder of dots, how many rounds do zombies that can only close in need to catch a survivor?
tags: [graphs, pursuit games]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["Cops and Robbers game","Cartesian product of graphs"],"warnings":[{"type":"ambiguity","detail":"How rounds are counted is undefined. Adopted: the number of completed zombie turns"},{"type":"uncertain_judgment","detail":"E2 set to 2 because the prospect of irregular behaviour is unclear"},{"type":"unverified_example","detail":"Hints of periodicity and the unsolved range in U3 depend on expectations"}]}
ja_source: 49f25c4bf4d5
---

# Zombie Tag on a Ladder

## Problem {#statement}

Arrange dots in 2 rows and n columns and join dots that are neighbours up, down, left or right with lines: a "ladder" with 2n dots. The distance between two dots is the fewest lines you pass along a route between them.

The zombie side first places all its zombie pieces on any dots (stacking is allowed); seeing this, the survivor side places one survivor piece. Then "zombie turn → survivor turn" is repeated, each pair being one round. On the zombie turn every zombie must move to a neighbouring dot, and that dot must lower its distance to the survivor by exactly 1 (if several qualify, the zombie side chooses). On the survivor turn the survivor stays or moves to a neighbouring dot. Both sides see all pieces. If a zombie and the survivor are on the same dot, the zombie side wins. Rounds are counted as the number of zombie turns completed until capture.

For those n where two zombies have a placement that always catches the survivor however it moves, find, for each n, the minimum number of rounds to capture when the zombie side chooses its placement and moves well and the survivor side escapes as long as possible.

## See an example {#demo}

<div id="zombie-ladder-demo"></div>

## Try it {#viewer}

<div id="zombie-ladder-viewer"></div>

## What's next? {#questions}

- For n = 2 (a square of 4 dots) with one zombie on a corner, where can the survivor start so as to escape forever?
- With one zombie, is there a starting placement that always wins for the zombie side?
- With two zombies, how does the minimum number of rounds grow with n?
- On a grid with 3 rows and n columns, is there a placement with which one zombie always wins?
- If the ladder is replaced by n dots joined in a ring, how do the number of zombies needed and the rounds to capture change?

## Related {#source}

- Fengyi Liu, Avery Miller, [Replacing Cops with Zombies](https://doi.org/10.4230/LIPIcs.FUN.2026.30), FUN 2026, LIPIcs 30:1–30:12.
- The paper studies this game, where zombies must always move along a shortest route, on graphs of rings joined at one dot and on rectangular grids, and estimates roughly how large the number of pieces plus the time to capture must be. This problem replaces the ring setting considered in the paper with a 2×n ladder and asks for concrete round counts for each small n.
