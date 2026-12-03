---
title: Deleting Files to Clear the Shelf
summary: Files share parts; delete j files to free as many unused parts as possible, and study the sequence of maxima.
tags: [combinatorial optimization, file systems]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":2,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["hypergraph","bipartite graph"],"warnings":[{"type":"ambiguity","detail":"\"Arrangement\" read as the incidence structure; reading it as interval structure narrows the family"},{"type":"missing_or_contradiction","detail":"\"What properties\" is open, so what to investigate is unspecified"},{"type":"uncertain_judgment","detail":"U1 could be 1 due to ambiguity, E5 could be 3. U3's judgment of the known range depends on knowledge"},{"type":"unverified_example","detail":"Example computed by hand only, not checked with python3. Symmetry breaking and how types split are expectations"}]}
ja_source: b1e465bbe94d
---

# Deleting Files to Clear the Shelf

## Problem {#statement}

A shelf holds parts 1, 2, …, s, and there are f files. Each file uses one or more parts and is described by its set of parts (two files may have the same set). Every part is used by at least one file.

When j files are deleted, every part used by none of the remaining files is cleared from the shelf.

For each j = 0, 1, …, f, which j files should be deleted to clear as many parts as possible? What properties does the sequence of these maxima, listed in order of j, have, and how does it change with the way the files share parts?

## See an example {#demo}

<div id="shelf-cleanup-demo"></div>

## Try it {#viewer}

<div id="shelf-cleanup-viewer"></div>

## What's next? {#questions}

- For parts 1–4 and files {1,2}, {2,3}, {3,4}, find the maximum number of cleared parts for j = 1 and for j = 2.
- For the same example, find the sequence of maxima for j = 0, 1, 2, 3.
- When the files form a chain {1,2}, {2,3}, …, {s−1,s}, what is the sequence of maxima?
- How does the sequence change when all files contain one common part?
- How does the sequence change when each part is used by 2, then 3 files?

## Related {#source}

- Kai Li, [Retrospective: Avoiding the Disk Bottleneck in the Data Domain Deduplication File System](https://doi.org/10.4230/LIPIcs.FUN.2024.33), FUN 2024, LIPIcs 291, 33:1–33:4.
- The paper looks back on a file system that stores duplicated data only once, and mentions its cleanup mechanism, which can free the space of a piece of data only when no file uses it. This problem replaces deciding whether space can be freed with maximizing the number of parts freed when j files are deleted.
