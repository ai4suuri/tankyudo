---
title: 黒い額縁の大きさの分布
summary: 白黒に塗った n×n の方眼で、外周が全部黒い長方形の最大面積は、塗り方全体でどう分布するか。
tags: [組合せ論, 数え上げ]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E": {"E1": 3, "E2": 2, "E3": 3, "E4": 3, "E5": 3, "E6": 3}, "U": {"U1": 3, "U2": 3, "U3": 2}, "reframe_mentions": ["二部グラフ", "0/1行列の部分行列"], "warnings": [{"type": "ambiguity", "detail": "面積を区画全体のマス数と解釈。外周マス数と読む解釈もある"}, {"type": "uncertain_judgment", "detail": "E2とU3は大きなnの計算困難性から低い方を選択"}, {"type": "unverified_example", "detail": "正方形限定・全面黒の例は未確認、非単調性は見込み"}]}
---

# 黒い額縁の大きさの分布

## 問題 {#statement}

縦 n マス・横 n マスの方眼の各マスを白か黒で塗ります。塗り方は全部で 2^(n×n) 通りあります。

方眼から、連続する2行以上と連続する2列以上が交わってできる長方形の区画を一つ選びます。区画のいちばん上の行・いちばん下の行・いちばん左の列・いちばん右の列のマスがすべて黒のとき、この区画を「額縁」と呼びます。内側のマスの色は問いません。一つの塗り方について、額縁の面積（区画全体のマス数）の最大値を「最大額縁」とします。額縁が一つもなければ最大額縁は 0 です。

すべての塗り方について最大額縁を求めたとき、それぞれの値になる塗り方は何通りあるか（値の分布）を調べます。n を変えると、この分布はどう変わるでしょうか。

## 例で見る {#demo}

<div id="max-black-frame-distribution-demo"></div>

## 体験してみる {#viewer}

<div id="max-black-frame-distribution-viewer"></div>

## What's next? {#questions}

- n = 2 のとき、16 通りの塗り方それぞれの最大額縁を求め、値ごとの個数を数える。
- n = 3 のとき、最大額縁の値ごとの塗り方の数を求める。
- 最大額縁として現れうる値はどれか、n ごとに求める。
- n が大きくなると、最大額縁が 0 になる塗り方の割合はどう変わるか。
- 区画を正方形に限ると、分布はどう変わるか。
- 縦 m マス・横 n マスの方眼にすると、分布はどう変わるか。

## 関連情報 {#source}

- A. Abdelmonsef, X. Dong, D. Průša, M. Wehar, C. Xu, [Finding Maximum and Minimum Size Matrices: The Algorithmic Complexity of Coding Challenges](https://doi.org/10.4230/LIPIcs.FUN.2026.1), FUN 2026, LIPIcs 1:1–1:10.
- 論文は、与えられた一つの 0/1 の表の中から外周がすべて正の長方形のうち最大のものを速く見つける方法を扱います。この問題は、一つの表での最大値を求める代わりに、すべての塗り方にわたる最大値の分布を問うものに変えています。
