---
title: 石を入れて取る箱
summary: 決まった範囲の個数ずつ石を入れたり取ったりする箱で、石の個数としてありうる値はどうなるかを調べます。
tags: [整数, 到達可能性]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":3,"U2":3,"U3":2},"reframe_mentions":["状態遷移グラフ","数値半群"],"warnings":[{"type":"ambiguity","detail":"「ありうる値」を有限回操作で到達できる値と解釈"},{"type":"missing_or_contradiction","detail":"答えとして求める集合の記述形式が未指定"},{"type":"uncertain_judgment","detail":"U3は原問が既知結果で解決する度合いが判断しにくく2、E2は不規則現象が見込みのみのため2"},{"type":"unverified_example","detail":"(2,3,4,4)の例は未確認。定数倍の手がかりは(2,2,3,3)と(4,4,6,6)の対比から見込んだもの"}]}
---

# 石を入れて取る箱

## 問題 {#statement}

最初は空の箱があり、いくらでも石を入れられます。正の整数 a ≤ b と c ≤ d を決めておき、次の2つの操作を好きな順に何回でも行います。

- 入れる：a 以上 b 以下の整数 i を選び、石を i 個入れる。
- 取る：c 以上 d 以下の整数 j を選び、石を j 個取り出す。箱の石が j 個以上あるときだけ行えます。

有限回の操作のあとに箱の石の個数としてなりうる値を「到達できる値」と呼びます。

到達できる値全体はどんな集合になるかを、a, b, c, d を使って表してください。また、0 以上のすべての整数に到達できるのは、a, b, c, d がどんな条件を満たすときでしょうか。

## 例で見る {#demo}

<div id="stone-box-in-out-demo"></div>

## 体験してみる {#viewer}

<div id="stone-box-in-out-viewer"></div>

## What's next? {#questions}

- a = b = 2、c = d = 3 のとき、石の個数を 1 個にできるか、できるなら手順を求める。
- (a,b,c,d) = (2,2,2,2) と (4,4,6,6) で、到達できる値はどう違うか。
- a = b、c = d のとき、到達できる値全体を求める。
- b > a や d > c のように選べる幅があると、すべての整数に到達できる条件はどう変わるか。
- 箱を2つにして、それぞれに入れる・取るの操作を置くと、到達できる個数の組はどうなるか。

## 関連情報 {#source}

- MIT Hardness Group, Hayashi Ani, Erik D. Demaine, Holden Hall, Ricardo Ruiz, Naveen Venkat, [You Can't Solve These Super Mario Bros. Levels: Undecidable Mario Games](https://doi.org/10.4230/LIPIcs.FUN.2024.22), FUN 2024, LIPIcs 22:1–22:20.
- 論文は、数を増やす・減らす・0か確かめる通り道（カウンター）を組み合わせた仕掛けで、出発点から目標に行けるかを判定する問題が決定不能になりうることを示し、それをマリオのゲームに当てはめています。この問題は、範囲で増やす・減らす通り道を1つの箱だけに限り、どの個数に行けるかの全体を問うものに変えています。
