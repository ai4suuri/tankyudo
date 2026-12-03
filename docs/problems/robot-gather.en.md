---
title: Gathering Robots with One Command Word
summary: Send the same command word to robots at every possible start and find the shortest word gathering all on one goal.
tags: [discrete mathematics, automata]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 2, "E3": 3, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 3}, "reframe_mentions": ["synchronizing automata (reset words)", "state graph via subset construction"], "warnings": [{"type": "missing_or_contradiction", "detail": "It is not stated how to handle the case where no command word exists"}, {"type": "uncertain_judgment", "detail": "For E2, it was unclear whether phenomena that are hard to explain can be expected; hesitated between 2 and 3"}, {"type": "unverified_example", "detail": "Example 4 (2×3, goal bottom-right) is unverified"}]}
ja_source: e0ba4d4518c4
---

# Gathering Robots with One Command Word

## Problem {#statement}

A room is a rectangular grid surrounded by walls. Each cell inside is either "empty" or "wall", and the empty cells are all connected through up/down/left/right adjacency. One cell of the room is chosen as the "goal".

Prepare as many copies of this room as there are empty cells, and place one robot on a different empty cell in each copy, so that every starting position has exactly one robot. All robots receive the same word of commands from u (up), d (down), l (left), r (right) and execute it simultaneously, one letter at a time. Each command moves a robot one cell in that direction, but if the target is a wall (including the border) the robot stays put. Only the positions after the whole word has been executed count.

Find the length of the shortest word after which every robot stands on the goal. How does that length change with the shape of the room and the position of the goal?

## See an example {#demo}

<div id="robot-gather-demo"></div>

## Try it {#viewer}

<div id="robot-gather-viewer"></div>

## What's next? {#questions}

- In a 3×3 room without walls and the goal at the bottom-right corner, find the length of the shortest word gathering all 9 robots.
- In a 3×3 room whose only wall is the center cell, with the goal at the bottom-right corner, find the shortest length.
- In a room 3 rows by 4 columns with a wall in row 2 from the top and column 2 from the left, compare the shortest lengths for the goal at the bottom-right and at the top-left.
- In an m×n room without walls, how does the shortest length depend on m, n and the goal position?
- Is there a room with connected empty cells for which no word gathers everyone on one cell?

## Related {#source}

- A. Panconesi, P. M. Posta, M. Giacchini, [Coordinating "7 Billion Humans" Is Hard](https://doi.org/10.4230/LIPIcs.FUN.2024.26), FUN 2024, LIPIcs 26:1–26:16.
- The paper shows that deciding whether one command word can bring robots in separate rooms all onto goal cells is NP-hard (PSPACE-complete when holes are added). This problem replaces "can they be brought there?" with the shortest length of a word gathering robots from every starting position onto one cell.
