---
title: Marks with the Same Color on Both Sides in Lozenge Tilings
summary: Tile a regular hexagon with three-colored lozenges so that chosen edges have the same color on both sides; when is it possible, and in how many ways?
tags: [tiling, counting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["plane partitions","non-intersecting lattice paths"],"warnings":[{"type":"ambiguity","detail":"\"The two lozenges on either side\" is read as the lozenges containing the triangles on each side of the edge (the question itself is unchanged)"},{"type":"missing_or_contradiction","detail":"It is unclear what level of description counts as an answer for the characterization in (a)"},{"type":"uncertain_judgment","detail":"U3: uncertain whether the marked problem is already known"},{"type":"unverified_example","detail":"Marked examples on the (1,1,2) hexagon and the behavior with two marks are unverified; parts of the E2 and E6 judgments rely on expectations"}]}
ja_source: 1465ce9734b1
---

# Marks with the Same Color on Both Sides in Lozenge Tilings

## Problem {#statement}

A regular hexagon of side n is divided into 6n² unit equilateral triangles. The union of two adjacent triangles is called a lozenge. Lozenges come in three kinds according to the direction of the edge shared by their two triangles (vertical, rising, falling), colored yellow, red, and blue. Covering the whole board with lozenges, without overlaps or gaps, is called a tiling.

Choose some unit edges that are not on the outer boundary and call them marks (zero marks is allowed). A tiling satisfies the marks if, for every marked edge, (i) no lozenge crosses the edge through its interior, and (ii) the two lozenges containing the triangles on each side of the edge have the same color.

Which sets of marks can be satisfied by some tiling? And for each set of marks, how many tilings satisfy it?

## See an example {#demo}

<div id="lozenge-same-color-marks-demo"></div>

## Try it {#viewer}

<div id="lozenge-same-color-marks-viewer"></div>

## What's next? {#questions}

- For n=1, with one mark on an edge from the center, is there a tiling that satisfies it?
- For n=2, with a single mark on one inner edge, how does the number of satisfying tilings depend on the position of the edge?
- For n=2, find the positions of the single marks that cannot be satisfied.
- With two marks, how do the satisfiable and unsatisfiable pairs divide?
- If condition (ii) is changed back to "the two lozenges have different colors", how do the satisfiable marks and the counts change?
- For n=3, or for hexagons with unequal side lengths, how does the number of unsatisfiable single marks change?

## Related {#source}

- J.-M. Favreau, Y. Gerard, P. Lafourcade, L. Robert, [Lozenge Tiling by Computing Distances](https://doi.org/10.4230/LIPIcs.FUN.2026.16), FUN 2026, LIPIcs 16:1–16:21.
- The paper studies how to efficiently solve a puzzle (the Calisson puzzle) in which a regular hexagon is tiled so that the lozenges on the two sides of each given edge have *different* orientations. This problem replaces that condition with *the same* orientation.
