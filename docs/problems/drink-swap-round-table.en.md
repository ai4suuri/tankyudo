---
title: Rearranging Drinks at a Round Table
summary: At a round table only neighbours may swap drinks; how does the fewest swaps to fix the orders depend on the delivery?
tags: [combinatorics, rearrangement]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["minimum-cost flow","inversion number of a permutation"],"warnings":[{"type":"ambiguity","detail":"The quantity asked was read as both the distribution and the maximum. The treatment of adjacency for n=2 also depends on interpretation"},{"type":"uncertain_judgment","detail":"E2 set to 2 because the prospect of irregular phenomena is unclear. U3 set to 2 because the scope of known results is unclear"},{"type":"unverified_example","detail":"The hint that a circle reduces the number of swaps remains only an expectation"}]}
ja_source: e72a18aeef6a
---

# Rearranging Drinks at a Round Table

## Problem {#statement}

n people sit in a ring around a round table. There are k kinds of drinks; each person ordered one glass, but the waiter handed them out at random, so some people hold a drink different from their order. The number of glasses of each kind delivered equals the number ordered. Drinks of the same kind are not distinguished.

In one move, two people sitting next to each other exchange the drinks in their hands. Consider the fewest exchanges needed until everyone holds the kind they ordered.

How does this minimum depend on the order pattern (who ordered what) and on the delivery? And, with the order pattern fixed and only the delivery varying, which deliveries make the minimum as large as possible?

## See an example {#demo}

<div id="drink-swap-round-table-demo"></div>

## Try it {#viewer}

<div id="drink-swap-round-table-viewer"></div>

## What's next? {#questions}

- When 4 people ordered A, A, B, B in seat order, find the minimum number of exchanges for each delivery (each arrangement of 2 A's and 2 B's).
- When the 4 orders are A, B, A, B, how does the number of deliveries for each minimum change?
- With 6 people, how do the distribution and the maximum of the minimum differ between orders A, A, B, B, C, C and A, B, C, A, B, C?
- With the order pattern fixed, what do the deliveries that make the minimum largest look like?
- If the round table is replaced back by a table with two facing rows (anyone may swap with anyone across), how does the largest minimum change?

## Related {#source}

- Davide Bilò, Maurizio Fiusco, Luciano Gualà, Stefano Leucci, [Swapping Mixed-Up Beers to Keep Them Cool](https://doi.org/10.4230/LIPIcs.FUN.2024.5), FUN 2024, LIPIcs 291, 5:1–5:18.
- The paper studies how hard it is to compute the fewest exchanges at a table with two facing rows, where drinks can be swapped only with people on the opposite side. This problem replaces that table by a round one where only neighbours can swap.
