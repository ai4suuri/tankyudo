---
title: The Smallest Box for Squares 1 to n
summary: What is the smallest square box that holds one square tile of each side 1 to n?
tags: [packing, sequences]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["rectangle packing (bin packing)","integer programming"],"warnings":[{"type":"ambiguity","detail":"'No rotation needed' can be read two ways, but because of the grid condition the content of the question does not change"},{"type":"uncertain_judgment","detail":"Avoided 3 for E2 because an irregular change point is only expected. Hesitated between 2 and 3 for E3"},{"type":"unverified_example","detail":"Behavior for n≥9 is unverified; E2 and U3 rely on expectations"}]}
ja_source: c1f34f82ad0c
---

# The Smallest Box for Squares 1 to n

## Problem {#statement}

There is one square tile of each side length 1, 2, 3, …, n cells, n tiles in all. Place all of them on a grid, along the grid lines and without overlapping, inside a square box whose side is a whole number of cells. Gaps may remain.

Let s(n) be the smallest side of a box that holds all the tiles. How does s(n) change as n = 1, 2, 3, …?

## See an example {#demo}

<div id="consecutive-squares-box-demo"></div>

## Try it {#viewer}

<div id="consecutive-squares-box-viewer"></div>

## What's next? {#questions}

- For n = 2, how small can the side of a box holding both tiles be?
- Find s(n) for n = 3, 4, 5.
- How do s(n) and the number of empty cells in the box change as n grows?
- If the box may be a rectangle instead of a square, how does the box of least area change?
- With two tiles of each size, how does s(n) change?

## Related {#source}

- J. Sgall, J. Balogh, J. Békési, G. Dósa, L. M. Hvattum, Zs. Tuza, [No Tiling of the 70×70 Square with Consecutive Squares](https://doi.org/10.4230/LIPIcs.FUN.2024.28), FUN 2024, LIPIcs 291, 28:1–28:16.
- The paper treats a yes/no question: can the 24 squares of sides 1 to 24 tile the 70×70 square with no gaps? This problem replaces it with "the smallest square box that holds them all" and allows gaps.
