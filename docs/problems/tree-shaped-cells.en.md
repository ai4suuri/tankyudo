---
title: Painting a Tree
summary: Paint grid cells so they are connected with no loop, and count the paintings for each number of cells.
tags: [enumeration, graphs]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["induced subtrees of the grid graph","enumeration of polyominoes"],"warnings":[{"type":"ambiguity","detail":"a loop is read as a cycle of the induced subgraph"},{"type":"uncertain_judgment","detail":"E2"},{"type":"unverified_example","detail":"bias from symmetry, etc."}]}
ja_source: d827f898935b
---

# Painting a Tree

## Problem {#statement}

On a grid of m rows and n columns, paint one or more cells. Every pair of painted cells that share an edge is joined by a line (pairs touching only at a corner are not joined).

A set of painted cells is called "tree-shaped" when (1) you can get from any painted cell to any other by following lines, and (2) there is no loop, i.e. no route along lines that returns to its start without using a line twice. Paintings that coincide after rotation or reflection are counted separately if the painted positions differ.

For each number k (k≥1) of painted cells, count the tree-shaped paintings, make a table, and investigate the patterns in the table and its behaviour at the large-k end.

## See an example {#demo}

<div id="tree-shaped-cells-demo"></div>

## Try it {#viewer}

<div id="tree-shaped-cells-viewer"></div>

## What's next? {#questions}

- Find the number of tree-shaped paintings on a 2×2 grid for k=1,2,3,4.
- Tabulate the number of tree-shaped paintings on a 3×3 grid for each k.
- How does the k with the most paintings move as the grid grows?
- How do the largest possible k and the number of paintings at that k change with the grid size?
- How does the table change for long thin grids such as 1×n or 2×n?

## Related {#source}

- Daiki Miyahara, Pascal Lafourcade, Maxime Puys, [Card-Based ZKP Protocols for Connectivity-Based Puzzles: Extending to Tree Structures with Application to Nurimeizu](https://doi.org/10.4230/LIPIcs.FUN.2026.35), FUN 2026, LIPIcs 35:1–35:13.
- The paper gives card procedures that convince someone that painted cells form a tree or similar shape without revealing the painting. This problem replaces "checking that a painting is tree-shaped" with "counting tree-shaped paintings for each size k".
