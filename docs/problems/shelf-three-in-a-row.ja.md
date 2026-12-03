---
title: 下から積む棚の三目並べ
summary: 下の段から玉を積む w 列 h 段の棚で、攻めが3つ並べられるかを盤の大きさごとに調べる。
tags: [組合せゲーム, 三目並べ]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["組合せゲーム（Maker–Breaker型）","ハイパーグラフ上のゲーム"],"warnings":[{"type":"uncertain_judgment","detail":"U3：大きな盤やk≥4は全探索の計算量が急増し、試せるインスタンスが限られるため2とした"},{"type":"unverified_example","detail":"k=4・(4,4)の例は未確認。E2と対称性の手がかりは見込みに基づく"}]}
---

# 下から積む棚の三目並べ

## 問題 {#statement}

横に w 列、縦に h 段の枠が並んだ棚があります（w ≥ 3, h ≥ 1）。「攻め」と「守り」の2人が、攻めから交互に、自分の色の玉を1個ずつ枠に置きます。玉を置けるのは、どれかの列で一番下の空いている枠だけです。

攻めが自分の玉だけで、縦・横・斜め（右上がり・右下がり）のどれかの向きに連続する3枠を埋めたら、攻めの勝ちです。そうならないまま棚がすべて埋まったら、守りの勝ちです。

両者が最善を尽くすとき、どちらが勝つかを w と h について調べてください。

## 例で見る {#demo}

<div id="shelf-three-in-a-row-demo"></div>

## 体験してみる {#viewer}

<div id="shelf-three-in-a-row-viewer"></div>

## What's next? {#questions}

- w=3, h=2 のとき、どちらが勝つかを求める。
- h=1 のとき、w によって勝者は変わるかを調べる。
- h を1つずつ増やすと、勝者はどこで入れ替わるかを調べる。
- 勝敗は w と h のどちらで決まっているように見えるかを調べる。
- 3枠ではなく k 枠並べることにすると、勝敗はどう変わるか。

## 関連情報 {#source}

- G. Bagan, E. Duchêne, F. Galliot, V. Gledel, M. Mikalački, N. Oijid, A. Parreau, M. Stojaković, [Poset Positional Games](https://doi.org/10.4230/LIPIcs.FUN.2024.2), FUN 2024, LIPIcs 2:1–2:12.
- 論文は、置ける順番に制限のついた陣取りゲームを扱い、コネクト4に似た盤で k 個並べるゲームについて、w と h がともに奇数の場合の結果を述べています。この問題は並べる数を3に固定し、偶数を含む小さな w, h をすべて調べるようにしたものです。
