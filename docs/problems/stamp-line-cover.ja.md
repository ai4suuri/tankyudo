---
title: 型紙のスタンプで数直線の区間を覆う
summary: 整数のマスの型紙を重ならないようにずらして押し、長さ L の区間を覆えるのはどんな L のときかを調べます。
tags: [組合せ論, 敷き詰め]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["多項式の積への分解","整数の平行移動による敷き詰め"],"warnings":[{"type":"ambiguity","detail":"区間外での重なりは補足に従い禁止と解釈。L=0は除外"},{"type":"missing_or_contradiction","detail":"L=0の扱いが未定義"},{"type":"uncertain_judgment","detail":"U3は既知理論(Coven–Meyerowitz等)の適用範囲の判断に幅がある"},{"type":"unverified_example","detail":"E2の境界の不規則さとT={0,3}のL≥5は見込み・未確認"}]}
---

# 型紙のスタンプで数直線の区間を覆う

## 問題 {#statement}

数直線上の整数の点を「マス」と呼びます。空でない有限個のマスの集まり T を型紙とし、T を左右にずらしたコピーを有限枚使います。どのマスでも、2枚のコピーが同じマスを使ってはいけません。

正の整数 L に対し、区間 {0, 1, …, L−1} のマスがすべてどれかのコピーに含まれるとき、「T は長さ L を覆える」といいます。コピーは区間の外にはみ出してかまいませんが、はみ出した部分でも重なりは許されません。

型紙 T を一つ決めたとき、T が覆える長さ L 全体はどのような集合になるでしょうか。その集合を決める T の条件を調べてください。

## 例で見る {#demo}

<div id="stamp-line-cover-demo"></div>

## 体験してみる {#viewer}

<div id="stamp-line-cover-viewer"></div>

## What's next? {#questions}

- T={0,1,3} は長さ 4 の区間 {0,1,2,3} を覆えるか。
- T={0,1,3} が覆える L をすべて求める。
- T={0,1,4} と T={0,2,5} が覆える L はどう違うか。
- 型紙がすべての L を覆えるのはどんなときか。
- 区間を「はみ出さずにちょうど敷き詰める」ことを求めると、覆える L の集合はどう変わるか。
- L と T を両方与えたとき、覆えるかどうかを判定する手順を考える。

## 関連情報 {#source}

- Keigo Oka, Naoki Inaba, Akira Iino, [Covering a Polyomino-Shaped Stain with Non-Overlapping Identical Stickers](https://doi.org/10.4230/LIPIcs.FUN.2026.37), FUN 2026, LIPIcs 37:1–37:21.
- 論文は、同じ形のシールを重ねずに貼って染みを覆う問題を扱い、一次元で「与えられた T が長さ L を覆えるか」の判定が NP 完全であることを示しています。この問題は、その判定を「T を決めたとき覆える L はどんな集合か」という問いに置き換えたものです。
