---
title: Rook Hunt in the Fog
summary: In chess where the enemy king is unseen, can king and rook always win from any start on a rectangular board? Study it by board shape.
tags: [games, imperfect information]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["belief-state search in imperfect-information games","pursuit-evasion games"],"warnings":[{"type":"ambiguity","detail":"Interpreted as White being able to use the history of observations. Another reading decides only from the observation at each moment"},{"type":"missing_or_contradiction","detail":"Whether the white king may make a suicidal move is not stated explicitly"},{"type":"uncertain_judgment","detail":"E3 set to 2 because the comparison of configuration shapes is unverified"},{"type":"unverified_example","detail":"The irregularity in E2 and the open status in U3 are expectations"}]}
ja_source: a470e0decbff
---

# Rook Hunt in the Fog

## Problem {#statement}

On a rectangular board with m rows and n columns (m, n ≥ 3) there are only a white king and rook and a black king. Pieces move as in chess (a king steps to one of its 8 neighbours, a rook goes any distance along a row or column, no jumping). White moves first and the sides alternate. There is no "check"; whoever takes the opposing king wins.

White sees only the squares a white piece could move to next. White is told only the black king's starting square; afterwards it learns where the king went only if it enters a seen square (White may remember everything it has seen). Black knows the whole board and picks the move worst for White. Black must step each turn and is taken if it enters a square a white piece can move to; if it has only such squares, Black loses. A white piece next to the black king is taken by Black unless the other white piece could move to its square, and then White can no longer guarantee a win. If White moves its king next to the black king, Black takes it and White loses. Draw rules are ignored.

"White can guarantee a win" means White has a way of playing that wins in finitely many moves however Black moves. Starting positions are all ways of placing the three pieces on distinct squares.

How does the board shape (m, n) affect whether White can guarantee a win from every starting position? When some starting positions do not allow it, what are they like?

## See an example {#demo}

<div id="fog-rook-endgame-demo"></div>

## Try it {#viewer}

<div id="fog-rook-endgame-viewer"></div>

## What's next? {#questions}

- On a 3×3 board with white king a1, white rook b1, black king c3, decide whether White can guarantee a win, and if so in how many moves at worst.
- For each of the 504 positions on the 3×3 board, check whether White can guarantee a win.
- Find the positions among all 1320 on the 3×4 board where White cannot guarantee a win.
- Among all 3360 positions on the 4×4 board, find where the black king starts in those where White cannot guarantee a win.
- As the board grows, how do the number of such positions and the black king's starting squares change?
- Going back to the 8×8 board, what does the full set of positions without a guaranteed win look like?

## Related {#source}

- M. Gehnen, J. Stannat, [Endgames in Fog of War Chess](https://doi.org/10.4230/LIPIcs.FUN.2026.21), FUN 2026, LIPIcs 21:1–21:20.
- The paper studies endgames of chess with limited vision (Fog of War chess) on the 8×8 board and shows that with king and rook there are starting positions without a guaranteed win. This problem replaces the board with an m-by-n rectangle.
