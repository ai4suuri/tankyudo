---
title: 1からnまでの正方形を詰める箱
summary: 一辺1〜nの正方形タイルを1枚ずつ全部入れられる正方形の箱は、最小でどの大きさか。
tags: [詰め込み, 数列]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["長方形詰め込み（ビンパッキング）","整数計画問題"],"warnings":[{"type":"ambiguity","detail":"「回転不要」は二通りに読めるが、格子条件があるため問いの中身は変わらない"},{"type":"uncertain_judgment","detail":"E2は不規則な変わり目が見込みのため3を避けた。E3は2と3で迷った"},{"type":"unverified_example","detail":"n≥9の振る舞いは未確認で、E2・U3は見込みに依拠している"}]}
---

# 1からnまでの正方形を詰める箱

## 問題 {#statement}

一辺が 1, 2, 3, …, n マスの正方形のタイルが1枚ずつ、合計 n 枚あります。これらを方眼の上で、マス目に沿って重ならないように、一辺が整数マスの正方形の箱の中に全部並べます。すき間が残ってもかまいません。

全部が入る箱の一辺の最小値を s(n) とします。n = 1, 2, 3, … と変えたとき、s(n) はどのように変わるでしょうか。

## 例で見る {#demo}

<div id="consecutive-squares-box-demo"></div>

## 体験してみる {#viewer}

<div id="consecutive-squares-box-viewer"></div>

## What's next? {#questions}

- n = 2 のとき、全部が入る箱の一辺はいくつまで小さくできるか。
- n = 3, 4, 5 のとき、s(n) を求める。
- s(n) と箱のすき間のマス数は、n が大きくなるとどう変わるか。
- 箱を正方形から長方形に変えると、面積が最小の箱はどう変わるか。
- 各大きさのタイルを2枚ずつにすると、s(n) はどう変わるか。

## 関連情報 {#source}

- J. Sgall, J. Balogh, J. Békési, G. Dósa, L. M. Hvattum, Zs. Tuza, [No Tiling of the 70×70 Square with Consecutive Squares](https://doi.org/10.4230/LIPIcs.FUN.2024.28), FUN 2024, LIPIcs 291, 28:1–28:16.
- 論文は、一辺1〜24の正方形24枚で70×70の正方形をすき間なく敷きつめられるかという「できる／できない」の問いを扱っています。この問題は、問いを「全部が入る正方形の箱の最小の大きさ」に置き換え、すき間を許しました。
