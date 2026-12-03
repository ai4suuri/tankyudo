---
title: Rebuilding a Snake from a Photo of Black Cells
summary: A photo of the board shows only the cells the snake occupies in black. How many snakes give those cells, and when are there none?
tags: [paths on grids, counting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["Hamiltonian paths in grid graphs","self-avoiding walks"],"warnings":[{"type":"ambiguity","detail":"Interpreted u as not affecting the value. Unclear whether \"what shapes\" asks for a full characterization or examples"},{"type":"missing_or_contradiction","detail":"The convention counting a single cell as 1 way is inconsistent with counting that distinguishes direction"},{"type":"uncertain_judgment","detail":"E2 was hesitated between 2 and 3 and set to 2 because the irregular behavior is only expected"},{"type":"unverified_example","detail":"Clues such as parity or dead-end cells are only expected"}]}
ja_source: 50b0c2c26f70
---

# Rebuilding a Snake from a Photo of Black Cells

## Problem {#statement}

A snake lies on a square board of cells. A snake is a sequence of distinct cells in which any two consecutive cells are adjacent vertically or horizontally. The first cell of the sequence is the tail and the last is the head.

A photo of the board shows only the cells occupied by the snake in black; it does not show the order or where the head and tail are. Given a set of black cells, we ask how many snakes use exactly all the black cells. A snake traversing the same cells in reverse order (head and tail swapped) counts as a different snake. However, a single black cell counts as 1 way. The board size does not matter as long as all black cells fit on it.

For what shapes of the set of black cells are there 0 snakes?

## See an example {#demo}

<div id="snake-photo-count-demo"></div>

## Try it {#viewer}

<div id="snake-photo-count-viewer"></div>

## What's next? {#questions}

- If all 4 cells of a 2×2 square are black, how many snakes are there?
- Find the number of snakes for an L-shape of 3 cells and a plus-shape of 5 cells.
- Find the number of snakes when a full 2×3, 3×3, or 4×4 rectangle is black.
- Collect as many shapes as you can that are connected vertically/horizontally yet give 0 snakes; what do they have in common?
- If the photo also showed where the head and tail are, how would the number of snakes change?

## Related {#source}

- P. Bille, M. Farach-Colton, I. L. Gørtz, I. van der Hoog, [Snake in Optimal Space and Time](https://doi.org/10.4230/LIPIcs.FUN.2024.3), FUN 2024, LIPIcs 3:1–3:15.
- The paper studies how to store the state of the game Snake in as few bits as possible while updating it in constant time per move. One simple approach keeps a string of the board with 1 for cells the snake occupies and 0 elsewhere, together with the head and tail positions. This problem reverses the direction: from the board string (the set of black cells) alone, it asks how many snakes produce it.
