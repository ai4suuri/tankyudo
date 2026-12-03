---
title: Eating Ice Cream with a Square Scoop
summary: Eat ice cream with a square scoop while avoiding chocolate chips. How do the shape and size of the leftovers change?
tags: [computational geometry, lattice points]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":3},"U":{"U1":2,"U2":3,"U3":2},"reframe_mentions":["mathematical morphology (opening)","covering problems"],"warnings":[{"type":"ambiguity","detail":"Adopted the reading that eating removes the interior (open set) while permission is judged on the closed square. If both used the closed square, the boundary of the remainder would change"},{"type":"missing_or_contradiction","detail":"How to describe the 'shape' of the remainder is undefined"},{"type":"uncertain_judgment","detail":"Lowered E5 by one level due to doubt about independence of viewpoints, and U3 by one level due to doubt about the scope of known results"},{"type":"unverified_example","detail":"Example 4 and the change in connectivity depending on the ratio of point spacing to a are only expectations"}]}
ja_source: 64decf8de513
---

# Eating Ice Cream with a Square Scoop

## Problem {#statement}

The whole plane is ice cream with finitely many chocolate chips in it. Each chip sits at a point with integer coordinates; call the set of chips S. Let a be a positive integer and k an integer at least 1.

The scoop is a square of side a with sides parallel to the x- and y-axes, and its lower-left corner is placed at a point whose coordinates are both multiples of 0.5. You may eat the interior (border excluded) of the square only when the square (border included) contains fewer than k chips. Points whose coordinates are both multiples of 0.5 are called grid points, and the grid points that no placement of the scoop eats are called the "remainder". Joining remaining points that are 0.5 apart horizontally or vertically splits the remainder into clusters.

As S, a and k change, how do the shape of the remainder, the number of remaining points, and the number of clusters change?

## See an example {#demo}

<div id="square-scoop-ice-cream-demo"></div>

## Try it {#viewer}

<div id="square-scoop-ice-cream-viewer"></div>

## What's next? {#questions}

- For S = {(4,4), (5,4), (4,5), (5,5), (7,7)}, a = 2, k = 3, find all remaining grid points.
- With the same S and a = 2, find the number of remaining points and clusters for k = 1 and k = 2.
- As k increases by 1 at a time, in what order does the remainder shrink or vanish?
- How does the number of clusters depend on the spacing of the chips relative to a?
- If the scoop is changed back to a disk of radius a, how does the shape of the remainder change?

## Related {#source}

- Kien Huynh, Valentin Polishchuk, [Eating Ice-Cream with a Colander](https://doi.org/10.4230/LIPIcs.FUN.2024.32), FUN 2024, LIPIcs 32:1–32:4.
- The paper surveys the "k-order α-hull" (D. Krasnoshchekov, V. Polishchuk, IPL 114(1-2):76–83, 2014), obtained by carving away disks of radius α that hold fewer than k points, together with the view of eating ice cream around chocolate chips. This problem replaces the disk scoop with an axis-parallel square and restricts its positions to steps of 0.5.
