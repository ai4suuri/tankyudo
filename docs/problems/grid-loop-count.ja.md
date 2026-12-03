---
title: マス目の点をめぐる一筆の輪の数
summary: 縦m行・横n列に並んだ点を全部1回ずつ通って戻る輪は何通りあるか。盤の大きさを変えて調べる。
tags: [グラフ理論, 数え上げ]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["転送行列","ドミノ敷き詰め"],"warnings":[{"type":"ambiguity","detail":"閉路を辺集合として数える解釈を採用。向き・始点を区別すると数が倍になる"},{"type":"uncertain_judgment","detail":"E2の3は増え方の不規則さという見込みに依存"},{"type":"unverified_example","detail":"対称性に関する手がかりは見込み"}]}
---

# マス目の点をめぐる一筆の輪の数

## 問題 {#statement}

縦m行・横n列のマス目の各マスの中心に点を打ちます（m, n は2以上の整数）。上下左右に隣り合う2点の間にだけ線を引けます。斜めには引けません。

引いた線だけをたどって、すべての点をちょうど1回ずつ通り、出発点に戻る1つの輪を「巡回路」と呼びます。巡回路は、使う線の組で区別します。つまり、回る向きや出発点を変えただけのものは同じ1通りです。一方、盤を回転・反転して重なるものでも、使う線の組が違えば別のものとして数えます。

m と n を変えたとき、巡回路が何通りあるかを表にし、その並びにどんな性質があるかを調べてください。

## 例で見る {#demo}

<div id="grid-loop-count-demo"></div>

## 体験してみる {#viewer}

<div id="grid-loop-count-viewer"></div>

## What's next? {#questions}

- 2行3列（点6個）の盤で、巡回路は何通りあるかを求める。
- 3行4列と4行4列の盤で、巡回路の数を求める。
- 行の数を固定して列の数を増やすと、巡回路の数はどう増えていくか。
- m と n がどんな組のとき、巡回路が1つもないか。
- 数える対象を「巡回路があるかどうか」に戻すと、表はどう見えるか。

## 関連情報 {#source}

- MIT Hardness Group, J. Brunner, L. Chung, E. D. Demaine, D. Hendrickson, A. Tockman, [ASP-Completeness of Hamiltonicity in Grid Graphs, with Applications to Loop Puzzles](https://doi.org/10.4230/LIPIcs.FUN.2024.23), FUN 2024, LIPIcs 23:1–23:20.
- 論文は、マス目上の点と線でできた図形で、すべての点を1回ずつ通る輪を見つける問題の難しさを、輪の数を保つ変換を使って調べ、線を描くパズルに応用しています。この問題は、論文で取り上げられている「長方形の盤全体で輪があるか」という問いを、「m×n の盤に輪が何通りあるか」を数える問いに置き換えたものです。
