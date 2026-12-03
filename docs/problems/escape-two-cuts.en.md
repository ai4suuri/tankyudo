---
title: An Escape Game Where Two Roads Vanish Each Round
summary: Each time the fugitive takes a step, the opponent deletes two roads. On which graphs and starts can he escape?
tags: [graphs, two-player games]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["Maker–Breaker type game","edge connectivity and cuts"],"warnings":[{"type":"ambiguity","detail":"Read 'graphs where he can win' as asking for a necessary and sufficient condition; it could also be read as asking only for sufficient examples"},{"type":"missing_or_contradiction","detail":"The definition of durability is unused in the original problem. How to count the minimum number of edges is undefined"},{"type":"uncertain_judgment","detail":"Boundary between 2 and 3 for U3"},{"type":"unverified_example","detail":"The irregularity for E2 is only an expectation"}]}
ja_source: 1da5168b11a3
---

# An Escape Game Where Two Roads Vanish Each Round

## Problem {#statement}

A figure consists of points and roads joining two points (at most one road between the same two points). Some points are "exits", and the fugitive stands on a point that is not an exit (the start).

In each round, the fugitive first moves from his current point along one road to a neighbouring point; he may not stay. Then the blocker deletes two roads anywhere in the figure (just one if only one is left). Deleted roads can never be used again. The fugitive wins if he reaches an exit. The blocker wins if, right after her deletions, no exit can be reached from the fugitive's point along the remaining roads. Both players see the whole figure and every move, and play their best.

For which figures and starts can the fugitive always win? Find the condition.

## See an example {#demo}

<div id="escape-two-cuts-demo"></div>

## Try it {#viewer}

<div id="escape-two-cuts-viewer"></div>

## What's next? {#questions}

- From the start r one road each goes to points p and q, and from each of p and q two roads go to exits (four exits). Can the fugitive win?
- Can he win on the same shape with three levels (branching in two each time, eight exits)?
- Build, with as few roads as possible, a figure in which every route from the start to an exit uses at least d roads (d ≥ 2) and the fugitive wins.
- How does that minimum number of roads change as d grows?
- If the blocker could delete three roads per round, how do the winning figures change?

## Related {#source}

- Pierre Bergé, Antoine Dailly, Yan Gerard, [Nemesis, an Escape Game in Graphs](https://doi.org/10.4230/LIPIcs.FUN.2026.7), FUN 2026, LIPIcs 7:1–7:22.
- The paper studies the game in which the blocker deletes one road per round, and how hard it is to compute who wins. This problem raises the number of roads deleted per round to two.
