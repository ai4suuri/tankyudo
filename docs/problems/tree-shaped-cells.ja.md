---
title: 木の形に塗る
summary: マス目のマスを、つながっていて輪のない形に塗る。塗る数ごとに塗り方を数える。
tags: [数え上げ, グラフ]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["格子グラフの誘導部分木","ポリオミノの数え上げ"],"warnings":[{"type":"ambiguity","detail":"輪を誘導部分グラフの閉路と解釈"},{"type":"uncertain_judgment","detail":"E2"},{"type":"unverified_example","detail":"対称性の偏り等"}]}
---

# 木の形に塗る

## 問題 {#statement}

縦m行・横n列のマス目で、1個以上のマスを塗ります。辺で接する塗ったマスの組は、すべて線で結ぶものとします（角だけで接する組は結びません）。

塗ったマスの集まりが次の2つを満たすとき「木型」と呼びます。(1) どの塗ったマスからどの塗ったマスへも、線をたどって行ける。(2) 線をたどって、同じ線を2度通らずに出発点へ戻る道（輪）がない。回転や裏返しで重なる塗り方も、塗ったマスの位置が違えば別に数えます。

塗るマスの数k（k≥1）ごとに木型の塗り方の数を数えて表にし、表に現れる規則や、kが大きいほうの端での様子を調べてください。

## 例で見る {#demo}

<div id="tree-shaped-cells-demo"></div>

## 体験してみる {#viewer}

<div id="tree-shaped-cells-viewer"></div>

## What's next? {#questions}

- 2×2のマス目で、k=1,2,3,4 それぞれの木型の塗り方の数を求める。
- 3×3のマス目で、kごとの木型の塗り方の数を表にする。
- 表で個数が最も多くなるkは、マス目の大きさとともにどう動くか。
- 木型になりうる最大のkと、そのときの塗り方の数は、マス目の大きさでどう変わるか。
- 1×nや2×nのように細長いマス目にすると、表はどう変わるか。

## 関連情報 {#source}

- Daiki Miyahara, Pascal Lafourcade, Maxime Puys, [Card-Based ZKP Protocols for Connectivity-Based Puzzles: Extending to Tree Structures with Application to Nurimeizu](https://doi.org/10.4230/LIPIcs.FUN.2026.35), FUN 2026, LIPIcs 35:1–35:13.
- 論文は、塗ったマスが木型などの形になっていることを、塗り方を明かさずにトランプで相手に納得させる手順を扱います。この問題は「木型になっているかを確かめる」ことを「大きさkごとに木型の塗り方を数える」ことに置き換えました。
