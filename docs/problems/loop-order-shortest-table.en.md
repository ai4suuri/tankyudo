---
title: A Shortest-Time Table Built in the Wrong Order
summary: Build the shortest-time table of a one-way map with updates done in a mixed-up order. How many repeats always make it correct?
tags: [graphs, algorithms]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 3, "E3": 3, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 2, "U2": 3, "U3": 3}, "reframe_mentions": ["ascending/descending sequences along a path", "(min,+) matrix product"], "warnings": [{"type": "ambiguity", "detail": "Interpreted \"always\" as the maximum over all maps"}, {"type": "uncertain_judgment", "detail": "The rare cases in E2 rely on a random sample. For U3 the original conclusion is known, but follow-up questions remain, so it was rated 3"}, {"type": "unverified_example", "detail": "The relation between the arrangement of the road and the number of rounds needed is only expected"}, {"type": "missing_or_contradiction", "detail": "Nothing is missing or contradictory. However, the n=7 example in the statement may hint at the answer"}]}
ja_source: efdcaaf3442d
---

# A Shortest-Time Table Built in the Wrong Order

## Problem {#statement}

There are places 1, 2, …, n. For some pairs (i, j) there is a one-way road from i to j, and the time to travel it (a positive integer) is fixed. Make an n×n table A with A[i][i]=0, A[i][j]=that time if there is a road from i to j, and A[i][j]=∞ otherwise (adding anything to ∞ gives ∞, and ∞ is larger than every integer). There is at most one road per pair in each direction, and no road from a place to itself.

The "update (i, j, k)" replaces A[i][j] by A[i][k]+A[k][j] when that sum is smaller than A[i][j]. Running i from 1 to n, inside it j, and inside that k from 1 to n, and performing update (i, j, k) each time, is called "one round". Each update takes effect in the table at once, and later updates use the new table. Repeat this round r times, each starting from the previous result. The "correct table" has, for each (i, j), the shortest time to go from i to j (∞ if impossible).

Let f(n) be the smallest r such that for every map with n places the table is always correct after r rounds. Study f(n) for small n and conjecture how it changes as n grows.

## See an example {#demo}

<div id="loop-order-shortest-table-demo"></div>

## Try it {#viewer}

<div id="loop-order-shortest-table-viewer"></div>

## What's next? {#questions}

- Find f(3) for n=3.
- Find f(n) for n=4, 5, 6, 7.
- If only maps whose roads form a single line are allowed, how does the number of rounds needed change with n?
- In maps that need many rounds, how are the place numbers arranged along the roads?
- How does f(n) change if the loop order is changed to another one, such as k→i→j?

## Related {#source}

- Jaehyun Koo, [Anarchy in the APSP: Algorithm and Hardness for Incorrect Implementation of Floyd-Warshall](https://doi.org/10.4230/LIPIcs.FUN.2024.19), FUN 2024, LIPIcs 291, 19:1–19:11.
- The paper studies what table a shortest-path computation with mixed-up loop order returns, and how hard it is to compute that table. This problem replaces a fixed number of repeats with the smallest number needed for each number of places n.
