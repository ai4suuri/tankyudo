---
title: A Game of Filling Bookworm Holes in Turn
summary: Two players take turns writing digits into ■ cells, fighting over whether the remaining puzzle has a unique solution. Who wins?
tags: [combinatorial games, arithmetic restoration]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["constraint satisfaction problem","combinatorial game theory"],"warnings":[{"type":"ambiguity","detail":"Since the expression is written on one line, \"in order from the top left\" is read as left-to-right order"},{"type":"missing_or_contradiction","detail":"The range of \"various layouts\" (e.g., a bound on the number of digits) is not specified"},{"type":"uncertain_judgment","detail":"E2 was set to 2 because the irregularity of where the pattern changes is unverified"},{"type":"unverified_example","detail":"The expectation that swapping the addends changes the winner is unverified"}]}
ja_source: 6a57d2b98c2b
---

# A Game of Filling Bookworm Holes in Turn

## Problem {#statement}

Consider an addition equation written on one line, such as ■□ + □■ = 1□■. A □ is a cell whose digit has been erased, and a ■ is a cell erased once more on top of that; every cell holds one digit from 0 to 9 (the same digit may be used any number of times). A leading 0 is allowed; for example, 085 counts as the 3-cell number 85. Written digits are never changed. The equation is "correct" when the value of the left side equals the value of the right side.

Two players, A and B, take turns writing digits into the ■ cells from left to right. A moves first. When all ■ cells are filled, those digits are treated like written digits, and we count the ways to fill the □ cells so that the equation is correct. If there is exactly one way, A wins; if there is none or two or more, B wins. Only layouts with at least one ■ are considered.

When both players play their best, find out who wins, for various layouts.

## See an example {#demo}

<div id="bookworm-blank-game-demo"></div>

## Try it {#viewer}

<div id="bookworm-blank-game-viewer"></div>

## What's next? {#questions}

- For the layout ■□ + □■ = 1□■ (three ■ cells, filled by A, B, A in that order), find who wins.
- For the layouts □■ + ■□ = □□ and ■□ + 3□ = □■, find who wins.
- How does the winning side change when the number or positions of the ■ cells change?
- How does the winning side change when the two addends are swapped?
- If one person fills all ■ cells instead of two players alternating, how does the question of whether some filling gives a unique solution change?

## Related {#source}

- Brynmor Chapman, Lily Chung, Erik D. Demaine, Yota Irino, Della Hendrickson, Tonan Kamata, Ryuhei Uehara, [A Bookworm Climbs up the Polynomial Hierarchy: Meta-Restoration Complexity in Arithmetic Puzzles](https://doi.org/10.4230/LIPIcs.FUN.2026.12), FUN 2026, LIPIcs 12:1–12:15.
- The paper studies how hard it is to compute whether, after part of an arithmetic restoration puzzle is erased again, one person can fill those cells so that the remaining puzzle has a unique solution. This problem changes it so that two players fill the re-erased cells in turn, one trying to make the solution unique and the other trying to prevent it.
