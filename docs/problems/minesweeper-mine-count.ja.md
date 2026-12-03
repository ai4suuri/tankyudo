---
title: マインスイーパーの地雷の置き方を数える
summary: 数の書かれたマインスイーパーの盤で、数に合う地雷の置き方が何通りあるかを、盤の形を変えながら調べる。
tags: [組合せ論, パズル]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["0/1連立一次方程式","制約充足問題"],"warnings":[{"type":"ambiguity","detail":"開セルに隣接しない伏セルを数に含めるか。含める解釈を採用（個数が2のべき乗倍だけ変わる）"},{"type":"missing_or_contradiction","detail":"盤の形と数の並びを変える範囲が未定義"},{"type":"uncertain_judgment","detail":"E2は型の変わり目の不規則さが未確認のため2とした"},{"type":"unverified_example","detail":"対称性とその崩れ、隣接しない伏セルによる倍化は見込みであり、E2の判定に用いた"}]}
---

# マインスイーパーの地雷の置き方を数える

## 問題 {#statement}

縦 R 行・横 C 列のマス目の盤があり、各マスは「開いたマス」か「伏せたマス」です。開いたマスには地雷がなく、0〜8 の数が書かれています。この数は、そのマスの上下左右と斜めにある（最大 8 個の）マスに置かれた地雷の個数です。

伏せたマスのうちどれに地雷を置くかを選ぶことを「地雷の置き方」と呼びます。地雷の総数に指定はありません。どの開いたマスとも隣り合わない伏せたマスも、地雷を置くか置かないかを選ぶマスとして数えます。

開いたマスの数がすべて正しくなる地雷の置き方は何通りあるでしょうか。盤の形と数の並びを変えると、この個数はどう変わるでしょうか。

## 例で見る {#demo}

<div id="minesweeper-mine-count-demo"></div>

## 体験してみる {#viewer}

<div id="minesweeper-mine-count-viewer"></div>

## What's next? {#questions}

- 2 行 3 列の盤で、上の行が左から 1, 1, 1 と開いていて、下の行が伏せてあるとき、地雷の置き方は何通りか。
- 同じ盤で上の行を 2, 2, 2 に変えると、置き方の個数はどう変わるか。
- 2 行 4 列の盤で、上の行が 1, 2, 2, 1 のとき、置き方は何通りか。
- 上の行の数を変えずに、伏せた行を下に 1 行足すと、置き方の個数はどう変わるか。
- 盤の横幅を広げ、上の行の数の並びを変えると、置き方の個数はどう変わるか。

## 関連情報 {#source}

- MIT Hardness Group, Della Hendrickson, Andy Tockman, [Complexity of Planar Graph Orientation Consistency, Promise-Inference, and Uniqueness, with Applications to Minesweeper Variants](https://doi.org/10.4230/LIPIcs.FUN.2024.25), FUN 2024, LIPIcs 25:1–25:20.
- 論文は、マインスイーパーの盤に数に合う地雷の置き方が「あるかどうか」などの判定の問題の難しさを扱っています。この問題は、「あるかどうか」を「何通りあるか」に置き換えたものです。
