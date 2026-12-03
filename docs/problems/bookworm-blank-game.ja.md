---
title: 虫食い算の穴を交互に埋めるゲーム
summary: 二人が交互に■に数字を入れ、残る虫食い算の解がただ一通りになるかを争う。どちらが勝つか。
tags: [組合せゲーム, 虫食い算]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":3},"reframe_mentions":["制約充足問題","組合せゲーム理論"],"warnings":[{"type":"ambiguity","detail":"「左上から順に」は一行式なので左から右への読み順と解釈"},{"type":"missing_or_contradiction","detail":"「いろいろな配置」の範囲（桁数上限など）が未指定"},{"type":"uncertain_judgment","detail":"E2で型の変わり目の不規則さが未検証のため2とした"},{"type":"unverified_example","detail":"項の入れ替えで勝者が変わる見込みは未確認"}]}
---

# 虫食い算の穴を交互に埋めるゲーム

## 問題 {#statement}

■□ + □■ = 1□■ のような、一行で書いた足し算の等式を考えます。□は数字が消されたマス、■はその上からさらに消されたマスで、どのマスにも0〜9の数字が一つ入ります（同じ数字を何度使ってもかまいません）。先頭に0が入ってもよく、たとえば 085 は3マスの数85とみなします。書かれた数字は変えません。等式が「正しい」とは、左辺の値と右辺の値が等しいことです。

二人A、Bが、■のマスに左から順に交互に数字を入れます。先手はAです。■がすべて埋まったら、その数字は書かれた数字と同じに扱い、□に数字を入れて等式を正しくする方法を数えます。それがちょうど一通りならAの勝ち、一通りもないか二通り以上あればBの勝ちです。■は1マス以上ある配置だけを考えます。

両者が最善を尽くすとき、どちらが勝つかを、いろいろな配置について調べてください。

## 例で見る {#demo}

<div id="bookworm-blank-game-demo"></div>

## 体験してみる {#viewer}

<div id="bookworm-blank-game-viewer"></div>

## What's next? {#questions}

- 配置 ■□ + □■ = 1□■（■は3マスで、A・B・Aの順に入れる）で、どちらが勝つかを求める。
- 配置 □■ + ■□ = □□ と ■□ + 3□ = □■ で、どちらが勝つかを求める。
- ■の個数や位置を変えると、勝つ側はどう変わるか。
- 足す二つの数を入れ替えた配置で、勝つ側はどう変わるか。
- 二人で交互に入れるのをやめて一人ですべての■を埋めるとき、解がただ一通りになる入れ方があるかはどう変わるか。

## 関連情報 {#source}

- Brynmor Chapman, Lily Chung, Erik D. Demaine, Yota Irino, Della Hendrickson, Tonan Kamata, Ryuhei Uehara, [A Bookworm Climbs up the Polynomial Hierarchy: Meta-Restoration Complexity in Arithmetic Puzzles](https://doi.org/10.4230/LIPIcs.FUN.2026.12), FUN 2026, LIPIcs 12:1–12:15.
- 論文は、虫食い算の一部をさらに消し、一人がそこを埋めて残りの虫食い算の解をただ一通りにできるかを問う問題の計算の難しさを調べています。この問題では、さらに消したマスを一人ではなく二人が交互に埋め、一人は解を一通りにしようとし、もう一人はそれを妨げるように変えました。
