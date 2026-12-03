---
title: Three in a Row on a Bottom-Up Shelf
summary: On a w-column, h-row shelf filled from the bottom, can the attacker line up three? Study it by board size.
tags: [combinatorial games, tic-tac-toe]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["Combinatorial games (Maker–Breaker type)","Games on hypergraphs"],"warnings":[{"type":"uncertain_judgment","detail":"U3: exhaustive search cost grows rapidly for large boards or k≥4, so few instances can be tried; scored 2"},{"type":"unverified_example","detail":"The k=4, (4,4) example is unverified. E2 and the symmetry hint are based on expectations"}]}
ja_source: dc10bad93b14
---

# Three in a Row on a Bottom-Up Shelf

## Problem {#statement}

A shelf has w columns and h rows of slots (w ≥ 3, h ≥ 1). Two players, the Attacker and the Defender, take turns, Attacker first, each placing one ball of their own color into a slot. A ball may only go into the lowest empty slot of some column.

If the Attacker fills three consecutive slots in a line — vertical, horizontal, or diagonal (both up-right and down-right) — with her own balls only, the Attacker wins. If the shelf fills up without that happening, the Defender wins.

When both play optimally, determine who wins, as a function of w and h.

## See an example {#demo}

<div id="shelf-three-in-a-row-demo"></div>

## Try it {#viewer}

<div id="shelf-three-in-a-row-viewer"></div>

## What's next? {#questions}

- Find who wins when w=3, h=2.
- When h=1, does the winner change with w?
- As h increases one at a time, where does the winner switch?
- Does the outcome seem to be decided by w or by h?
- If the goal is k in a row instead of three, how does the outcome change?

## Related {#source}

- G. Bagan, E. Duchêne, F. Galliot, V. Gledel, M. Mikalački, N. Oijid, A. Parreau, M. Stojaković, [Poset Positional Games](https://doi.org/10.4230/LIPIcs.FUN.2024.2), FUN 2024, LIPIcs 2:1–2:12.
- The paper studies claiming games with restrictions on the order of moves, and gives a result for a Connect-4-like k-in-a-row game when w and h are both odd. This problem fixes the line length at three and examines all small w, h, including even ones.
