---
title: Placing Coins That Vanish When Colors Gather
summary: Place red and blue coins in order; same colors gather and vanish. Compare how many color sequences can be fully placed on 1-row and 2-row boards.
tags: [combinatorial games, counting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["finite automaton (regular language)","state transition graph"],"warnings":[{"type":"ambiguity","detail":"The offline interpretation is adopted. Under the online interpretation the question changes"},{"type":"missing_or_contradiction","detail":"The treatment of L=0 and what exactly is to be 'compared' are unclear"},{"type":"uncertain_judgment","detail":"E5 is 2 because the prospect of moving between viewpoints is weak, E2 is 2 for lack of evidence of irregular phenomena, U3 is provisional because the survey of known results is not exhaustive"},{"type":"unverified_example","detail":"The symmetry hint is only an expectation"}]}
ja_source: 235be4782ee8
---

# Placing Coins That Vanish When Colors Gather

## Problem {#statement}

The board is either a single row of m cells ("1 × m") or a grid of 2 rows and m columns ("2 × m") in which cells sharing a side are neighbors. All cells start empty. Red or blue coins are handed over one at a time, in a fixed order of colors.

Each coin is placed on an empty cell of your choice. The moment it is placed, every stack of the same color on a directly neighboring cell (up, down, left, right) moves on top of the new coin, forming one stack (stacks of the other color do not move). When a stack's height (number of coins) reaches t or more, it vanishes at once and the cell becomes empty. If there is no empty cell when a coin must be placed, you fail; if you can place every coin, you succeed. The whole color sequence is known from the start, and you may choose placements with it in mind.

Let t = 3. Among the 2^L color sequences of length L, how many can succeed with well-chosen placements? Compare the 1-row board with the 2-row board while varying m and L.

## See an example {#demo}

<div id="coin-stack-rows-demo"></div>

## Try it {#viewer}

<div id="coin-stack-rows-viewer"></div>

## What's next? {#questions}

- With t = 3 on a 1 × 2 board, can the sequence "red, blue, red" be placed to the end?
- On a 1 × 2 board, how does the number of successful sequences change with L?
- On a 1 × 3 board, what shapes do the sequences that cannot succeed have?
- Find the number of successful sequences on a 1 × m board as a formula in m and L.
- How does the difference between 1-row and 2-row boards change when t is 2 or 4?
- How does the number of successful sequences change if the board is a ring of cells (the two ends are also neighbors)?

## Related {#source}

- Linus Klocker, Simon Dominik Fink, [Hexasort – the Complexity of Stacking Colors on Graphs](https://doi.org/10.4230/LIPIcs.FUN.2026.26), FUN 2026, LIPIcs 26:1–26:12.
- The paper studies the computational difficulty of Hexasort, a game in which colored stacks are placed in order on the vertices of a general graph, neighboring stacks of the same color merge, and they vanish at a fixed height. This problem restricts it to two colors of height-1 coins, changes the board from a single row to a 2-row grid, and compares the numbers of color sequences that can succeed.
