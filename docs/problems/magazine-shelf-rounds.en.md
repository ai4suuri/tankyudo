---
title: How Many Rounds to Re-sort the Magazines?
summary: Move every magazine smaller than its left neighbour to the left end; study how the number of rounds is distributed over all orders.
tags: [permutations, algorithms]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["functional graph on permutations (transition tree)","classification by descent set"],"warnings":[{"type":"ambiguity","detail":"Reading the pull-out order in reverse changes the result"},{"type":"missing_or_contradiction","detail":"How non-terminating orders enter the distribution is undefined"},{"type":"uncertain_judgment","detail":"The judgment for U3 that no known result exists is not based on a literature search"},{"type":"unverified_example","detail":"The irregularity in E2 and the absence of non-terminating orders rely on Example 3"}]}
ja_source: 987d6b9719d9
---

# How Many Rounds to Re-sort the Magazines?

## Problem {#statement}

Magazines numbered 1 to n, all different, stand in a row on a shelf. In one round, you first scan from left to right without moving anything and mark every magazine whose number is smaller than that of the magazine immediately to its left. Then you pull out the marked magazines one at a time, starting from the leftmost, and each time insert it at the left end of the shelf (the later one is inserted, the further left it ends up).

Marks are redone every round, and you stop when the shelf reads 1, 2, …, n from the left. An order that is already like that takes 0 rounds. If some order never finishes, record that too. For example, (3,1,2) becomes (1,3,2), (2,1,3), (1,2,3), finishing in 3 rounds.

Over all n! orders of n magazines, study the distribution of the number of rounds until the end (how many orders need each number of rounds), describe the features of its shape, and how it changes as n grows.

## See an example {#demo}

<div id="magazine-shelf-rounds-demo"></div>

## Try it {#viewer}

<div id="magazine-shelf-rounds-viewer"></div>

## What's next? {#questions}

- Find the number of rounds for each of the 6 orders with n=3.
- Tabulate, for n=4 and n=5, how many orders need each number of rounds.
- How many orders finish in exactly 1 round?
- How many peaks does the distribution have, and how does that change with n?
- How does the distribution change if the marked magazines are moved to the left end as one block, keeping their order?

## Related {#source}

- Gabriele Fici, Manal Mohamed, Jakub Radoszewski, [Sorting Magazines and Boxes](https://doi.org/10.4230/LIPIcs.FUN.2026.17), FUN 2026, LIPIcs 17:1–17:13.
- The paper studies procedures that sort magazines by inserting them only at the ends of a shelf, and looks at the number of rounds in the worst case. This problem replaces the worst case with the distribution of the number of rounds over all orders.
