---
title: Three People Meeting Around Holidays
summary: Three pairs must each meet at least once every F days, with a holiday every k days. Find the smallest F for each k.
tags: [scheduling, combinatorics]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["Pinwheel scheduling","Edge colouring (a sequence of matchings)"],"warnings":[{"type":"ambiguity","detail":"Treatment before day 1 and whether only periodic schedules count is unclear. Interpreted as an infinite sequence"},{"type":"missing_or_contradiction","detail":"The starting point of the first window is undefined"},{"type":"uncertain_judgment","detail":"E2 set to 2 since evidence of irregular behaviour is weak"},{"type":"unverified_example","detail":"Path on 4 vertices with k=2 unverified. Breakdown of periodicity/symmetry is only expected"}]}
ja_source: 9c52224c48bd
---

# Three People Meeting Around Holidays

## Problem {#statement}

There are three people A, B, C, and the three pairs AB, BC, AC have each promised to meet. Days run 1, 2, … forever, and on any day each person can meet with at most one partner.

Fix an integer k (k ≥ 2). Days k, 2k, … are holidays for everyone, and nobody can meet on them. The promise is that every run of F consecutive days contains at least one day on which that pair meets. Holidays count as days, and every window starting from day 1 onward counts.

For each k, find the smallest F for which some schedule keeps all three promises forever.

## See an example {#demo}

<div id="holiday-meeting-schedule-demo"></div>

## Try it {#viewer}

<div id="holiday-meeting-schedule-viewer"></div>

## What's next? {#questions}

- For k = 2 (a holiday every other day), find the smallest F for the triangle of three pairs.
- How does the smallest F change as k goes 2, 3, 4, …?
- As k grows, does the smallest F return to its value without holidays?
- If the three people stand in a line A–B–C with only the pairs AB and BC, how does the smallest F depend on k?
- If four people stand in a line A–B–C–D with pairs AB, BC, CD, how does the smallest F depend on k?

## Related {#source}

- Leszek Gąsieniec, Benjamin Smith, Sebastian Wild, [Polyamorous Scheduling](https://doi.org/10.4230/LIPIcs.FUN.2024.15), FUN 2024, LIPIcs 291, 15:1–15:18.
- The paper treats people as points and pairs as lines, and looks for schedules that each day let non-overlapping pairs meet so that every pair meets within its required number of days. This problem mixes in "a day every k days when nobody can meet", a variant with fixed holidays that the paper lists as a future direction.
