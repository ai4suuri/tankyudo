---
title: A Box for Putting In and Taking Out Stones
summary: Stones go into and out of a box in amounts from fixed ranges. Which stone counts can occur?
tags: [integers, reachability]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["state transition graph","numerical semigroup"],"warnings":[{"type":"ambiguity","detail":"\"Possible values\" interpreted as values reachable by finitely many operations"},{"type":"missing_or_contradiction","detail":"The form in which the answer set should be described is not specified"},{"type":"uncertain_judgment","detail":"U3 is 2 because it is hard to judge how far known results settle the original problem; E2 is 2 because the irregular behavior is only expected"},{"type":"unverified_example","detail":"The example (2,3,4,4) is unverified. The constant-multiple hint was guessed from comparing (2,2,3,3) and (4,4,6,6)"}]}
ja_source: 10704acee5c2
---

# A Box for Putting In and Taking Out Stones

## Problem {#statement}

A box starts empty and can hold any number of stones. Fix positive integers a ≤ b and c ≤ d. You may perform the following two operations in any order, any number of times.

- Put in: choose an integer i with a ≤ i ≤ b and put i stones in.
- Take out: choose an integer j with c ≤ j ≤ d and take j stones out. This is allowed only when the box holds at least j stones.

A number of stones the box can hold after finitely many operations is called a "reachable value".

Describe the set of all reachable values in terms of a, b, c, d. Also, under what conditions on a, b, c, d is every integer 0 or greater reachable?

## See an example {#demo}

<div id="stone-box-in-out-demo"></div>

## Try it {#viewer}

<div id="stone-box-in-out-viewer"></div>

## What's next? {#questions}

- When a = b = 2 and c = d = 3, can the box hold exactly 1 stone? If so, find a sequence of operations.
- How do the reachable values differ between (a,b,c,d) = (2,2,2,2) and (4,4,6,6)?
- When a = b and c = d, find the set of all reachable values.
- How does the condition for reaching every integer change when there is a range to choose from, such as b > a or d > c?
- With two boxes, each with its own put-in and take-out operations, what pairs of counts are reachable?

## Related {#source}

- MIT Hardness Group, Hayashi Ani, Erik D. Demaine, Holden Hall, Ricardo Ruiz, Naveen Venkat, [You Can't Solve These Super Mario Bros. Levels: Undecidable Mario Games](https://doi.org/10.4230/LIPIcs.FUN.2024.22), FUN 2024, LIPIcs 22:1–22:20.
- The paper shows that deciding whether one can get from a start to a goal through devices that increase, decrease, or test a number for zero (counters) can be undecidable, and applies this to Mario games. This problem keeps only range-based increase and decrease on a single box and asks for the whole set of reachable counts.
