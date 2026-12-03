---
title: How High Can Two Players Push a Game-App Rating?
summary: Under an app's rounded rating rule, two players play k games; find the largest possible higher score.
tags: [rating, recurrence]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":2},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["continuous dynamical system approximation","state search on a graph"],"warnings":[{"type":"ambiguity","detail":"Interpreted the higher score as the larger of the two scores at the end"},{"type":"uncertain_judgment","detail":"Unsure of the known results for U3; hesitated between 2 and 3"},{"type":"unverified_example","detail":"The three-player example is unverified; the irregularity in E2 is a guess"}]}
ja_source: 1ccf5dc4bb64
---

# How High Can Two Players Push a Game-App Rating?

## Problem {#statement}

In a game app, when two people play, the winner takes points from the loser. If the winner has a points and the loser has b points, the winner takes 32 ÷ (1 + 10^((a−b)/400)) rounded to the nearest integer (a fractional part of exactly 0.5 is rounded up). There is no lower limit; scores may become negative.

Only two people play, both starting at 0 points, for k games in total. You may freely choose who wins each game.

Let M(k) be the largest value the higher of the two scores can reach after k games. Find M(k). Also, how does M(k) grow as k gets large?

## See an example {#demo}

<div id="elo-two-players-rounding-demo"></div>

## Try it {#viewer}

<div id="elo-two-players-rounding-viewer"></div>

## What's next? {#questions}

- Find M(2), the value for k=2.
- Find M(k) for k=1 to 12 and examine how the differences between neighbors change.
- Determine whether the growth of M(k) eventually stops.
- If scores are kept as real numbers without rounding, how does the growth of M(k) change?
- If the 32 points exchanged per game is replaced by another number, how does M(k) change?

## Related {#source}

- Rikhav Shah, [Achieving the Highest Possible Elo Rating](https://doi.org/10.4230/LIPIcs.FUN.2024.29), FUN 2024, LIPIcs 291, 29:1–29:21.
- The paper studies the highest rating reachable when n players play k games, with real-valued ratings (total points exchanged per game fixed at 1, general sharing rule). This problem takes the two-player case and replaces it with integer scores like a real app (total 32, logistic rule, rounding).
