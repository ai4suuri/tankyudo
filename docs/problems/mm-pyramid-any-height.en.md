---
title: Eating a Chocolate Pyramid Down to Any Height
summary: Eat from a pyramid with 1, 2, …, n candies per colour and count the ways the rest forms a height-h pyramid.
tags: [counting, puzzles]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["rook placements","set partitions"],"warnings":[{"type":"ambiguity","detail":"\"Rearrange\" is read as reordering the rows by size; a reading that keeps the row order is also possible"},{"type":"uncertain_judgment","detail":"U3: if the original problem matches a known triangle, the remaining questions lean toward the variant. E5: hard to judge the independence of the viewpoints"},{"type":"unverified_example","detail":"The mixed-colour example and the hints about row sums and recurrences are unverified and form part of the basis for E2 and U3"}]}
ja_source: 338f491fcb23
---

# Eating a Chocolate Pyramid Down to Any Height

## Problem {#statement}

You have a chocolate pyramid of height n. Row 1 has 1 candy, row 2 has 2 candies, …, row n has n candies, and each row has its own colour.

Eat as many candies as you like, then rearrange the rest into a pyramid of height h (0 ≤ h ≤ n). A pyramid of height h consists of h rows of different colours with 1, 2, …, h candies. Each row must be made of a single colour, and the rows may be put in any order. Eating everything counts as h = 0. Two ways of eating are considered different only when the number of candies eaten of some colour differs.

For each n and h, find the number of ways of eating, put the numbers in a table, and look for the rules it follows.

## See an example {#demo}

<div id="mm-pyramid-any-height-demo"></div>

## Try it {#viewer}

<div id="mm-pyramid-any-height-viewer"></div>

## What's next? {#questions}

- For n = 3 (1 red, 2 orange, 3 yellow), list all ways of eating that leave a pyramid of height 1.
- For n = 4, find the number of ways for each of h = 0, 1, 2, 3, 4.
- With n fixed, how does the number of ways change as h changes?
- With h fixed, how does the number of ways change as n grows?
- If the rows of the starting pyramid have 2, 3, …, n+1 candies instead, how does the table change?

## Related {#source}

- E. Hartung, B. Stevens, A. Williams, [Pyramid Schemes for Eating M&Ms: Enumeration, Generation, and Gray Codes](https://doi.org/10.4230/LIPIcs.FUN.2026.23), FUN 2026, LIPIcs 23:1–23:24.
- The paper counts the ways to eat exactly n candies so that the rest forms a pyramid of height n−1, and also treats limits on how many may be eaten and changed starting shapes. This problem drops the restriction to height n−1 and allows any remaining height h from 0 to n.
