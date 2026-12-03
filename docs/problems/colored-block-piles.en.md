---
title: Knocking Down Piles of Colored Blocks
summary: Two players alternately pull blocks from piles of blue, red and green blocks; find how to tell the outcome type from the colors.
tags: [combinatorial games, winning strategies]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["Combinatorial game theory (sums of games)","Hackenbush"],"warnings":[{"type":"ambiguity","detail":"Took \"keep adding piles\" to mean finding a rule for general k. It could also be read as enumerating each k exhaustively"},{"type":"missing_or_contradiction","detail":"No explanation that the four classes cover all positions"},{"type":"uncertain_judgment","detail":"U3: hesitated between 2 and 3 because known theory nearly settles the original problem"},{"type":"unverified_example","detail":"\"The bottom color matters strongly\" remains only an expectation"}]}
ja_source: 289dd8705900
---

# Knocking Down Piles of Colored Blocks

## Problem {#statement}

On a table there are several piles of blocks stacked vertically; each block is blue, red or green. Two players, "Blue" and "Red", take turns. On a turn, a player picks one block from one pile — Blue picks a blue or green block, Red picks a red or green block — and removes that block together with every block above it. The remaining blocks keep their colors. A player who has no block to pick on their turn loses.

Each position falls into one of four types: "Blue wins" (Blue wins whoever moves first), "Red wins" (likewise for Red), "first player wins", and "second player wins". Here "wins" means having a way to play that wins however the opponent plays.

Find a way to decide the type of a position from the color sequences of the piles. Start with a single pile, then increase the number of piles.

## See an example {#demo}

<div id="colored-block-piles-demo"></div>

## Try it {#viewer}

<div id="colored-block-piles-viewer"></div>

## What's next? {#questions}

- For one pile of height 2, find the type of each of the 9 color sequences.
- For one pile, find how the 3^n sequences of height n split among the four types.
- With two piles, check whether the type of the whole is determined by the types of the two piles.
- Find a way to decide the type that works for any number of piles.
- How does the method change if, whenever a block is taken from a pile, the rest of that pile is repainted green?

## Related {#source}

- K. Burke, M. Ferland, S. Huntemann, S. Teng, [A Tractability Gap Beyond Nim-Sums: It's Hard to Tell Whether a Bunch of Superstars Are Losers](https://doi.org/10.4230/LIPIcs.FUN.2024.8), FUN 2024, LIPIcs 8:1–8:14.
- The paper studies a game (Paint Can) in which the rest of a pile is repainted green once a block is taken from it, and shows that deciding the winner with many piles is computationally hard. This problem drops the repainting rule, so the remaining blocks keep their colors.
