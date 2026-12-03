---
title: Alternating Swaps on 0/1 Cards
summary: In a row of 0/1 cards, neighbours are swapped in alternating pairs; study the distribution of rounds needed to sort.
tags: [combinatorics, sorting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["sorting networks (0-1 principle)","particle systems (exclusion process)"],"warnings":[{"type":"ambiguity","detail":"The number of rounds is interpreted as the count up to the moment stopping is confirmed. The content is unchanged"},{"type":"uncertain_judgment","detail":"U3: set to 2 because it is unclear whether the detailed shape of the distribution is known"},{"type":"unverified_example","detail":"E2: whether irregular phenomena occur, and whether the distribution coincides when the phase is changed in general, has not been verified"}]}
ja_source: 2ae59a21b192
---

# Alternating Swaps on 0/1 Cards

## Problem {#statement}

A row of n cards (n ≥ 2, positions 0 to n−1) each carries a 0 or a 1. In one round, fixed pairs of neighbours are checked all at once, and only the pairs with 1 on the left and 0 on the right are swapped. Round 1 uses the pairs (0,1), (2,3), …, round 2 uses (1,2), (3,4), …, and the two patterns alternate from then on. An end card that belongs to no pair does not move in that round.

Stop as soon as every 0 is to the left of every 1. A round in which no swap happens still counts as one round, and an arrangement that is already in order needs 0 rounds.

For all 2^n arrangements, find the number of rounds needed, make a table of how many arrangements need each number of rounds, and investigate its patterns.

## See an example {#demo}

<div id="zero-one-odd-even-sort-demo"></div>

## Try it {#viewer}

<div id="zero-one-odd-even-sort-viewer"></div>

## What's next? {#questions}

- For n=3, find the number of rounds for each of the 8 arrangements.
- Make the table of counts per number of rounds for n=4 and 5.
- How does the number of arrangements finished in one round change with n?
- How do the arrangements needing the most rounds change with n?
- How does the table change if round 1 starts with the pairs (1,2), (3,4), …?
- How does the table change if the cards carry n distinct values instead of just 0 and 1?

## Related {#source}

- S. Faro, F. P. Marino, G. Messina, [Spells for Quantum Programmers: Expressive High-Level Commands in Qutes](https://doi.org/10.4230/LIPIcs.FUN.2026.15), FUN 2026, LIPIcs 15:1–15:20.
- The paper adds array commands to the quantum programming language Qutes and shows that a sort which alternately compares and swaps neighbours (odd–even Bubble Sort) can be written compactly. This problem replaces the n distinct values with just two values, 0 and 1, and asks about the distribution of rounds needed to sort.
