---
title: Cutting 2×3 Pieces with Scissors
summary: Splitting a grid sheet only by edge-to-edge cuts, how many 2×3 pieces can you get, and how does it differ from free placement?
tags: [packing, cutting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["recursive partitioning (dynamic programming)","binary tree structure"],"warnings":[{"type":"ambiguity","detail":"Interpreted leftover pieces as discardable"},{"type":"uncertain_judgment","detail":"Did not check the scope of known literature for U3; hesitated between 2 and 3 and chose 2"},{"type":"unverified_example","detail":"Irregularity at the type transitions in E2 is a conjecture"}]}
ja_source: 7776f95fc932
---

# Cutting 2×3 Pieces with Scissors

## Problem {#statement}

From a rectangular sheet of L rows and W columns of cells, we want to cut out as many 2-by-3 rectangular pieces (in either orientation) as possible.

The scissors are restricted. In one cut, you pick a single piece you currently hold and cut it straight along a grid line from one edge to the opposite edge, splitting it in two. Repeat as often as you like, then count the pieces that are 2×3 or 3×2. Leftover pieces of other shapes may be thrown away.

Let G(L, W) be the largest number obtainable this way, and let M(L, W) be the largest number of pieces that can be placed along the grid without overlap when there is no restriction on cutting. For which (L, W) do G(L, W) and M(L, W) differ?

## See an example {#demo}

<div id="guillotine-cut-2x3-demo"></div>

## Try it {#viewer}

<div id="guillotine-cut-2x3-viewer"></div>

## What's next? {#questions}

- Find the largest number of 2×3 pieces obtainable this way from a 4×5 sheet.
- Find G(5, 5) and M(5, 5).
- Devise a way to compute G(L, W) step by step for small L, W, and make a table.
- How are the (L, W) with G(L, W) < M(L, W) distributed?
- If the pieces are changed from 2×3 to rectangles of another size, how does the difference between G and M change?

## Related {#source}

- Noel Friedrich, [1038 A10s Fit into One A0](https://doi.org/10.4230/LIPIcs.FUN.2026.18), FUN 2026, LIPIcs 18:1–18:13.
- The paper studies how many A10 sheets can be placed without overlap, axis-aligned, on one A0 sheet. This problem shrinks the sizes to a small grid and allows only arrangements obtained by repeatedly cutting a piece from edge to edge.
