---
title: Two Boxes of Stones — the Longest-Running Program That Stops
summary: For programs of m instructions that add, remove, and test stones in two boxes, find the most steps before stopping.
tags: [models of computation, exhaustive search]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["Busy Beaver","Minsky machine (counter machine)"],"warnings":[{"type":"ambiguity","detail":"Judging non-halting by the cutoff of 500 may not match true non-halting"},{"type":"missing_or_contradiction","detail":"Unclear whether to count the programs attaining the maximum"},{"type":"uncertain_judgment","detail":"E2 relies on an expectation of irregularity. Exhaustive search cost grows rapidly with m"},{"type":"unverified_example","detail":"The m=2 example without unconditional jumps and the dependence on the cutoff are unverified"}]}
ja_source: 9da4c14c35e5
---

# Two Boxes of Stones — the Longest-Running Program That Stops

## Problem {#statement}

There are two boxes, box 0 and box 1, both empty at first. A program is a list of m instructions numbered 0, 1, …, m−1, run starting from number 0. There are four kinds of instruction, where r is 0 or 1 and the target q is one of 0 to m:

"Put one stone in box r and go on", "Take one stone from box r and go on (do nothing if empty)", "If box r is empty, jump to number q; otherwise go on", "Jump to number q". Reaching number m means the program stops. The number of steps is the count of instructions executed before stopping, jumps included. A program that has not stopped after 500 steps is treated as "not stopping".

Among programs of m instructions that stop, let B(m) be the largest number of steps. Increase m = 1, 2, 3, … and investigate how B(m) and the fraction of non-stopping programs change.

## See an example {#demo}

<div id="two-box-stone-program-demo"></div>

## Try it {#viewer}

<div id="two-box-stone-program-viewer"></div>

## What's next? {#questions}

- For m = 1, how many programs are there, and does each one stop? What is B(1)?
- For m = 2 and 3, find the total number of programs and the number that do not stop.
- Does changing the cutoff from 500 to, say, 2000 change the results?
- How many programs attain the maximum B(m)?
- How does B(m) change if the "jump to number q" instruction is removed?
- With three boxes instead of two, how do B(m) and the non-stopping fraction change?

## Related {#source}

- Keigo Oka, [Turing Completeness of GNU find: From mkdir-Assisted Loops to Standalone Computation](https://doi.org/10.4230/LIPIcs.FUN.2026.36), FUN 2026, LIPIcs 36:1–36:16.
- The paper shows, among other things, that the file-search command find can imitate a machine that increments, decrements, and tests two numbers (a two-counter machine). This problem replaces computing the output of a given program with asking for the program of length m that runs longest before stopping.
