---
title: Blurring a Secret with a Deck of Cards
summary: Add the hearts among 3 cards drawn from an 8-card deck to a secret bit; which heart count minimizes the leakage?
tags: [probability, cryptography]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["differential privacy (ε,δ)","hypergeometric distribution"],"warnings":[{"type":"uncertain_judgment","detail":"The irregularity in E2 is an expectation. U1 was set to 2 because of the abstractness of the definition of d"},{"type":"unverified_example","detail":"The behavior of the minimizing h over all N≤12 has not been computed"}]}
ja_source: d86f82aaf22f
---

# Blurring a Secret with a Deck of Cards

## Problem {#statement}

A deck has 8 cards: h hearts and the rest clubs (0 ≤ h ≤ 8). Shuffle the deck well, take 3 cards face down, and let Z be the number of hearts among them. A person's secret answer x (0 or 1) is added to Z, and only Y = x + Z is published.

Let P be the distribution of Y when x = 0 and Q when x = 1. With e the base of the natural logarithm, define the leakage
d = max( Σ_y max(0, P(y) − e·Q(y)) , Σ_y max(0, Q(y) − e·P(y)) ),
where the sums run over all possible values y of Y.

How does d change as h goes from 0 to 8, and which h minimize d (list all if several)? Further, letting the deck size N range over 2–12, the number of cards taken k over 1–N, and h over 0–N, investigate how the h minimizing d moves.

## See an example {#demo}

<div id="card-leak-deck-demo"></div>

## Try it {#viewer}

<div id="card-leak-deck-viewer"></div>

## What's next? {#questions}

- Find d for h = 0 and h = 8.
- Tabulate P and Q for h = 1 and find d.
- How does d change as h moves from 0 to 8?
- How does the h minimizing d move when the deck size N and the number taken k change?
- If c is some value other than e, how does the h minimizing d change?

## Related {#source}

- Reo Eriguchi, Kazumasa Shinagawa, Takao Murakami, [Card-Based Cryptography Meets Differential Privacy](https://doi.org/10.4230/LIPIcs.FUN.2024.12), FUN 2024, LIPIcs 12:1–12:20.
- The paper studies card procedures that hide individual answers by adding the number of hearts drawn from a deck with equal numbers of hearts and clubs, and gives a sufficient condition guaranteeing the hiding. This problem drops the half-and-half restriction and lets the heart count h of an 8-card deck range over all of 0–8.
