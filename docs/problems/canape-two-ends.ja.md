---
title: 列の両端から取るカナッペ
summary: 何本かの列に並ぶカナッペを、2人が列の手前か奥の端から交互に取る。最善を尽くしたときの得点差を求める。
tags: [ゲーム, 動的計画法]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["組合せゲーム理論（ゲームの和）","区間DP"],"warnings":[{"type":"ambiguity","detail":"「差が変わる」に向きまで含めるか"},{"type":"missing_or_contradiction","detail":"両端可では手前・奥の区別が不要"},{"type":"uncertain_judgment","detail":"U3は既知性が不確かで2と3で迷った。E2は3の可能性"},{"type":"unverified_example","detail":"回文性・偶奇の手がかりは見込み"}]}
---

# 列の両端から取るカナッペ

## 問題 {#statement}

テーブルに1本以上の列があり、各列にカナッペが一列に並んでいます。各カナッペには、おいしさを表す0以上の整数が書いてあります。

AさんとBさんが、Aさんから交互に1個ずつ取ります。取ってよいのは、どれかの列の手前の端か奥の端にあるカナッペです。全部なくなったら終わりです。各自は、自分が取ったおいしさの合計をできるだけ大きくしようとします。

両者が最善を尽くすとき、（Aさんの合計）−（Bさんの合計）はいくつになるでしょうか。また、手前の端からしか取れない場合と比べて、この差が変わるのは列がどう並んでいるときでしょうか。

## 例で見る {#demo}

<div id="canape-two-ends-demo"></div>

## 体験してみる {#viewer}

<div id="canape-two-ends-viewer"></div>

## What's next? {#questions}

- 列が1本だけで手前から 1, 3 と並ぶとき、両端から取れる場合と手前からしか取れない場合の差をそれぞれ求める。
- 2本の列 [1,3] と [2,4] で、二つの場合の差をそれぞれ求める。
- 2本の列 [0,1] と [0,1] で、二つの場合の差をそれぞれ求める。
- [3,1,1,3] や [1,5,2] のように、二つの場合で差が変わらない並びにはどんな共通点があるか。
- 列が1本のとき、列の長さが偶数か奇数かで、両端から取れる場合の差の様子はどう変わるか。

## 関連情報 {#source}

- J.-C. Bermond, M. Cosnard, F. Havet, T. Kodate, S. Pérennes, [Directed Grabbing Games or How to Politely Grab the Maximum Number of Olives in a Reception](https://doi.org/10.4230/LIPIcs.FUN.2026.8), FUN 2026, LIPIcs 8:1–8:19.
- 論文は、何本かの列から手前の端だけを取れるゲームと、格子状に並べた場合を扱っています。この問題は、取れる場所を各列の手前の端から「手前か奥の端」に広げたものです。
