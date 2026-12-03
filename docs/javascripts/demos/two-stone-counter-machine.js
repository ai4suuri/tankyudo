/* デモ：m=3, n=3 で、(A) から一巡して (A) に戻るまでを見せる（終了まで進めない）。
   確かめたこと：下の simulate（JS）で出した各コマの箱の数は、python3 の check.py の
   別実装の手順と一致する：(0,3,3,0)→A→(0,3,1,0)→B→(0,1,1,0)+入れる→(1,1,1,1)→B→(1,0,1,1)
   →(2,0,1,2)→B空→C→(2,0,1,0)→(2,1,1,0)→C空→A。手数は 12。 */
(function () {
  var root = document.getElementById("two-stone-counter-machine-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  function sim(m, n, maxSteps) {
    var r = [0, m, n, 0], pc = "A", out = [{ r: r.slice(), pc: pc, s: 0 }];
    function test(i) { if (r[i] === 0) return false; r[i] -= Math.min(2, r[i]); return true; }
    for (var s = 1; s <= maxSteps; s++) {
      if (pc === "A") { if (!test(2)) break; pc = "B"; }
      else if (pc === "B") pc = test(1) ? "B0" : "C";
      else if (pc === "B0") { r[0]++; pc = "B3"; }
      else if (pc === "B3") { r[3]++; pc = "B"; }
      else if (pc === "C") pc = test(3) ? "C1" : "A";
      else if (pc === "C1") { r[1]++; pc = "C"; }
      out.push({ r: r.slice(), pc: pc, s: s });
    }
    return out;
  }
  var tr = sim(3, 3, 12); // 0..12
  var J = [
    "箱1に3個、箱2に3個。(A)から始めます。「調べる」は石を2個（1個しかなければ1個）取り出します。",
    "(A) 箱2を調べる：3個あるので2個取り出し、残り1個。「あり」なので(B)へ。",
    "(B) 箱1を調べる：3個から2個取り出して残り1個。続けて二つの「入れる」へ。",
    "箱0に1個入れます。",
    "箱3に1個入れて、(B)へ戻ります。",
    "(B) 箱1には1個しかないので、その1個だけを取り出します。",
    "箱0に1個入れます。",
    "箱3に1個入れて、(B)へ戻ります。",
    "(B) 箱1は空なので、石は動かず(C)へ進みます。",
    "(C) 箱3の2個を取り出します。「あり」なので箱1に入れる命令へ。",
    "箱1に1個入れて(C)へ戻ります。",
    "(C) 箱3は空なので(A)へ。ここまで12手です。",
    "箱2にはまだ1個あるので機械は続きます。終了したとき箱0は何個でしょうか。"
  ];
  var E = [
    "Box 1 has 3 stones, box 2 has 3. Start at (A). A check removes 2 stones (or just 1 if only 1 is left).",
    "(A) Check box 2: it has 3, so remove 2, leaving 1. Not empty, so go to (B).",
    "(B) Check box 1: remove 2 of 3, leaving 1. Then the two put steps.",
    "Put 1 stone in box 0.",
    "Put 1 stone in box 3 and go back to (B).",
    "(B) Box 1 has only 1 stone, so just that one is removed.",
    "Put 1 stone in box 0.",
    "Put 1 stone in box 3 and go back to (B).",
    "(B) Box 1 is empty: no stone moves; go to (C).",
    "(C) Check box 3: remove its 2 stones. Not empty, so go to the put step.",
    "Put 1 stone in box 1 and go back to (C).",
    "(C) Box 3 is empty, so go to (A). That took 12 moves.",
    "Box 2 still has 1 stone, so the machine goes on. How many stones will box 0 hold when it halts?"
  ];
  // 各コマで光らせる箱（その手で実行した命令の箱）
  var act = [-1, 2, 1, 0, 3, 1, 0, 3, 1, 3, 1, 3, 2];
  var frames = tr.map(function (t, i) {
    return { r: t.r, act: act[i], caption: en ? E[i] : J[i],
      stats: [[en ? "Moves" : "手数", String(t.s)]], ms: i === 12 ? 4500 : undefined };
  });
  var stage = document.createElement("div");
  stage.className = "bx-stage dm-bx-stage";
  stage.setAttribute("aria-hidden", "true");
  function draw(f) {
    var w = stage.clientWidth || 400, size = Math.max(5, Math.min(12, Math.floor((w / 4 - 30) / 7)));
    var h = "";
    for (var i = 0; i < 4; i++) {
      var d = "";
      for (var j = 0; j < f.r[i]; j++) d += '<span class="bx-stone" style="width:' + size + "px;height:" + size + 'px"></span>';
      h += '<div class="bx-box' + (i === f.act ? " bx-act" : "") + '"><div class="bx-name">' + (en ? "Box " : "箱") + i +
        '</div><div class="bx-pile">' + d + '</div><div class="bx-count">' + f.r[i] + "</div></div>";
    }
    stage.innerHTML = h;
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
