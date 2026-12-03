---
title: The Tree-Gap Notebook
summary: Tree gaps go into a notebook whose cells hold only 1–9. How do reading back and searching go astray?
tags: [counting, string search]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["variable-length code (self-synchronizing code)","integer compositions"],"warnings":[{"type":"ambiguity","detail":"The scope of 'discrepancy' (false matches or misses) is not defined"},{"type":"ambiguity","detail":"A remainder of 9 was interpreted as ⟨9⟩, following example 1"},{"type":"uncertain_judgment","detail":"U3: the number of readings is solvable by known counting, so hesitated between 2 and 1"},{"type":"uncertain_judgment","detail":"E5: the two viewpoints are weakly independent, so hesitated between 2 and 3"},{"type":"unverified_example","detail":"The behavior when M is changed remains only an expectation"}]}
ja_source: d7b125a69355
---

# The Tree-Gap Notebook

## Problem {#statement}

Trees stand along a straight road. Starting from the beginning of the road, a surveyor writes the distance between neighboring trees (in meters, a positive integer) in a notebook. Each cell of the notebook can hold only a number from 1 to 9.

So when a distance is larger than 9, the surveyor writes 9 and subtracts 9, repeating until the rest is 9 or less, and then writes the rest. For example, the distance 12 becomes ⟨9, 3⟩, 9 becomes ⟨9⟩, and 18 becomes ⟨9, 9⟩. A sequence of tree gaps to look for (for example 3, 12, 4) is converted into notebook form by the same rule and then searched for in the notebook's sequence of numbers.

When reading the original sequence of tree gaps back from the notebook, how many readings are possible? And how do the places found in the notebook differ from the places where the sequence of tree gaps really occurs?

## See an example {#demo}

<div id="tree-gap-notebook-demo"></div>

## Try it {#viewer}

<div id="tree-gap-notebook-viewer"></div>

## What's next? {#questions}

- List every possible original sequence of tree gaps when the notebook reads ⟨9, 9, 1⟩.
- Find the number of readings of a given notebook sequence.
- When does a place found in the notebook fail to be a real place?
- Can a real place go unfound in the notebook?
- How do the number of readings and the discrepancies change if the cell limit is 255 instead of 9?

## Related {#source}

- S. Faro, F. P. Marino, A. Moschetto, A. Pavone, A. Scardace, [The Great Textual Hoax: Boosting Sampled String Matching with Fake Samples](https://doi.org/10.4230/LIPIcs.FUN.2024.13), FUN 2024, LIPIcs 13:1–13:17.
- The paper stores distances between chosen characters of a text in 8 bits each (limit 255), splitting longer distances, to make a search index smaller. This problem changes the limit from 255 to a cell limit of 9 and recasts it as tree gaps in a notebook.
