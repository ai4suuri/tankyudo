---
title: Which numbers do the remainders of powers of 2 reach?
summary: Count how often 2^x mod a prime p equals each y, and study the patterns that appear as p changes.
tags: [number theory, remainders]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["order of a group","cyclic group"],"warnings":[{"type":"ambiguity","detail":"\"Pattern\" is read as the distribution of values; another reading includes the correspondence for each y"},{"type":"uncertain_judgment","detail":"U3 is largely settled by known theory; borderline with 2"},{"type":"unverified_example","detail":"That c splits into two kinds in general, and the variant with composite moduli, are expectations"}]}
ja_source: 3da4c68b3edf
---

# Which numbers do the remainders of powers of 2 reach?

## Problem {#statement}

Fix a prime p of at least 3. For each x = 0, 1, …, p−2, compute the remainder of 2^x divided by p.

For each integer y from 1 to p−1, let c(y) be the number of x whose remainder is y. For example, when p = 7, c(1), c(2), c(4) are 2 and c(3), c(5), c(6) are 0.

As p changes, what patterns can the combination of values of c(y) (which values appear for how many y) take? And for which primes p is c(y) = 1 for every y?

## See an example {#demo}

<div id="powers-of-two-remainders-demo"></div>

## Try it {#viewer}

<div id="powers-of-two-remainders-viewer"></div>

## What's next? {#questions}

- For p = 7, find the remainders of 2^x divided by 7 for x = 0 to 5, and write down c(1) to c(6).
- Find all c(y) for p = 5, 11, 13.
- As p grows from 3, what patterns of values of c(y) appear?
- What condition decides the primes p for which c(y) = 1 for every y?
- How do the patterns change if powers of 3 or 5 are used instead of 2?
- How does the behavior of c(y) change if p is replaced by a number that is not prime?

## Related {#source}

- Victor S. Miller, [Short Programs for Functions on Curves: A STOC Rejection](https://doi.org/10.4230/LIPIcs.FUN.2024.34), FUN 2024, LIPIcs 291, 34:1–34:4.
- The paper looks back on the history and influence of an unpublished manuscript giving a fast way to compute the Weil pairing on elliptic curves, motivated by linking discrete logarithms on elliptic curves to discrete logarithms in the multiplication of a finite field. This problem keeps only the target side of that link and turns it into a question about remainders modulo a prime: given a power's result y, how many exponents x produce it?
