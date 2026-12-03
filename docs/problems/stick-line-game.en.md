---
title: A Game of Growing Sticks on a Strip
summary: Players alternately place ever-longer sticks on a strip; whoever cannot place loses. Which side wins for each length?
tags: [combinatorial games, board games]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 3, "E3": 2, "E4": 3, "E5": 2, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 3}, "reframe_mentions": ["Combinatorial game theory (Grundy numbers)", "Splitting tree of intervals"], "warnings": [{"type": "ambiguity", "detail": "Turn t is read as the overall move count. Reading it as each player's own move count would change the question"}, {"type": "uncertain_judgment", "detail": "Unsure in E5 whether case analysis counts as an independent viewpoint. 'No known result' in U3 is an expectation"}, {"type": "unverified_example", "detail": "The variant (length t only) is unverified. The irregularity in E2 relies on the given data for L≦30"}]}
ja_source: 7825aae98ad2
---

# A Game of Growing Sticks on a Strip

## Problem {#statement}

There is a strip of L cells in a single row. The first and second players take turns placing one stick each. Turns are counted 1, 2, 3, … across both players; odd turns belong to the first player and even turns to the second.

On turn t, the stick may have length t or t+1, chosen by the player. It may be placed anywhere on the strip as long as it covers consecutive empty cells; it may not overlap a stick already placed. A player who has no place to put a stick on their turn loses.

Determine, depending on L, which player can always win.

## See an example {#demo}

<div id="stick-line-game-demo"></div>

## Try it {#viewer}

<div id="stick-line-game-viewer"></div>

## What's next? {#questions}

- For L=5, which player can always win?
- For each L from 1 to 10, find the player who can always win.
- How do the values of L where the first player cannot force a win appear as L grows?
- If the stick length is restricted to t only, how does the winning side change?
- On an n×n board with rectangles of area t or t+1 instead of a strip, how does the winning side change?

## Related {#source}

- T. Garrison, M. J. H. Heule, B. Subercaseaux, [PackIt!: Gamified Rectangle Packing](https://doi.org/10.4230/LIPIcs.FUN.2024.14), FUN 2024, LIPIcs 14:1–14:19.
- The paper studies a game where, on turn t, a rectangle of area t or t+1 is placed on an n×n grid, mainly asking whether the grid can be filled exactly. This problem replaces the grid with a strip of length L and asks which side wins the two-player game.
