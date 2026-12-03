---
title: A Crossing Game That Keeps Both Banks Connected
summary: Players alternately ferry one person across, keeping both banks connected. Who wins on each graph?
tags: [graphs, combinatorial games]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["Vertex removal orders (shelling, elimination orders)","Sums of games in combinatorial game theory"],"warnings":[{"type":"ambiguity","detail":"Adopted the reading that a bank with one person counts as connected. It is unclear whether the question asks for a classification of all graphs or a decision for each family"},{"type":"missing_or_contradiction","detail":"The scope of \"depending on the graph\" is not specified"},{"type":"uncertain_judgment","detail":"Hesitated over the independence of viewpoints in E5 and gave 2. For U3, known literature was not checked exhaustively"},{"type":"unverified_example","detail":"Trees on 5 vertices not checked. The frequency of exceptional types in E2 is an estimate"}]}
ja_source: af8d6fdd64ce
---

# A Crossing Game That Keeps Both Banks Connected

## Problem {#statement}

Draw the acquaintances among some people as a graph: dots are people and lines join people who know each other directly. The graph is in one piece, and at the start everyone is on the left bank of a river.

Two players, A and B, take turns, A first. On a turn, a player picks one person on the left bank and moves them to the right bank; nobody is ever moved back. Right after the move, the people left on the left bank must all be linked using only lines between people on that bank, and the same must hold for the right bank (a bank with zero or one person counts as linked). A player who has no such move on their turn loses.

Depending on the graph, determine which player, the first (A) or the second (B), can always win.

## See an example {#demo}

<div id="ferry-connected-game-demo"></div>

## Try it {#viewer}

<div id="ferry-connected-game-viewer"></div>

## What's next? {#questions}

- When three people stand in a row and only neighbours know each other, who wins?
- For n people in a row, or n people in a ring, how does the winner depend on n?
- Who wins when everyone knows everyone, or on the 2×n and 3×3 grids?
- Who wins on a star, where one person knows three or more others who do not know each other?
- If one more person stands in the middle of a ring of n people and knows all of them, how does the winner depend on n?

## Related {#source}

- N. Balachandran, A. Dargad, U. Larsson, N. Misra, U. Shankar, [Ferry Cover with Connectivity Constraints](https://doi.org/10.4230/LIPIcs.FUN.2026.6), FUN 2026, LIPIcs 6:1–6:19.
- The paper studies how many seats a boat needs for one boatman to ferry everyone while both banks stay connected. This problem replaces the boatman with two players who alternately move one person each.
