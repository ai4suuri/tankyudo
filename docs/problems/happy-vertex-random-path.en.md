---
title: Coloring a Row of Dots Against a Random Opponent
summary: Red and a randomly coloring Blue alternately color a row of dots; maximize the expected number of red dots surrounded by red.
tags: [games, probability]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["Recursive game by splitting into intervals","Maker–Breaker positional game"],"warnings":[{"type":"ambiguity","detail":"Whether 'approximate size' means a limiting ratio or an approximate formula"},{"type":"uncertain_judgment","detail":"E2 is on the 2/3 boundary; U3 relies on the absence of known results"},{"type":"unverified_example","detail":"The parity pattern and convergence of the ratio are conjectures from the table"}]}
ja_source: a00554011fd1
---

# Coloring a Row of Dots Against a Random Opponent

## Problem {#statement}

n dots stand in a row, and neighboring dots are joined by lines (a path of length n). At first no dot is colored. A person who colors red (Red) and a machine that colors blue (Blue) take turns, starting with Red; on each turn the player picks one uncolored dot and colors it. Blue picks each uncolored dot with equal probability.

When every dot is colored, a dot that is red and whose neighbors are all red is called "happy", and the number of happy dots is Red's score (for n=1, the lone dot is happy if it is red). Red colors so as to maximize the expected score.

Tabulate the maximum expected score for n = 1, 2, 3, …, and conjecture a rule for how the value grows with n (a formula, or its approximate size in terms of n).

## See an example {#demo}

<div id="happy-vertex-random-path-demo"></div>

## Try it {#viewer}

<div id="happy-vertex-random-path-viewer"></div>

## What's next? {#questions}

- Find the maximum expected score when there are 4 dots.
- Tabulate the maximum expected score for n = 1 to 8 and see how even and odd n differ.
- How does the maximum expected score divided by n behave as n grows?
- How does the maximum expected score change when the dots form a closed ring?

## Related {#source}

- M. Hilaire, P. Montfort, N. Oijid, [On the Complexity of the Maker-Breaker Happy Vertex Game](https://doi.org/10.4230/LIPIcs.FUN.2026.24), FUN 2026, LIPIcs 24:1–24:20.
- The paper studies how hard it is to compute the score of a game in which two players alternately color dots, one trying to create happy dots and the other trying to prevent them, on various graphs. This problem replaces the best-playing opponent with a machine that colors at random.
