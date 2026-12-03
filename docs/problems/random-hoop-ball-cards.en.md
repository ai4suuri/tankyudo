---
title: Drawing hoop-and-ball cards at random to make a match
summary: Draw m transparent cards with a hoop and a ball at random; find the chance that some of them stack into a "match".
tags: [probability, combinatorics]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":2},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["directed graph","cycles of a permutation"],"warnings":[{"type":"ambiguity","detail":"Interpreted \"m distinct cards\" as no repeated kinds"},{"type":"missing_or_contradiction","detail":"The goal of \"investigate\" (a table or a formula) is unclear"},{"type":"uncertain_judgment","detail":"Known counting results are strong for U3; hesitated between 2 and 3"},{"type":"unverified_example","detail":"The symmetry hint remains a conjecture"}]}
ja_source: 2c1d22e7eff2
---

# Drawing hoop-and-ball cards at random to make a match

## Problem {#statement}

There are positions 1, 2, …, n in a row. Each transparent card has one hoop ○ and one ball ● drawn at two different positions. Writing a card as (hoop position, ball position), there are n(n−1) kinds of cards.

Cards are stacked as they are, without rotating or flipping. A stack of one or more cards is a "match" if at every position there is either no hoop and no ball, or exactly one hoop and exactly one ball.

From the n(n−1) kinds, m cards of different kinds are drawn, every set being equally likely. Let p(n,m) be the probability that some part of the drawn cards (possibly all m) can be stacked into a match.

Vary n and m to study p(n,m): find the range of m where p(n,m) is always 1, and how the probability grows as m increases.

## See an example {#demo}

<div id="random-hoop-ball-cards-demo"></div>

## Try it {#viewer}

<div id="random-hoop-ball-cards-viewer"></div>

## What's next? {#questions}

- For n=3, find p(n,m) for m=2 and m=3.
- For n=4, find p(n,m) for m=1, 2, and so on.
- For fixed n, express the smallest m with p(n,m)=1 as a formula in n.
- How much does p(n,m) grow when m increases by one?
- If cards may also be turned so that the order of positions is reversed, how does p(n,m) change?

## Related {#source}

- T. Horiyama, T. Ito, J. Kawahara, S. Minato, A. Suzuki, R. Uehara, Y. Yamaguchi, [Computational Complexity of Swish Is Solved](https://doi.org/10.4230/LIPIcs.FUN.2026.25), FUN 2026, LIPIcs 25:1–25:12.
- The paper classifies how hard it is to find a large match from a given set of cards in the card game Swish, depending on whether rotation and flipping are allowed. This problem takes the case with neither, and replaces the given set with m randomly drawn cards, asking for the probability that a match can be made.
