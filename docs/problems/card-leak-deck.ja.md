---
title: カードの山で秘密をぼかす
summary: 8枚の山から3枚引いたハートの数を秘密に足して公表するとき、漏れ量を最小にするハートの枚数を探す。
tags: [確率, 暗号]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["差分プライバシー(ε,δ)","超幾何分布"],"warnings":[{"type":"uncertain_judgment","detail":"E2の不規則さは見込み。U1はdの定義の抽象度で2とした"},{"type":"unverified_example","detail":"N≤12全体での最小hの挙動は未計算"}]}
---

# カードの山で秘密をぼかす

## 問題 {#statement}

8 枚のカードの山があり、そのうち h 枚がハート、残りがクラブです（0 ≤ h ≤ 8）。山をよく混ぜ、裏向きのまま 3 枚を取り、その中のハートの枚数を Z とします。ある人の秘密の答え x（0 か 1）に Z を足した Y = x + Z だけを公表します。

x = 0 のときの Y の分布を P、x = 1 のときの分布を Q とし、e を自然対数の底として、漏れ量を
d = max( Σ_y max(0, P(y) − e·Q(y)) , Σ_y max(0, Q(y) − e·P(y)) )
と定めます。和は Y のとりうる値 y 全体でとります。

h を 0 から 8 まで変えたとき d はどう変わり、d を最小にする h はどれでしょうか（複数あればすべて挙げます）。さらに、山の枚数 N を 2〜12、取る枚数 k を 1〜N、ハートの枚数 h を 0〜N の範囲で変えたとき、d を最小にする h がどう動くかを調べてください。

## 例で見る {#demo}

<div id="card-leak-deck-demo"></div>

## 体験してみる {#viewer}

<div id="card-leak-deck-viewer"></div>

## What's next? {#questions}

- h = 0 と h = 8 のときの d を求める。
- h = 1 のときの P と Q を表にして d を求める。
- h を 0 から 8 まで動かすと d はどう変わるか。
- 山の枚数 N と取る枚数 k を変えると、d を最小にする h はどう動くか。
- c = e の代わりに c を別の値にすると、d を最小にする h はどう変わるか。

## 関連情報 {#source}

- Reo Eriguchi, Kazumasa Shinagawa, Takao Murakami, [Card-Based Cryptography Meets Differential Privacy](https://doi.org/10.4230/LIPIcs.FUN.2024.12), FUN 2024, LIPIcs 12:1–12:20.
- 論文は、ハートとクラブが同じ枚数の山から何枚か取り、そのハートの数を集計に足して個人の答えを隠すカードの手順を扱い、隠れ具合が保証される十分条件を示しています。この問題は、山を半々に限らず、8 枚中のハートの枚数 h を 0〜8 のすべてで動かしたものです。
