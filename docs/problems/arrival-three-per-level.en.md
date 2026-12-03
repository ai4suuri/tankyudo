---
title: A Ball Rolling Through a Maze with Three Rooms per Level
summary: A ball that alternates doors moves through a maze with three rooms per level. Count the door labelings that lead to goal 1 and look for clues.
tags: [graphs, deterministic processes]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["rotor-router","switching graph (ARRIVAL)"],"warnings":[{"type":"ambiguity","detail":"The number of levels h is read as arbitrary. The counting range is read as a fixed layout."},{"type":"missing_or_contradiction","detail":"Number of levels unspecified. The object of comparison is unclear."},{"type":"uncertain_judgment","detail":"Unsure whether U1 is 2 or 3 because of the effort to read the level condition."},{"type":"unverified_example","detail":"Example 4 is unverified. E2 and some clues are based on expectations."}]}
ja_source: ac426e98055f
---

# A Ball Rolling Through a Maze with Three Rooms per Level

## Problem {#statement}

There are some rooms and two goals, "goal 1" and "goal 0". Each room has two exit doors, each leading by a one-way passage to a different room or goal (never to the room itself). From every room, some sequence of passages leads to a goal. The "level" of a room is the smallest number of passages needed to reach a goal. We consider layouts with any number of levels in which every level has exactly three rooms.

The two doors of each room are labeled "even door" and "odd door". A ball is placed in the starting room. Each time the ball leaves a room, it takes the even door if it has left that room an even number of times so far, and the odd door otherwise. It stops when it reaches a goal.

For a fixed layout of rooms and passages and a fixed starting room, how many labelings (choosing which door is even in each room) make the ball reach goal 1? And is there a clue that tells which goal the ball reaches without moving it? Compare with the case of two rooms per level.

## See an example {#demo}

<div id="arrival-three-per-level-demo"></div>

## Try it {#viewer}

<div id="arrival-three-per-level-viewer"></div>

## What's next? {#questions}

- One level has three rooms A1 (doors → C1, goal 1), B1 (doors → A1, goal 0), C1 (doors → B1, goal 1). For each of the 8 labelings, find where the ball starting from A1 ends.
- In the same layout, find the number of labelings that lead to goal 1 when starting from B1 and from C1.
- For layouts with two or three levels, how are the numbers of labelings leading to goal 1 distributed over starting rooms?
- Can a clue that predicts the goal without moving the ball be found for three rooms per level?
- How does the number of labelings leading to goal 1 change when going back to two rooms per level?
- How does the bias in the counts change with four rooms per level?

## Related {#source}

- B. Gärtner, S. Haslebacher, H. P. Hoang, [Sinks and Ladders: ARRIVAL and SSG with Two Vertices per Level](https://doi.org/10.4230/LIPIcs.FUN.2026.19), FUN 2026, LIPIcs 19:1–19:16.
- The paper studies deciding which goal a door-alternating ball reaches (ARRIVAL), restricted to "ladders" where every level has only two rooms. This problem changes the number of rooms per level to three.
