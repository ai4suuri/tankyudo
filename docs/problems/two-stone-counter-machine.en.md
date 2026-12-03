---
title: A Box Machine That Removes Two Stones at a Time
summary: In a box machine changed to remove two stones at a time, study how the starting counts m, n relate to the stones left in box 0.
tags: [models of computation, finding patterns]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["counter machine","state transitions via recurrences"],"warnings":[{"type":"ambiguity","detail":"Interpreted the increment instruction as still adding one stone"},{"type":"uncertain_judgment","detail":"E3 lowered one level because it depends on hidden examples. Known-ness for U3 was not sufficiently checked"},{"type":"unverified_example","detail":"Parity dependence and asymmetry are only expected"}]}
ja_source: 7b4e97987556
---

# A Box Machine That Removes Two Stones at a Time

## Problem {#statement}

Four boxes, box 0 to box 3, hold stones. The machine uses two kinds of instruction. "Put in box i" adds one stone to box i. "Check box i" goes to the "empty" branch if box i is empty; otherwise it removes and discards 2 stones (or the only one, if there is just 1) and goes to the "not empty" branch.

The program is as follows. (A) Check box 2: if empty, halt; otherwise go to (B). (B) Check box 1: if not empty, run "put in box 0" and "put in box 3" in this order and return to (B); if empty, go to (C). (C) Check box 3: if not empty, run "put in box 1" and return to (C); if empty, go to (A). Initially box 1 has m stones, box 2 has n stones, boxes 0 and 3 are empty, and the machine starts at (A).

As m and n (non-negative integers) vary, how many stones are in box 0 when the machine halts? Make a table, conjecture the rule, and explain why it holds.

## See an example {#demo}

<div id="two-stone-counter-machine-demo"></div>

## Try it {#viewer}

<div id="two-stone-counter-machine-viewer"></div>

## What's next? {#questions}

- Find the number of stones in box 0 at halting when m=1, n=1.
- Find the number of stones in box 0 for m=3, n=1 and for m=1, n=3, and compare them.
- Fix m=1 and make a table of the stones in box 0 for n from 0 to 6.
- How does the table change if a check removes 3 stones (or all that remain, if fewer)?

## Related {#source}

- Zachary Abel, Della Hendrickson, [Baba Is Universal](https://doi.org/10.4230/LIPIcs.FUN.2024.1), FUN 2024, LIPIcs 1:1–1:15.
- The paper builds "counter machines" (machines that work only with boxes holding numbers and two instructions: add 1, and check-and-subtract 1) inside the puzzle game Baba is You, showing that even a small level can carry out any computation. This problem takes the paper's example four-box machine and changes the number of stones removed by a check from 1 to 2.
