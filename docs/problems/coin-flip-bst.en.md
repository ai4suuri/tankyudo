---
title: Reshaping a Tree by Coin Flips
summary: Each time a number enters a tree, a coin decides one node to lift. How does the insertion order affect the expected average depth?
tags: [data structures, probability]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["self-adjusting data structures (move-to-root)","Markov chains"],"warnings":[{"type":"uncertain_judgment","detail":"Hesitated between 2 and 3 for E2"},{"type":"unverified_example","detail":"The growth pattern in n used as the basis for E2 remains only an expectation"}]}
ja_source: e22c89c27d8e
---

# Reshaping a Tree by Coin Flips

## Problem {#statement}

Distinct integers are inserted one at a time into a "binary search tree": each number is a node, each node has at most one left child and one right child, and for every node, all descendants on its left are smaller and all on its right are larger. The first node is the root, and the depth of a node is the number of edges from the root to it (the root has depth 0). A new number starts at the root, moves left if it is smaller than the current node and right if larger, and is attached where there is no child.

To "lift" a node v one level: if v is the left child of its parent u, the right child of v is reattached as the left child of u, u becomes the right child of v, and v takes u's former place (swap left and right if v is a right child). Each time the second or a later number is inserted, start from the new node and, while the current node is not the root, flip a coin. On tail (probability 1/2) move to the parent; on head stop and lift that node one level. If the root is reached, do nothing.

Let n be even and consider three insertion orders: increasing 1, 2, …, n; converging 1, n, 2, n−1, …, n/2, n/2+1; and pairs 2, 1, 4, 3, …, n, n−1. For n = 2, 4, 6, 8, …, find the expected value (over all coin outcomes) of the average depth of all nodes in the final tree, and investigate how it differs between the orders and how it grows with n.

## See an example {#demo}

<div id="coin-flip-bst-demo"></div>

## Try it {#viewer}

<div id="coin-flip-bst-viewer"></div>

## What's next? {#questions}

- Find the expected average depth for the increasing order 1, 2, 3, 4 with n=4.
- Find the same expected value for the converging and pairs orders with n=4.
- For n=6 and 8, in what order do the three expected values line up?
- As n grows, how fast does the expected value grow for each of the three orders?
- How do the three expected values change if the tail probability p is changed from 1/2?

## Related {#source}

- Gerth Stølting Brodal, [Bottom-Up Rebalancing Binary Search Trees by Flipping a Coin](https://doi.org/10.4230/LIPIcs.FUN.2024.6), FUN 2024, LIPIcs 291, 6:1–6:15.
- The paper studies, for any tail probability p and large n, a procedure that stores no extra information in the tree and lifts at most once per insertion by flipping coins. This problem fixes p at 1/2 and asks for exact values at small n.
