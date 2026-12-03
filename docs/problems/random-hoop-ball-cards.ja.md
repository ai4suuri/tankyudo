---
title: 輪と玉のカードを無作為に引いてそろいを作る
summary: 輪と玉を描いた透明カードを m 枚無作為に引くとき、一部を重ねて「そろい」を作れる確率を調べます。
tags: [確率, 組合せ]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":2},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["有向グラフ","置換の巡回"],"warnings":[{"type":"ambiguity","detail":"「異なるm枚」を種類の重複なしと解釈した"},{"type":"missing_or_contradiction","detail":"「調べよ」の到達目標（数表か式か）が不明確"},{"type":"uncertain_judgment","detail":"U3は既知の数え上げ結果が強く、2か3かで迷った"},{"type":"unverified_example","detail":"対称性の手がかりは見込みにとどまる"}]}
---

# 輪と玉のカードを無作為に引いてそろいを作る

## 問題 {#statement}

一列に並んだ位置 1, 2, …, n があります。透明なカードには、異なる2つの位置に輪○が1つと玉●が1つ描かれています。カードを（輪の位置, 玉の位置）で表すと、カードは全部で n(n−1) 種類あります。

カードは回したり裏返したりせず、そのまま重ねます。重ねた1枚以上のカードが「そろい」であるとは、どの位置でも、輪も玉も無いか、輪がちょうど1つと玉がちょうど1つあるか、のどちらかになることをいいます。

n(n−1) 種類のカードから、種類の異なる m 枚を、どの組も同じ確率で取り出します。取り出したカードの一部（m 枚全体でもよい）を重ねてそろいを作れる確率を p(n,m) とします。

n と m を変えて p(n,m) を調べ、p(n,m) が必ず1になる m の範囲や、m を増やしたときの確率の増え方を調べてください。

## 例で見る {#demo}

<div id="random-hoop-ball-cards-demo"></div>

## 体験してみる {#viewer}

<div id="random-hoop-ball-cards-viewer"></div>

## What's next? {#questions}

- n=3 のとき、m=2 と m=3 について p(n,m) を求める。
- n=4 のとき、m=1 から順に p(n,m) を求める。
- n を決めたとき、p(n,m) が必ず1になる最小の m を n の式で表す。
- m を1つ増やすと、p(n,m) はどれだけ増えるか。
- カードを位置の並びの前後を逆にする向きに回してもよいとすると、p(n,m) はどう変わるか。

## 関連情報 {#source}

- T. Horiyama, T. Ito, J. Kawahara, S. Minato, A. Suzuki, R. Uehara, Y. Yamaguchi, [Computational Complexity of Swish Is Solved](https://doi.org/10.4230/LIPIcs.FUN.2026.25), FUN 2026, LIPIcs 25:1–25:12.
- 論文は、カードゲーム Swish で、与えられたカードの集合から大きなそろいを見つける問題の計算の難しさを、回転や裏返しを許すかどうかで分類しています。この問題は、回転も裏返しもしない場合について、与えられた集合の代わりに無作為に取り出した m 枚を考え、そろいを作れる確率を問うものに変えています。
