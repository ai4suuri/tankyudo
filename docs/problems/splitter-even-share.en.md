---
title: Dividing into n equal parts with halving devices
summary: Wire devices that split a flow in half so that a flow of 1 reaches n exits equally. How few devices suffice?
tags: [networks and flows, combinatorial optimization]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 2, "E3": 3, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 2}, "reframe_mentions": ["Markov chains (absorption probabilities)", "finite automata"], "warnings": [{"type": "ambiguity", "detail": "Whether a splitter with 0 inlets is allowed is undefined; interpreted as allowed with flow 0"}, {"type": "uncertain_judgment", "detail": "U3: insufficient check of whether the minimum count under these constraints is known"}, {"type": "unverified_example", "detail": "Minimum for n≥5 is unverified, so the E2 classification is a projection"}]}
ja_source: 77634c765cfa
---

# Dividing into n equal parts with halving devices

## Problem {#statement}

A "splitter" is a device with at most 2 inlets and exactly 2 outlets; it sends half of the total flow coming in to each of its two outlets. Pipes have no upper limit on how much they carry. There is one inlet from outside; it connects to one splitter and counts as one of that splitter's inlets.

Each of a splitter's two outlets is connected either to an inlet of some splitter (possibly itself; loops are allowed) or to one of n final exits. Each final exit receives exactly one pipe. If both outlets of one splitter go into the same splitter, they count as 2 inlets there. Pipes carrying 0 and splitters receiving nothing are allowed, but all the flow put in must reach some final exit.

When a flow of 1 is put in from outside, what is the smallest number of splitters needed so that every one of the n final exits receives exactly 1/n? Find it for n = 2, 3, 4, ….

## See an example {#demo}

<div id="splitter-even-share-demo"></div>

## Try it {#viewer}

<div id="splitter-even-share-viewer"></div>

## What's next? {#questions}

- For n = 3, can it be done with 2 splitters? What about 3?
- Find the minimum number for n = 4.
- Find the minimum number for n = 5.
- How does the minimum number change as n grows?
- With n outside inlets, where a flow of 1 put into any one inlet must split equally over the n exits, how does the minimum number change?

## Related {#source}

- Basile Couëtoux, Bastien Gastaldi, Guyslain Naves, [The Steady-States of Splitter Networks](https://doi.org/10.4230/LIPIcs.FUN.2024.9), FUN 2024, LIPIcs 9:1–9:14.
- The paper models the belts and splitters of the game Factorio as directed graphs, and treats how to compute steady states, designs of equal-sharing networks with many inlets and outlets, and lower bounds on their number of splitters. This problem uses a single outside inlet and removes the belt capacity limit, and turns building an equal-sharing network into the question of the smallest number of splitters needed.
