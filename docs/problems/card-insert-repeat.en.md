---
title: Repeating a Red-and-Black Card Insertion
summary: Repeat a "round" that reinserts the rightmost card by its color. From when, and with what period, does the row recur?
tags: [permutations, cards]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 2, "E3": 3, "E4": 3, "E5": 2, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 2}, "reframe_mentions": ["cycle structure of permutations", "shuffling"], "warnings": [{"type": "ambiguity", "detail": "Whether rows are compared by color only or including numbers. Following the problem's definition, numbers are included."}, {"type": "uncertain_judgment", "detail": "E2 set to 2 because the types are limited to periods 1 and 2. U3 set to 2 because the rule of the original problem may be found early."}, {"type": "unverified_example", "detail": "That reds tend to gather on the left after one round, and that the type is determined by the arrangement of blacks, are expectations."}]}
ja_source: bd836f9565ee
---

# Repeating a Red-and-Black Card Insertion

## Problem {#statement}

Place m red and black cards in a row. On the back of each card, write the number 1 to m of the position where it was first placed.

Call the following procedure one "round". For i = 1, 2, …, m in order, take out the rightmost card of the row; if it is black, insert it so that it becomes the i-th card from the left, and if it is red, insert it at the left end. Apply the same round again and again, and compare rows by both colors and the numbers on the backs. The initial row is round 0, and the row after one round is round 1. If, from some round on, the same row appears every p rounds and never at a shorter interval, we say it has "period p".

Depending on the initial color pattern, find from which round and with what period the same row appears, and discover the rule.

## See an example {#demo}

<div id="card-insert-repeat-demo"></div>

## Try it {#viewer}

<div id="card-insert-repeat-viewer"></div>

## What's next? {#questions}

- For m=2 starting from "black1 red2", write the rows round by round and check whether a row recurs periodically.
- Starting from "red1 black2 red3 black4 red5" and from "black1 black2 black3", find from which round and with what period the rows recur.
- Which initial color patterns are already periodic from round 0?
- If rows are compared by color only, how does the round from which patterns recur change?
- If black cards are inserted somewhere other than "the i-th position from the left", how does the repetition change?

## Related {#source}

- D. Miyahara, P. Lafourcade, T. Mizuki, K. Shinagawa, [Playing President with Virtual Players: How to Play Multiple Cards of a Kind](https://doi.org/10.4230/LIPIcs.FUN.2026.34), FUN 2026, LIPIcs 34:1–34:15.
- The paper realizes virtual players for the card game President with face-down cards, and uses a procedure that rearranges a two-color row in one pass. This problem repeats that procedure many times instead of once and asks what happens to the row.
