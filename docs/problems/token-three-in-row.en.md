---
title: Tic-Tac-Toe with Movable Tokens
summary: "Three-in-a-row with few tokens, where whoever lines up three first wins: how does the result depend on board and token count?"
tags: [combinatorial games, tic-tac-toe]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["Retrograde analysis on the state-transition graph","Maker-Maker game on a hypergraph"],"warnings":[{"type":"ambiguity","detail":"Interpreted as an immediate draw at the second occurrence of the same state"},{"type":"uncertain_judgment","detail":"U3: set to 2 because exhaustive search is hard on large boards, so few instances can be tried"},{"type":"unverified_example","detail":"The irregular transitions in E2 are a conjecture. The adjacent-move version on 3×3 with t=3 is unverified"}]}
ja_source: 4dcd8fb887d2
---

# Tic-Tac-Toe with Movable Tokens

## Problem {#statement}

On a grid board with m rows and n columns (2t < mn), Red and Blue each have t tokens. Red moves first, and the players alternate. On a turn a player does exactly one of the following: place a token from hand on an empty cell, pick up one of their own tokens on the board and put it on another empty cell (anywhere), or pass.

A "line" is 3 cells in a straight row horizontally, vertically or diagonally (lines do not wrap around the edges). Whoever first fills some line with their own tokens wins. A "state" is the placement of the tokens on the board together with whose turn it is; as soon as the same state appears for the second time, the game is a draw.

With best play by both players, is the result a first-player win, a second-player win, or a draw, depending on the board size (m, n) and the number of tokens t?

## See an example {#demo}

<div id="token-three-in-row-demo"></div>

## Try it {#viewer}

<div id="token-three-in-row-viewer"></div>

## What's next? {#questions}

- On the 3×3 board with 2 tokens each, what is the result?
- On the 3×3 board, how does the result change for t = 3, 4?
- On the 3×4 board, find the result for each of t = 2, 3, 4.
- On the 4×4 board, find the result for each of t = 2, 3.
- If filling a line does not make Blue win and Blue only blocks Red, how does the result change?
- When the board grows to 4×5 or 5×5, how does the point where the result changes move?

## Related {#source}

- G. Bagan, Q. Deschamps, F. Galliot, M. Mikalački, N. Oijid, [Token Positional Games](https://doi.org/10.4230/LIPIcs.FUN.2026.5), FUN 2026, LIPIcs 5:1–5:22.
- The paper studies games with a limited number of tokens where only one player (Red) tries to fill a line and the other (Blue) only blocks. This problem changes it so that whoever first fills a line with their own tokens wins, and a repeated state is a draw (the paper's conclusion lists this version as future work).
