---
title: Counting triangle paintings that leave only rectangles
summary: Paint half-cell black triangles so every white part is a rectangle; count such paintings by board size.
tags: [enumeration, plane geometry]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":2,"E6":2},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["transfer matrix (state transitions)","tiling"],"warnings":[{"type":"ambiguity","detail":"It is unclear whether paintings that coincide under rotation or reflection are distinguished; judged that they are distinguished"},{"type":"uncertain_judgment","detail":"The level of E5 changes depending on how viewpoints are counted"},{"type":"uncertain_judgment","detail":"For U3, the extent of known results was not checked"},{"type":"unverified_example","detail":"E6 was judged while the example of the variant with a white border remained unverified"}]}
ja_source: 55adcdda6a37
---

# Counting triangle paintings that leave only rectangles

## Problem {#statement}

We have a board of m rows and n columns. Each cell is either left white, or cut in half along a diagonal with one of the two triangles painted black. The black half can be at the top-left, top-right, bottom-right or bottom-left, so each cell has 5 choices. The outside of the board is treated as a black wall.

The unpainted parts that are joined by shared edges form one "white region". Parts that touch only at a point are not joined. A painting is called "valid" if every white region is a rectangle (a quadrilateral whose four angles are all right angles; squares and rectangles tilted 45° to the board edges are included). Paintings that coincide under rotation or reflection are counted separately.

How many valid paintings does an m × n board have? How does the count change as m and n change?

## See an example {#demo}

<div id="shakashaka-count-demo"></div>

## Try it {#viewer}

<div id="shakashaka-count-viewer"></div>

## What's next? {#questions}

- List all valid paintings of the 2 × 2 board among its 625 paintings.
- Find the valid paintings of a 1 × n board.
- Counting valid paintings of the 2 × n board for each n, what does the sequence look like?
- How does the number of valid paintings change for 3 × n boards?
- How does the count change on boards with black cells and numbers placed (the original puzzle)?

## Related {#source}

- D. Miyahara, L. Robert, P. Lafourcade, S. Kaneko, [When Locality Implies Globality: Card-Based ZKP Protocol for Shakashaka Puzzle](https://doi.org/10.4230/LIPIcs.FUN.2026.33), FUN 2026, LIPIcs 33:1–33:16.
- The paper builds a card procedure that shows one knows a solution of the puzzle "Shakashaka" without revealing it, and for this checks the patterns of every 2 × 2 block of cells. This problem replaces showing a solution of a given board with counting valid paintings, by board size, on a board with no black cells or numbers.
