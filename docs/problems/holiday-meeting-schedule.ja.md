---
title: 休日をはさむ三人の会う約束
summary: 3人の3組が「F日に1回は会う」をk日ごとの休日つきで守り続けるのに要る最小のFを、kごとに求める。
tags: [スケジューリング, 組合せ論]
hide: [navigation, toc]
evaluator: ver0.11
evaluation: {"E":{"E1":3,"E2":2,"E3":3,"E4":3,"E5":3,"E6":3},"U":{"U1":2,"U2":3,"U3":3},"reframe_mentions":["ピンホイール・スケジューリング","辺彩色（マッチングの列）"],"warnings":[{"type":"ambiguity","detail":"初日以前の扱い・周期解に限るかが不明。無限列で解釈"},{"type":"missing_or_contradiction","detail":"最初の窓の起点が未定義"},{"type":"uncertain_judgment","detail":"E2は不規則現象の根拠が乏しく2とした"},{"type":"unverified_example","detail":"4頂点の道k=2は未確認。周期性・対称性の崩れは見込み"}]}
---

# 休日をはさむ三人の会う約束

## 問題 {#statement}

A, B, C の3人がいて、AB, BC, AC の3組がそれぞれ会う約束をしています。日は1日目、2日目、…と限りなく続き、1日に1人が会えるのは1組の相手だけです。

さらに整数 k（k ≥ 2）を決め、k 日目、2k 日目、… は全員の休日として、その日は誰も会えません。約束は「どの連続した F 日間にも、その組が会う日が1日以上ある」ことです。休日も日数に数え、1日目からの窓もすべて対象にします。

約束を3組とも限りなく守り続けられる予定が存在する最小の F を、k ごとに求めてください。

## 例で見る {#demo}

<div id="holiday-meeting-schedule-demo"></div>

## 体験してみる {#viewer}

<div id="holiday-meeting-schedule-viewer"></div>

## What's next? {#questions}

- k = 2（1日おきに休日）のとき、三角形の3組で最小の F を求める。
- k を 2, 3, 4, … と大きくしたとき、最小の F はどう変わるか。
- k を大きくしていったとき、最小の F は休日がないときの値に戻るか。
- 3人を一列 A–B–C に並べ、AB と BC の2組だけにしたとき、最小の F は k についてどう変わるか。
- 4人が一列 A–B–C–D に並び AB, BC, CD の3組にしたとき、最小の F は k についてどう変わるか。

## 関連情報 {#source}

- Leszek Gąsieniec, Benjamin Smith, Sebastian Wild, [Polyamorous Scheduling](https://doi.org/10.4230/LIPIcs.FUN.2024.15), FUN 2024, LIPIcs 291, 15:1–15:18.
- 論文は、人を点、組を線とした図で、毎日重ならない組の集まりを会わせ、各組が決められた日数以内に必ず会う予定を探す問題を扱います。この問題は、そこに「k 日に1回、誰も会えない日」を混ぜたもので、論文が今後の方向として挙げる「固定された休日」つきの変種にあたります。
