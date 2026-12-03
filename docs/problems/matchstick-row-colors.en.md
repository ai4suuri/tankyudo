---
title: Color Sequences of Matchsticks in a Row
summary: Lay matchsticks with colored ends in a row and count how many sequences of joint colors can appear.
tags: [Combinatorial counting, Puzzles]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["paths in a multigraph","domino arrangement"],"warnings":[{"type":"ambiguity","detail":"Whether a left-right reversed color sequence counts as different. Following the intro example, it is counted as different"},{"type":"uncertain_judgment","detail":"U3: hesitated over giving 3, since the feasibility part may be settled by known results"},{"type":"unverified_example","detail":"The symmetry breaking and the effect of same-color sticks are expectations, partly used as grounds for E2 and E3"}]}
ja_source: 0a36b35cf0a8
---

# Color Sequences of Matchsticks in a Row

## Problem {#statement}

There are n slots in a horizontal row (slots 1 to n from the left), and neighboring slots are joined at points. Including both ends there are n+1 points, all uncolored at first. There are also n matchsticks; each end of each stick is painted one of c colors (a stick may have the same color on both ends).

Place the sticks one per slot until all slots are filled. A stick may face either way. However, at every point, all stick ends touching it must have the same color, and that color becomes the color of the point. Each placement determines one sequence of point colors read from left to right (length n+1). A sequence and its left-right reversal count as different.

For a given set of sticks, how many point-color sequences can appear? We count kinds of color sequences, not placements. And as the set of sticks changes, how does this number change?

## See an example {#demo}

<div id="matchstick-row-colors-demo"></div>

## Try it {#viewer}

<div id="matchstick-row-colors-viewer"></div>

## What's next? {#questions}

- For c=2, n=3 and sticks {1-1, 1-2, 1-2}, list all point-color sequences that can appear.
- For c=2, n=2, find all stick sets for which no sequence appears at all.
- For c=2, as n grows, how does the number depend on how many 1-2 sticks there are?
- How does the number change when the distribution of same-color sticks changes?
- How does the behavior of the number change when the number of colors c is raised to 3?
- How does the number change if the slots form a ring instead of a row?

## Related {#source}

- Yuki Iburi, Ryuhei Uehara, [Computational Complexity of Matching Match Puzzle](https://doi.org/10.4230/LIPIcs.FUN.2024.17), FUN 2024, LIPIcs 291, 17:1–17:10.
- The paper studies how hard it is to decide whether colored sticks can be placed on all edges of a figure whose points may be pre-colored. This problem restricts the figure to a row, leaves every point uncolored, and changes "can they be placed?" into "how many point-color sequences can appear?".
