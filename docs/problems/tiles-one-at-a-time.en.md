---
title: Card Hopping, Erasing One Symbol at a Time
summary: Hop between cards, erasing one shared symbol per move. Which sets of cards can be fully cleared?
tags: [combinatorics, puzzles]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["graph","hypergraph"],"warnings":[{"type":"ambiguity","detail":"Erasing when a common symbol exists was interpreted as mandatory. If optional, solvability and move counts may change. Choosing the initial card is not counted as a move."},{"type":"missing_or_contradiction","detail":"How warps are handled under the comparison rule (erase all) is not specified."},{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for E5. The extent of known results for U3 is uncertain."},{"type":"unverified_example","detail":"Example 3 is unverified. The existence of sets whose solvability flips between rules is a conjecture."}]}
ja_source: 7987f9c3ca66
---

# Card Hopping, Erasing One Symbol at a Time

## Problem {#statement}

There are several cards, each showing some symbols such as a, b, c. A card shows each symbol at most once.

First choose any card as your "current card". Then repeatedly choose a card other than the current one and move to it. If the destination and the current card both still show some symbol, you must choose **exactly one** such symbol and erase it from both cards. If they share no symbol, you simply move without erasing anything (a warp). You may move to empty cards and to cards visited before. The number of moves (warps included, the initial choice excluded) is the move count, and there is no limit on it. You succeed when every symbol on every card is erased.

Investigate under what conditions on the set of cards you can succeed. Also investigate how the successful sets and the required number of moves differ from the rule where all shared symbols are erased at once.

## See an example {#demo}

<div id="tiles-one-at-a-time-demo"></div>

## Try it {#viewer}

<div id="tiles-one-at-a-time-viewer"></div>

## What's next? {#questions}

- With the three cards "ab", "a", "b", can you succeed? If so, find one procedure.
- With the two cards "ab", "ab", find the minimum number of moves to succeed.
- For successful sets, how is the minimum number of moves related to the numbers of symbols on the cards?
- If we go back to the rule that erases all shared symbols at once, how do the successful sets and the minimum number of moves change?
- If there are four or more kinds of symbols, how does the condition for success change?

## Related {#source}

- A. G. Alberti, F. Chierichetti, M. Giacchini, D. Muscillo, A. Panconesi, E. Tani, [Man, These New York Times Games Are Hard! A Computational Perspective](https://doi.org/10.4230/LIPIcs.FUN.2026.2), FUN 2026, LIPIcs 2:1–2:23.
- The paper studies the computational difficulty of the New York Times games Letter Boxed, Pips, Strands and Tiles; for Tiles it treats whether everything can be erased under the rule that all symbols shared with the destination are erased. This problem replaces that rule with "erase exactly one shared symbol".
