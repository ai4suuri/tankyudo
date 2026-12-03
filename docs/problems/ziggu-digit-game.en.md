---
title: A Two-Player Game Along a Maze of Digits
summary: Change a string of digits 0–3 by 1 at a time under fixed rules; whoever makes 33…3 wins. Which player wins?
tags: [combinatorial games, Gray codes]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":2},"reframe_mentions":["state graph","Gray code (Tower of Hanoi type)"],"warnings":[{"type":"uncertain_judgment","detail":"E2: the rules are simple, so irregularities at changes of type may hardly appear"},{"type":"uncertain_judgment","detail":"U3: reducing to a known structure may close the original question quickly"},{"type":"unverified_example","detail":"Examples for modified mazes are unverified; E6 and U3 are based on expectation"}]}
ja_source: ec7c1e3e9f7f
---

# A Two-Player Game Along a Maze of Digits

## Problem {#statement}

We use a row of n digits, each from 0 to 3. The row always satisfies "only 3s may appear to the right of a 3" (0213 and 1033 are fine, 0310 is not).

In one move you pick one digit and increase or decrease it by 1. This is allowed only when all of the following hold. If it has a left neighbour, that neighbour is not 3. If it has a right neighbour, a change between 0 and 1 or between 2 and 3 needs the right neighbour to be 3, and a change between 1 and 2 needs it to be 0. The new row still satisfies "only 3s to the right of a 3". For n=1 the digit moves freely 0→1→2→3.

Two players start from 00…0 and move alternately. A move that produces a row that has already appeared (including the starting row) is not allowed. Whoever makes 33…3 wins; a player with no legal move on their turn loses.

Depending on n, which player—first or second—can always win?

## See an example {#demo}

<div id="ziggu-digit-game-demo"></div>

## Try it {#viewer}

<div id="ziggu-digit-game-viewer"></div>

## What's next? {#questions}

- For n=1, which player wins?
- For n=2, which player wins?
- How does the winning side change for n=3 and n=4?
- For general n, find the side that can always win and how it wins.
- If making 33…3 instead loses, how does the winning side change?

## Related {#source}

- Madeleine Goertz, Aaron Williams, [The Quaternary Gray Code and Ziggu Puzzles](https://doi.org/10.4230/LIPIcs.FUN.2026.22), FUN 2026, LIPIcs 22:1–22:22.
- The paper encodes the states of one-player puzzles built from S-shaped mazes (Ziggu puzzles) as strings of digits 0–3 and studies their shortest and longest solutions. This problem turns the one-player puzzle into a two-player game in which no row may be repeated.
