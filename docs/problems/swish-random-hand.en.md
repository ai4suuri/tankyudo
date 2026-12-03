---
title: The Chance of Stacking Transparent Cards
summary: Draw k of the 36 kinds of 4×3 transparent cards at random. How does the chance that some of them stack with every dot in a ring grow with k?
tags: [probability, combinatorics]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["orbits of a group action","matchings in a directed graph"],"warnings":[{"type":"ambiguity","detail":"The 'pairs' in the warm-up question are read as unordered pairs of different kinds"},{"type":"uncertain_judgment","detail":"For E3, the checked examples lean toward small boards"},{"type":"unverified_example","detail":"E2 and U3 rely on estimates of p(k) and an expected behavior"}]}
ja_source: 6b93fdb735e8
---

# The Chance of Stacking Transparent Cards

## Problem {#statement}

We have transparent cards with a grid of 4 rows and 3 columns. Each card shows one "dot" and one "ring" in different cells. A card may be flipped left-right, flipped top-bottom, or turned 180°, and two cards that give the same picture this way count as the same kind. There are 36 kinds in all.

If two or more cards, each turned as you like, are stacked with edges aligned so that every cell is either empty or holds exactly one dot inside one ring, the set is called a "swish". Two dots or two rings may not meet.

Take one card of each of the 36 kinds and draw k of them so that every set of k cards is equally likely. Let p(k) be the probability that some two or more of the drawn cards form a swish. How does p(k) grow with k? What is the smallest k with p(k) greater than 1/2?

## See an example {#demo}

<div id="swish-random-hand-demo"></div>

## Try it {#viewer}

<div id="swish-random-hand-viewer"></div>

## What's next? {#questions}

- For k=2, find the number of pairs that form a swish and p(2).
- For k=3, find the number of sets of three cards that contain a swish.
- If you list p(k) from k=2 to 36, what shape does its growth take?
- If you draw from a deck with two copies of each kind, as in the commercial game, how does p(k) change?
- If the cards are 4×5 or 2×3 instead, how does the k at which p(k) passes 1/2 change?

## Related {#source}

- Antoine Dailly, Pascal Lafourcade, Gaël Marcadet, [How Did They Design This Game? Swish: Complexity and Unplayable Positions](https://doi.org/10.4230/LIPIcs.FUN.2024.10), FUN 2024, LIPIcs 291, 10:1–10:19.
- The paper studies how hard it is to find a stacking in the card game Swish, and large sets of cards that contain no swish. This problem replaces a given set of cards with "k cards drawn at random from the 36 kinds" and asks for the probability that a swish is present.
