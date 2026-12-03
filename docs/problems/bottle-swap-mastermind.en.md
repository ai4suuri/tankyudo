---
title: Guessing a Bottle Order by Swapping Neighbors
summary: Guess a hidden order of bottles from scores alone, changing each guess by one neighbor swap. How many guesses are needed?
tags: [permutations, deduction games]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["walks on a Cayley graph","identifying codes"],"warnings":[{"type":"ambiguity","detail":"The range of n to investigate is not specified"},{"type":"uncertain_judgment","detail":"Few verified examples for E3; hesitated between 2 and 3"},{"type":"unverified_example","detail":"The n=4 example was not recomputed; U3 relies on memory of known results"}]}
ja_source: 3cd9dffb993e
---

# Guessing a Bottle Order by Swapping Neighbors

## Problem {#statement}

There are n bottles, all of different colors. The setter keeps a hidden "secret order" of them in a row. The guesser lines up bottles of the same n colors and shows the row (this counts as one guess); the setter answers with the score: the number of bottles whose position and color both match the secret.

The guesser announces the whole list of guesses P1, P2, …, PT in advance. P1 is the order 1, 2, …, n, and each P(t+1) must be obtained from Pt by swapping two neighboring bottles. The same order may appear again. The setter reports all T scores at once, and from those T scores alone the guesser must always identify the secret order uniquely, whatever it is. T includes P1.

Investigate the smallest T that makes this possible, starting from small n.

## See an example {#demo}

<div id="bottle-swap-mastermind-demo"></div>

## Try it {#viewer}

<div id="bottle-swap-mastermind-viewer"></div>

## What's next? {#questions}

- For n=3, build a list of guesses for which all 6 secrets give different score tuples, and find the shortest such length.
- Find the smallest T for n=4 and n=5.
- How does the smallest T grow as n gets larger?
- If any rearrangement within k consecutive bottles is allowed instead of a neighbor swap, how does the smallest T change?

## Related {#source}

- B. Subercaseaux, [Price of Locality in Permutation Mastermind: Are TikTok Influencers Chaotic Enough?](https://doi.org/10.4230/LIPIcs.FUN.2026.39), FUN 2026, LIPIcs 39:1–39:21.
- The paper studies how fast, as n grows, the number of guesses needed to identify an order increases when consecutive guesses may differ only slightly. This problem fixes the change to a single neighbor swap, drops the free final guess, and asks for the exact minimum for small n.
