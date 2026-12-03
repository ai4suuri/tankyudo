---
title: 二人で落とすドミノ積み
summary: 幅 w・高さ h の箱に二人が交互に1×2のブロックを落とすとき、必ず勝てるのは先手か後手か。
tags: [組合せゲーム, テトリス]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":3,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["組合せゲーム理論（Grundy数）","高さ差の状態とみなす見方"],"warnings":[{"type":"ambiguity","detail":"縦置きのはみ出し条件をa+2≤hと解釈した"},{"type":"uncertain_judgment","detail":"U3: 一般の(w,h)について既知の結果の有無を確認できていない"},{"type":"unverified_example","detail":"E2の不規則さは問題文の小さな表からの見込み"}]}
---

# 二人で落とすドミノ積み

## 問題 {#statement}

幅 w 列・高さ h 段の空の箱があります。二人が交互に、1×2 のブロックを1個ずつ上から落とします。ブロックは選んだ列のいちばん上に積まれます。

置き方は、1列に2マスを使う縦向きと、隣り合う2列に1マスずつ使う横向きの二通りです。横向きは、その2列の高さが等しいときだけ置けます。積んだ後に箱の上端を超える置き方はできません。そろった段は消えません。自分の番に置ける場所がない人が負けです。

w と h によって、先手と後手のどちらが必ず勝てるかを調べてください。

## 例で見る {#demo}

<div id="domino-drop-game-demo"></div>

## 体験してみる {#viewer}

<div id="domino-drop-game-viewer"></div>

## What's next? {#questions}

- w = 2, h = 2 のとき、先手と後手のどちらが勝つかを求める。
- w = 2 で h を 1 から順に増やすと、勝つ側はどう変わるか。
- w = 3 や w = 5 で h を増やすと、勝つ側の並びはどう変わるか。
- w を1ずつ増やすと、勝つ側の並びはどう変わるか。
- ブロックを 1×3 に変えると、勝つ側の並びはどう変わるか。

## 関連情報 {#source}

- MIT Hardness Group, J. Brunner, E. D. Demaine, D. Hendrickson, J. Li, [Tetris Is Hard with Just One Piece Type](https://doi.org/10.4230/LIPIcs.FUN.2026.32), FUN 2026, LIPIcs 32:1–32:22.
- 論文は、一人のプレイヤーが1種類のブロックだけで盤を消し切れるか・生き残れるかを、計算の難しさの面から調べています。この問題は、1×2 のブロックを一人で置く設定を、二人が交互に置いて置けない方が負けになる対戦に変え、段消しをなくしました。
