---
title: How Many Bugs for the Safe Houses? The Distribution over All Layouts
summary: Study how the fewest bugs needed to tell time-window safe houses apart is distributed over all layouts.
tags: [graph theory, enumeration]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":2}}
ja_source: 93395396b709
---

# How Many Bugs for the Safe Houses? The Distribution over All Layouts

## Problem {#statement}

Take the number line as a time axis. Each of m safe houses has an opening window, a closed interval [start, end]. Two houses whose windows overlap even for an instant (sharing only an endpoint counts) are "connected", and every house is considered connected to itself.

A bug is placed in some house, and any number of bugs may share a house. Each bug may choose, among the houses connected to its own house, any set of houses to listen to (possibly none). The set of bugs listening to a house is that house's "signature". A placement is "identifiable" if no signature is empty and no two houses have the same signature.

Assume all 2m endpoints are distinct, the houses are unnamed, and layouts are distinguished only by the order of the endpoints (which two endpoints are the start and end of one window). There are 1·3·5·…·(2m−1) layouts. For each layout find the minimum number of bugs needed to identify all houses, and study the distribution: how many layouts give each value. As m grows, how do the shares of the values and the most frequent value change?

## See an example {#demo}

<div id="berlin-safe-house-distribution-demo"></div>

## Try it {#viewer}

<div id="berlin-safe-house-distribution-viewer"></div>

## What's next? {#questions}

- Find the minimum for each of the 3 layouts with m=2.
- Find how many of the 15 layouts with m=3 have each minimum.
- Find the distribution for m=4, 5, 6 and see how the shares and the most frequent value change.
- How many layouts have minimum equal to m, as m grows?
- How does the distribution change if each house may hold at most one bug?

## Related {#source}

- G. Cordasco, L. Gargano, A. A. Rescigno, [The Berlin Safe House Puzzle: Spycraft via Interval Graphs](https://doi.org/10.4230/LIPIcs.FUN.2026.13), FUN 2026, LIPIcs 13:1–13:18.
- The paper gives a fast method that, for one given arrangement of windows, places at most twice the minimum number of bugs. This problem instead takes all layouts of m houses and asks for the distribution of the minimum.
