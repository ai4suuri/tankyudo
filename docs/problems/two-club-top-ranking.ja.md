---
title: 二つのクラブの合同順位決め
summary: クラブ内の順位が分かっている二つのクラブから、全体の上位 t 人を順位つきで決める最少の試合数を調べる。
tags: [アルゴリズム, トーナメント]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":2,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["情報量（決定木）","敵対者論法"],"warnings":[{"type":"ambiguity","detail":"「順位つき」を上位t個の内部順序まで確定と解釈。集合のみの解釈では問いが変わる"},{"type":"uncertain_judgment","detail":"E3は2と3で迷い下位を採用。U3は既知結果の範囲の記憶に依拠"},{"type":"unverified_example","detail":"(2,3,5)の値とE2の不規則現象は未確認・見込み"}]}
---

# 二つのクラブの合同順位決め

## 問題 {#statement}

クラブ X に a 人、クラブ Y に b 人がいます（1≤a≤b）。強さはみな異なり、試合では必ず強い方が勝ちます。それぞれのクラブの中の強さの順位はすでに全部分かっていますが、X の人と Y の人はまだ一度も対戦していません。

1 対 1 の試合を一つずつ行い、それまでの結果を見てから次の対戦を選べます。目標は、全体の 1 位から t 位まで（1≤t≤a+b）を、誰が何位かまで確実に決めることです。

どんな結果が出ても必ず目標に届くために必要な試合数の最小値を g(a,b,t) とします。g(a,b,t) を調べてください。

## 例で見る {#demo}

<div id="two-club-top-ranking-demo"></div>

## 体験してみる {#viewer}

<div id="two-club-top-ranking-viewer"></div>

## What's next? {#questions}

- a=b=2 のとき、全体の 1 位と 2 位を決めるのに最少で何試合要るかを求める。
- a=1 のとき、g(1,b,t) を b と t の式で表す。
- a=b のとき、t を 1 から 2a まで動かすと g(a,a,t) はどう変わるか。
- t=a+b（全員の順位を決める）とき、g(a,b,a+b) を a, b で表す。
- 初めに誰の順位も分かっていない n 人から上位 t 人を順位つきで決める場合と比べて、試合数はどう変わるか。

## 関連情報 {#source}

- Fabrizio Luccio, Linda Pagli, Nicola Santoro, [Variations on the Tournament Problem](https://doi.org/10.4230/LIPIcs.FUN.2024.20), FUN 2024, LIPIcs 291, 20:1–20:11.
- 論文は、互いに何も分かっていない n 人から比較を使って上位 t 人を見つける試合数と、並行して試合を行うときの日数を扱っています。この問題は、初めの状態を「二つのグループの中では順位が分かっている」に変え、1 対 1 の試合に限っています。
