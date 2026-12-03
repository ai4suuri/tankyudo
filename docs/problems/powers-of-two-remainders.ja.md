---
title: 2 の累乗の余りはどの数に届くか
summary: 2^x を素数 p で割った余りが各 y に何回なるかを数え、p ごとの現れ方の型を調べます。
tags: [整数論, 剰余]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["群の位数","巡回群"],"warnings":[{"type":"ambiguity","detail":"「型」を値の分布と解釈。yごとの対応まで含める読みもある"},{"type":"uncertain_judgment","detail":"U3は既知理論で解決する部分が大きく2との境界"},{"type":"unverified_example","detail":"cが二値に分かれる一般性と合成数法への変形は見込み"}]}
---

# 2 の累乗の余りはどの数に届くか

## 問題 {#statement}

3 以上の素数 p を一つ決めます。x = 0, 1, …, p−2 のそれぞれについて、2^x を p で割った余りを求めます。

1 以上 p−1 以下の整数 y ごとに、余りが y になる x の個数を c(y) とします。たとえば p = 7 では、c(1)、c(2)、c(4) が 2 で、c(3)、c(5)、c(6) が 0 です。

p を変えると、c(y) の値の組み合わせ（どの値が何個の y に現れるか）にはどんな型があるでしょうか。また、すべての y で c(y) = 1 となるのはどんな素数 p でしょうか。

## 例で見る {#demo}

<div id="powers-of-two-remainders-demo"></div>

## 体験してみる {#viewer}

<div id="powers-of-two-remainders-viewer"></div>

## What's next? {#questions}

- p = 7 のとき、x = 0〜5 について 2^x を 7 で割った余りを求め、c(1)〜c(6) を書く。
- p = 5, 11, 13 で c(y) をすべて求める。
- p を 3 から順に大きくしたとき、c(y) の値の組み合わせにどんな型が現れるか。
- すべての y で c(y) = 1 となる素数 p はどんな条件で決まるか。
- 2 の代わりに 3 や 5 の累乗を使うと、型はどう変わるか。
- p を素数でない数に変えると、c(y) の現れ方はどう変わるか。

## 関連情報 {#source}

- Victor S. Miller, [Short Programs for Functions on Curves: A STOC Rejection](https://doi.org/10.4230/LIPIcs.FUN.2024.34), FUN 2024, LIPIcs 291, 34:1–34:4.
- 論文は、楕円曲線上の点の計算で使う Weil ペアリングを速く計算する手順が書かれた未発表の原稿の経緯と影響を振り返り、その動機として楕円曲線上の離散対数を有限体の掛け算の離散対数に結びつけることを挙げています。この問題はその関係づけ先のほうだけを取り出し、素数で割った余りの世界で、累乗の結果 y から元の指数 x がいくつあるかを数える問いに置き換えたものです。
