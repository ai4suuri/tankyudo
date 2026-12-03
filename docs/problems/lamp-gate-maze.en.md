---
title: The Maze House of Lamps and Turnstiles
summary: In a house where lamp states decide which one-way gates open, find what decides whether the exit can be reached.
tags: [graphs and reachability, puzzles with changing states]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["state transition system (automaton)","Petri net"],"warnings":[{"type":"ambiguity","detail":"Interpreted as allowing any number of gates of each color per lamp; could also be read as one of each"},{"type":"missing_or_contradiction","detail":"Unclear whether gates not belonging to any lamp are allowed. The stopping condition for the characterization is open"},{"type":"uncertain_judgment","detail":"U3 depends on judging how far known results of computational complexity theory reach"},{"type":"unverified_example","detail":"Example 4 (three lamps) and the symmetry hint are unverified, only expected"}]}
ja_source: 9f4a8d38bf5f
---

# The Maze House of Lamps and Turnstiles

## Problem {#statement}

A maze house at an amusement park has several rooms, joined by one-way turnstile gates. Each lamp in the house is either "on" or "off", and every gate is a green gate or a red gate assigned to exactly one lamp. A lamp may have any number of green gates and any number of red gates.

A green gate can be passed only while its lamp is on, and passing it turns the lamp off. A red gate can be passed only while its lamp is off, and passing it turns the lamp on. There is a single visitor, who may freely choose which passable gate to go through. The visit ends as soon as the visitor reaches the exit room.

Given the rooms and gates, the starting state of every lamp, and the entrance and exit rooms, can the visitor reach the exit? Build houses where the exit can be reached and houses where it cannot, compare them, and investigate what features decide reachability, looking at both the gate layout and the starting lamp states.

## See an example {#demo}

<div id="lamp-gate-maze-demo"></div>

## Try it {#viewer}

<div id="lamp-gate-maze-viewer"></div>

## What's next? {#questions}

- In a house with one lamp and two rooms, entrance 0 and exit 1, with a green gate 0→1 and a red gate 1→0, check whether the exit can be reached when the lamp starts on and when it starts off.
- In a house with rooms S, A, B, G (entrance S, exit G), with lamp X's red gate S→A, X's green gate A→B, lamp Y's green gate B→G and Y's red gate B→S, check reachability for each of the four starting states.
- When the exit can be reached, how is the fewest number of gate passes determined by the layout and the starting state?
- In a house with k lamps, how many "room and lamp states" combinations can the visitor reach at most?
- How does reachability change if the gates are replaced by doors that one path can switch either way (like the open-close door in the paper)?

## Related {#source}

- MIT Hardness Group, H. Ani, E. D. Demaine, H. Hall, M. Korman, [PSPACE-Hard 2D Super Mario Games: Thirteen Doors](https://doi.org/10.4230/LIPIcs.FUN.2024.21), FUN 2024, LIPIcs 21:1–21:19.
- The paper builds door gadgets with two states, open and closed, in 2D Super Mario games and shows that deciding whether a level can be completed is hard. This problem recasts one of them, the symmetric self-closing door (one path usable only when open that closes it, another usable only when closed that opens it), as lamps and turnstiles in an amusement-park maze house.
