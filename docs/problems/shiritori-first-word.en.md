---
title: Shiritori with a Fixed Word List
summary: Two players play shiritori using only a given word list. Which first words guarantee a win for the first player?
tags: [combinatorial games, directed graphs]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["view with letters as vertices and words as edges","edge geography game"],"warnings":[{"type":"ambiguity","detail":"whether the list is fixed or arbitrary"},{"type":"missing_or_contradiction","detail":"how the removed word itself is treated in the comparison is unspecified"},{"type":"uncertain_judgment","detail":"E2 = 3 rests on the expectation that the effect of removal is irregular"},{"type":"unverified_example","detail":"hints about the range of the removal's effect are unverified"}]}
ja_source: fe02063b50f7
---

# Shiritori with a Fixed Word List

## Problem {#statement}

Two people play shiritori (a Japanese word-chain game). Only words from a list fixed in advance may be used. The first player says any word from the list; after that, players take turns saying a word from the list that starts with the last letter (kana) of the previous word. A word once said cannot be used again. A player who has no word to say on their turn loses.

Letters are compared exactly as written in kana, and voiced marks count (ご and こ are different letters). Words ending in a small kana, a long-vowel mark, or ん are not put in the list. One may also picture the list as a diagram: each word is a point, with an arrow from word A to word B when B may follow A.

When the list is the 12 words りんご, ごりら, らっぱ, ぱんだ, だるま, まり, りす, すいか, かめ, めだか, からす, すずめ, find from which first words the first player can always win.

## See an example {#demo}

<div id="shiritori-first-word-demo"></div>

## Try it {#viewer}

<div id="shiritori-first-word-viewer"></div>

## What's next? {#questions}

- Find the first words that guarantee a win when the list is just りす, すいか, かめ.
- How does the set of winning first words change when one word is removed from the 12-word list?
- For each removed word, which first words switch from winning to losing, or from losing to winning?
- Find the winning first words for a list you make yourself.
- How does the outcome change if the first word is fixed in advance?

## Related {#source}

- Benjamin G. Rin, Atze Schipper, [Arimaa Is PSPACE-Hard](https://doi.org/10.4230/LIPIcs.FUN.2024.27), FUN 2024, LIPIcs 291, 27:1–27:24.
- The paper shows that deciding a win in the board game Arimaa is computationally hard, by a reduction from a game where players alternately mark points of a directed graph (Generalized Geography). This problem recasts that game as shiritori on a fixed word list, and lets the first player choose the first word freely.
