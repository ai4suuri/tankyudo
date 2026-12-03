---
title: Covering an Interval with a Stamp Template
summary: Shift a template of integer cells without overlap to cover an interval of length L; for which L is it possible?
tags: [combinatorics, tiling]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["factorization into a product of polynomials","tiling by integer translations"],"warnings":[{"type":"ambiguity","detail":"Overlap outside the interval is taken as forbidden, following the note. L=0 is excluded"},{"type":"missing_or_contradiction","detail":"The case L=0 is undefined"},{"type":"uncertain_judgment","detail":"For U3, judging the scope of known theory (Coven–Meyerowitz etc.) leaves room for disagreement"},{"type":"unverified_example","detail":"The irregularity of the boundary in E2 and L≥5 for T={0,3} are expectations, unverified"}]}
ja_source: defeb5cf918f
---

# Covering an Interval with a Stamp Template

## Problem {#statement}

Call the integer points of the number line "cells". A template T is a non-empty finite set of cells; we use finitely many copies of T shifted left or right. No cell may be used by two copies.

For a positive integer L, we say "T covers length L" if every cell of the interval {0, 1, …, L−1} lies in some copy. Copies may stick out of the interval, but no overlap is allowed there either.

Fix a template T. What does the set of all lengths L that T covers look like? Investigate the conditions on T that determine this set.

## See an example {#demo}

<div id="stamp-line-cover-demo"></div>

## Try it {#viewer}

<div id="stamp-line-cover-viewer"></div>

## What's next? {#questions}

- Can T={0,1,3} cover the interval {0,1,2,3} of length 4?
- Find all L that T={0,1,3} covers.
- How do the coverable L differ for T={0,1,4} and T={0,2,5}?
- When does a template cover every L?
- If the interval must be tiled exactly without sticking out, how does the set of coverable L change?
- Given both L and T, devise a procedure to decide whether T covers L.

## Related {#source}

- Keigo Oka, Naoki Inaba, Akira Iino, [Covering a Polyomino-Shaped Stain with Non-Overlapping Identical Stickers](https://doi.org/10.4230/LIPIcs.FUN.2026.37), FUN 2026, LIPIcs 37:1–37:21.
- The paper studies covering a stain with non-overlapping stickers of one shape and shows that, in one dimension, deciding whether a given T covers length L is NP-complete. This problem replaces that decision with the question of which set of L a fixed T can cover.
