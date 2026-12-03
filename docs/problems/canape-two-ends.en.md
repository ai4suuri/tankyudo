---
title: Canapés Taken from Either End of a Row
summary: Two players alternately take canapés from the front or back end of several rows. Find the score difference under best play.
tags: [games, dynamic programming]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["combinatorial game theory (sums of games)","interval DP"],"warnings":[{"type":"ambiguity","detail":"Whether \"the difference changes\" includes its sign/direction"},{"type":"missing_or_contradiction","detail":"When both ends are allowed, the front/back distinction is unnecessary"},{"type":"uncertain_judgment","detail":"Unsure whether U3 is 2 or 3 because novelty is uncertain; E2 might be 3"},{"type":"unverified_example","detail":"The palindrome and parity hints are only expectations"}]}
ja_source: 2a5262f94398
---

# Canapés Taken from Either End of a Row

## Problem {#statement}

On a table there are one or more rows, each a line of canapés. Each canapé carries a non-negative integer giving its tastiness.

A and B take one canapé at a time, alternately, starting with A. A canapé may be taken only if it is at the front end or the back end of some row. The game ends when everything is gone. Each player tries to make the total tastiness they take as large as possible.

When both play their best, what is (A's total) − (B's total)? And compared with the case where canapés may be taken only from the front end, for which arrangements of rows does this difference change?

## See an example {#demo}

<div id="canape-two-ends-demo"></div>

## Try it {#viewer}

<div id="canape-two-ends-viewer"></div>

## What's next? {#questions}

- For a single row 1, 3 (front to back), find the difference when both ends are allowed and when only the front is allowed.
- For two rows [1,3] and [2,4], find the difference in each of the two cases.
- For two rows [0,1] and [0,1], find the difference in each of the two cases.
- What do arrangements such as [3,1,1,3] or [1,5,2], where the difference is the same in both cases, have in common?
- With a single row, how does the difference with both ends allowed behave depending on whether the row length is even or odd?

## Related {#source}

- J.-C. Bermond, M. Cosnard, F. Havet, T. Kodate, S. Pérennes, [Directed Grabbing Games or How to Politely Grab the Maximum Number of Olives in a Reception](https://doi.org/10.4230/LIPIcs.FUN.2026.8), FUN 2026, LIPIcs 8:1–8:19.
- The paper studies a game where only the front end of each of several rows may be taken, and a game on grid arrangements. This problem widens the allowed choice from the front end of each row to "the front or the back end".
