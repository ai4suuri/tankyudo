---
title: Number trees that only keep left and right in order
summary: In how many ways can 1..n be written on a binary tree so every left part is below every right part? Compare with BSTs.
tags: [enumeration, binary trees]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["generating functions","permutation patterns"],"warnings":[{"type":"ambiguity","detail":"The point of comparison in \"how they differ\" is left open"},{"type":"uncertain_judgment","detail":"U3: set to 2 because it is unconfirmed whether the original sequence is known"},{"type":"uncertain_judgment","detail":"E2: features as a collection remain only expectations"},{"type":"unverified_example","detail":"Example D (heap-type variant) has not been computed"}]}
ja_source: 503c91ec6ab1
---

# Number trees that only keep left and right in order

## Problem {#statement}

A binary tree is a tree branching out from a vertex called the root, where each vertex has at most one left child and at most one right child. Shapes distinguish left from right: a shape with only a left child and one with only a right child are different shapes.

Write 1, 2, …, n on the vertices of such a tree, one number each. Call it a weak search tree if, at every vertex, all numbers on the left child and its descendants are smaller than every number on the right child and its descendants. The vertex's own number has no condition, and the condition counts as satisfied at a vertex with only one child or with no children. For example, for n=2 there are 4 of them: 2 shapes times 2 numberings.

How many weak search trees are there, counted as pairs of a shape and a numbering? Study the sequence of counts as n changes, and find how it differs from the sequence of counts of ordinary binary search trees (trees where each vertex's number is larger than every number among its left descendants and smaller than every number among its right descendants).

## See an example {#demo}

<div id="weak-search-tree-count-demo"></div>

## Try it {#viewer}

<div id="weak-search-tree-count-viewer"></div>

## What's next? {#questions}

- How many weak search trees are there for n=3?
- Find the counts for n=4 and 5; how do they differ from the ordinary BST counts 1, 2, 5, 14, 42?
- For a fixed shape, how does the number of valid numberings change from shape to shape?
- As n grows, how much faster does the number of weak search trees grow than the number of ordinary BSTs?
- How does the sequence change if shapes are counted without distinguishing left and right?

## Related {#source}

- Tobias Lauer, [Weak Binary Search Trees](https://doi.org/10.4230/LIPIcs.FUN.2026.28), FUN 2026, LIPIcs 28:1–28:12.
- The paper defines trees with this weak condition and studies how to search them efficiently, and how to insert, delete and rebalance. This problem replaces the question "can we search efficiently?" with the counting question "how many trees use 1..n?".
