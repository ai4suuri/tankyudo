---
title: Splitting Cards into Triples with Equal Sums
summary: In how many ways can cards 1 to 3m be split into m triples with equal sums? Study the sequence over m.
tags: [combinatorics, counting]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["magic squares","combinatorial designs"],"warnings":[{"type":"uncertain_judgment","detail":"Whether a general formula for the count is known was not checked, so U3 was kept at 2"},{"type":"uncertain_judgment","detail":"Whether irregular phenomena appear could not be checked, so E2 was kept at 2"},{"type":"unverified_example","detail":"The expectation that the count does not change for k=2, and how it grows from m=7 on, are unverified"}]}
ja_source: 269113ebe36b
---

# Splitting Cards into Triples with Equal Sums

## Problem {#statement}

There are 3m cards, with the integers from 1 to 3m written on them, one each. Split them into m groups of 3 cards so that every group has the same sum. The order of the groups and the order of cards within a group do not matter. For example, when m=1 there is exactly one split, {1,2,3}.

For each m, find how many such splits there are, and look for patterns in the resulting sequence of counts. Here a "pattern" is not limited to a general formula; it means any property you can observe, such as a condition on m for the count to be 0, or how fast the count grows.

## See an example {#demo}

<div id="equal-sum-card-triples-demo"></div>

## Try it {#viewer}

<div id="equal-sum-card-triples-viewer"></div>

## What's next? {#questions}

- For m=3 (cards 1 to 9), list all splits in which every group sums to 15.
- How many splits are there for m=2 and m=4?
- Count the splits for m=5 and m=6, and write out the sequence for m=1 to 6.
- What condition on m makes the count 0?
- If the cards are any 3m distinct positive integers instead of 1 to 3m, how does the existence of a split into equal-sum triples change?

## Related {#source}

- MIT Hardness Group, E. D. Demaine, H. Hall, J. Li, [Tetris with Few Piece Types](https://doi.org/10.4230/LIPIcs.FUN.2024.24), FUN 2024, LIPIcs 24:1–24:18.
- The paper shows that deciding whether a set of distinct integers can be split into triples with equal sums is hard, and uses this to prove that Tetris is hard. This problem fixes the integers to 1 to 3m and asks for the number of splits for each m instead of whether a split exists.
