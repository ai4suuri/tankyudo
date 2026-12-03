---
title: A Sticker Collector Who Loses One at a Time
summary: Each round you get one sticker and, with probability p, lose one held sticker. Study the expected rounds to collect all types.
tags: [probability, Markov chains]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["birth-death process","absorbing Markov chain"],"warnings":[{"type":"ambiguity","detail":"Interpreted the comparison as being made at the same p"},{"type":"uncertain_judgment","detail":"Could not pin down the extent of known results for U3; hesitated between 2 and 3"},{"type":"unverified_example","detail":"Example 4 and the behavior as p→1 are unverified, and part of E2 relies on this expectation"}]}
ja_source: d2e1c238dce7
---

# A Sticker Collector Who Loses One at a Time

## Problem {#statement}

You collect n types of stickers, starting with none. You can hold at most one sticker of each type; getting a type you already hold changes nothing.

Each round, you first get one sticker of a type chosen uniformly at random from the n types. Then, with probability p (0≦p<1), you lose one sticker chosen uniformly at random from those you hold (including the one just received). If you hold nothing, nothing is lost. If all n types are held at the end of a round, the collection is complete; let T be the number of the first round in which it is complete.

For comparison, also consider the collection in which only the loss rule is changed to "each held sticker is lost independently with probability p".

Vary n and p, study the expected value of T, and compare it, at the same n and p, with the collection where each sticker is lost independently.

## See an example {#demo}

<div id="careless-sticker-one-loss-demo"></div>

## Try it {#viewer}

<div id="careless-sticker-one-loss-viewer"></div>

## What's next? {#questions}

- Find the expected value of T for n=2, p=1/2.
- Find the expected value of T for n=3, p=1/2.
- With p=1/2 fixed, how does the expected value of T grow as n increases?
- With n fixed, how does the expected value of T change as p approaches 1?
- Going back to the rule where each sticker is lost independently with probability p, how does the expected value of T change at the same n and p?

## Related {#source}

- Emilio Cruciani, Aditi Dudeja, [The Careless Coupon Collector's Problem](https://doi.org/10.4230/LIPIcs.FUN.2026.14), FUN 2026, LIPIcs 14:1–14:21.
- The paper studies the number of rounds to collect all types when, after getting one sticker each round, every held sticker is lost independently with probability p. This problem changes the loss rule to "with probability p, exactly one held sticker is lost".
