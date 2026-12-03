---
title: A Painting Game on a Ring
summary: Players take turns choosing points on a ring, painting shortest routes. One wants the game short, the other long. How many points are chosen?
tags: [graph theory, combinatorial games]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["geodesic convexity (convex hull)","Maker-Breaker positional game"],"warnings":[{"type":"ambiguity","detail":"Read 'painting happens only once' as the geodesic closure, not as an iterated convex hull"},{"type":"uncertain_judgment","detail":"U3: comparison with known results (research on geodetic games) was insufficient. E2: hesitated between 2 and 3 and chose the lower"},{"type":"unverified_example","detail":"P_4 (Bob first) is unverified. The parity-dependent difference in E2 is based on expectation"}]}
ja_source: 9f15fb72ea77
---

# A Painting Game on a Ring

## Problem {#statement}

Place n points (n≥3) in a ring and join each pair of neighbouring points by a line. The "distance" between two points is the smallest number of lines one must pass along to get from one to the other, and a route joining them with exactly that many lines is called a "shortest route".

Alice and Bob take turns choosing one point that is not yet painted. If S is the set of points chosen so far, then the points of S, and every point lying on a shortest route between two points of S, are painted. When there are several shortest routes, the points on all of them are painted (painting does not spread further from painted points). The game ends when every point is painted. Alice wants the total number of chosen points (by both players) to be as small as possible, Bob wants it as large as possible; the total when both play their best is called the "length of the game".

How does the length of the game change as n runs through 3, 4, 5, …? Find a rule for the case where Alice chooses first and for the case where Bob chooses first, and explain why it holds.

## See an example {#demo}

<div id="cycle-interval-game-demo"></div>

## Try it {#viewer}

<div id="cycle-interval-game-viewer"></div>

## What's next? {#questions}

- For n=4, find the length of the game when Alice goes first and when Bob goes first.
- For n=5 and n=6, find the length of the game in both cases.
- How does the length of the game differ depending on whether Alice or Bob goes first?
- How does the length of the game change if, instead of a ring, we use the grid of points and lines of an m×k board?

## Related {#source}

- S. N. Araújo, F. Benevides, N. Martins, N. Nisse, R. Sampaio, [The Closed Hull Game and the Closed Interval Game](https://doi.org/10.4230/LIPIcs.FUN.2026.4), FUN 2026, LIPIcs 4:1–4:12.
- The paper studies how hard it is to compute the length of this game on general graphs and shows that it can be computed efficiently on special graphs such as trees. This problem restricts the graph to a ring of n points and asks how the length changes with n.
