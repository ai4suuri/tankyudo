---
title: Number loops under 3x−1
summary: Halve even numbers, send odd x to 3x−1, and repeat. Which loops appear, and which starts enter which loop?
tags: [number theory, dynamical systems]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["functional graph (directed graph)","dynamical system via binary expansion"],"warnings":[{"type":"ambiguity","detail":"How the starting point of a loop is defined. We adopt the reading that treats a loop as a set; the substance of the question does not change"},{"type":"missing_or_contradiction","detail":"It is not distinguished whether a cutoff is true divergence or an artifact of the choice of M"},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for E5 because the direction of proof is essentially closed"},{"type":"unverified_example","detail":"The 5x+1 cutoffs rely on the original's example and were not verified here (relevant to E2 and E3)"}]}
ja_source: af3db76ab037
---

# Number loops under 3x−1

## Problem {#statement}

Repeat the following operation on a positive integer x: if x is even, divide it by 2; if x is odd, replace it by 3x−1.

Once a number that appeared before comes back, the same sequence of numbers repeats from then on. Call this repeating sequence a "loop"; the same set of numbers counts as the same loop wherever you start writing it. Vary the starting number from 1 to N (choose N yourself). If the numbers exceed an upper limit M (for example 10^7) along the way, record that start as "cut off". A cutoff only records that M was exceeded; it does not decide whether the numbers really grow without bound.

Find which loops appear and which starting numbers enter which loop. Then compare how the picture changes when 3x−1 for odd x is replaced by 3x+1 or 5x+1.

## See an example {#demo}

<div id="odd-even-loops-demo"></div>

## Try it {#viewer}

<div id="odd-even-loops-viewer"></div>

## What's next? {#questions}

- Starting from x=7, write down the numbers until one repeats for the first time.
- For starts 1 to N, find all loops that appear under 3x−1.
- What kinds of starts enter each loop, and how do the proportions change as N grows?
- If the odd rule is put back to 3x+1, how do the loops change?
- With 5x+1 for odd x, how do the loops and cutoffs change, and how do the cut-off starts change when M changes?

## Related {#source}

- Howe Choong Yin, Alex Churchill, [A Programming Language Embedded in Magic: The Gathering](https://doi.org/10.4230/LIPIcs.FUN.2024.31), FUN 2024, LIPIcs 291, 31:1–31:19.
- The paper builds a working programming language inside a game state of the card game Magic: The Gathering, and as an example gives a program that searches for a loop of numbers under the 3x+1 rule. This problem replaces the odd-number rule 3x+1 with 3x−1 (and 5x+1 for comparison).
