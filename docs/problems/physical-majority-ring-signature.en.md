---
title: Signing by Majority with Boxes of Coins
summary: Shake coin boxes, rearrange only your own, and sign by majority. How likely is success, and how exposed is the signer?
tags: [probability, cryptography]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":2},"reframe_mentions":["ring signature","majority code (repetition code)"],"warnings":[{"type":"ambiguity","detail":"\"How well can one guess\" is read as the success rate of the optimal guess. Readings as posterior probability or information content are also possible. It is also ambiguous whether the signer sets coins equal to m or may use shifting strategies"},{"type":"missing_or_contradiction","detail":"Whether the observer knows m is not stated. The case s=1 is unclear"},{"type":"uncertain_judgment","detail":"U3 set to 2 since the degree of reduction to a known binomial distribution is unclear. E3 set to 2 since the one-sentence comparison depends on hidden content"},{"type":"unverified_example","detail":"E2 relies on the expectation that identification rate rises with N. The match rate on success for s=5 is unverified"}]}
ja_source: ea293de9afa7
---

# Signing by Majority with Boxes of Coins

## Problem {#statement}

A box with a transparent lid is divided into N rooms (numbered 0 to N−1), each holding one coin (heads = 0, tails = 1). Each box is locked with a padlock whose key only its owner has; anyone else can only shake the box from outside, which leaves its coins in random positions. A group of s people (s an odd number, at least 3) each contribute one box.

A message is a sequence of bits m_0, …, m_{N−1}. The set of boxes is said to "sign" the message if, for every room k, the face shown by the majority of the coins in room k across all boxes equals m_k. The signer shakes every box except their own, then opens only their own box and arranges its coins. If signing is impossible, they give up without retrying. The finished boxes are handed over in shuffled order, and the observer knows the message.

How does the probability that signing succeeds depend on s and N, and, given a successful set of boxes, how likely is an observer to guess which box belongs to the signer?

## See an example {#demo}

<div id="physical-majority-ring-signature-demo"></div>

## Try it {#viewer}

<div id="physical-majority-ring-signature-viewer"></div>

## What's next? {#questions}

- With s=3, N=1 and the other two coins random, find the probability that the signer can sign m_0=1.
- Find the probability of successful signing as a formula in s and N.
- With s=3, N=1 and a successful signature, find the probability that an observer guesses the signer's box.
- How does the ease of guessing the signer's box change as the number of rooms N grows?
- If majority is replaced by the original rule, where the parity of the number of tails in each room encodes m_k, how do the success probability and the ease of guessing change?

## Related {#source}

- Xavier Bultel, [Physical Ring Signature](https://doi.org/10.4230/LIPIcs.FUN.2024.7), FUN 2024, LIPIcs 7:1–7:18.
- The paper builds a procedure with locked boxes of coins that lets a member of a group sign without revealing who signed; there, the message is encoded by the parity of the number of tails in each room. This problem replaces that checking rule with a majority vote.
