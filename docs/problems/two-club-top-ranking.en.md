---
title: Ranking Two Clubs Together
summary: Two clubs each know their internal ranking. Find the fewest matches needed to fix the overall top t in order.
tags: [algorithms, tournaments]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["information content (decision tree)","adversary argument"],"warnings":[{"type":"ambiguity","detail":"Interpreted \"with ranks\" as fixing the internal order of the top t. Under the set-only reading the question changes"},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for E3 and took the lower. U3 relies on memory of the range of known results"},{"type":"unverified_example","detail":"The value of (2,3,5) and the irregular behaviour for E2 are unverified and only expected"}]}
ja_source: 136f23d7269c
---

# Ranking Two Clubs Together

## Problem {#statement}

Club X has a players and club Y has b players (1≤a≤b). All strengths are different, and in a match the stronger player always wins. The full ranking inside each club is already known, but no player of X has yet played a player of Y.

Matches are 1-on-1 and played one at a time; you may choose the next pairing after seeing all earlier results. The goal is to determine for certain places 1 to t of all players (1≤t≤a+b), including who is in which place.

Let g(a,b,t) be the smallest number of matches that always reaches the goal, whatever the results. Investigate g(a,b,t).

## See an example {#demo}

<div id="two-club-top-ranking-demo"></div>

## Try it {#viewer}

<div id="two-club-top-ranking-viewer"></div>

## What's next? {#questions}

- Find the fewest matches needed to fix first and second place when a=b=2.
- Express g(1,b,t) as a formula in b and t.
- When a=b, how does g(a,a,t) change as t goes from 1 to 2a?
- Express g(a,b,a+b), the case of ranking everyone, in terms of a and b.
- How does the number of matches change compared with finding the ordered top t among n players about whom nothing is known at first?

## Related {#source}

- Fabrizio Luccio, Linda Pagli, Nicola Santoro, [Variations on the Tournament Problem](https://doi.org/10.4230/LIPIcs.FUN.2024.20), FUN 2024, LIPIcs 291, 20:1–20:11.
- The paper studies how many comparisons are needed to find the top t of n players about whom nothing is known, and how many days it takes when matches run in parallel. This problem changes the starting state to "the order within each of two groups is known" and uses only 1-on-1 matches.
