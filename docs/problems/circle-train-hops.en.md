---
title: "Rides on a loop line: farthest station versus the average"
summary: On a loop line where a ride moves 1 or k stations, study how the ratio of the farthest ride count to the average changes with n and k.
tags: [graph theory, distance]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 2, "E3": 3, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 2}, "reframe_mentions": ["circulant graph (Cayley graph)", "L-shaped tilings of the lattice"], "warnings": [{"type": "ambiguity", "detail": "Unclear over what range 'the ratio is large' is compared (fixed n or overall)"}, {"type": "uncertain_judgment", "detail": "E2 is 2 because the irregular behavior is only expected; U3 is between 2 and 3 in terms of how well known it is"}, {"type": "unverified_example", "detail": "The isomorphism via k⁻¹ and the symmetry of the distance distribution are only expected"}]}
ja_source: 5b29e8f4f167
---

# Rides on a loop line: farthest station versus the average

## Problem {#statement}

n stations numbered 0, 1, …, n−1 are placed evenly around a circle (n ≥ 5). One train ride moves you either 1 station or k stations, clockwise or counterclockwise. Here k is a fixed integer with 2 ≤ k < n/2. The distance from station a to station b is the smallest number of rides needed to get there.

Let D be the largest distance over all pairs of stations. Let μ be the average distance from station 0 to the other n−1 stations.

How does the ratio D/μ change as n and k vary? For which n, k is the ratio large (or small)?

## See an example {#demo}

<div id="circle-train-hops-demo"></div>

## Try it {#viewer}

<div id="circle-train-hops-viewer"></div>

## What's next? {#questions}

- For n = 8, k = 2, tabulate the distance from station 0 to every station, and find D and μ.
- With k = 2 fixed, how does D/μ change as n increases from 7?
- With n fixed, how does D/μ change as k varies?
- If rides of m stations are also allowed besides 1 and k, how does D/μ change?

## Related {#source}

- A. Merino, B. Subercaseaux, [A Demigod's Number for the Rubik's Cube](https://doi.org/10.4230/LIPIcs.FUN.2026.31), FUN 2026, LIPIcs 31:1–31:20.
- The paper estimates the number of moves for the Rubik's Cube using the relation between the largest and average distance in diagrams that look the same from every point, such as the diagram whose points are cube states joined when one move apart. This problem replaces that diagram with stations on a loop line and "±1 or ±k station" rides, and asks how the ratio fluctuates with n and k.
