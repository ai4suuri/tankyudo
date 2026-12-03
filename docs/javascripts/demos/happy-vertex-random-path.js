/* Demo: n=5, one sample game (Blue's picks are just one possible random outcome).
   Sequence: R3, B1, R2, B5, R4 -> final B R R R B.
   Checked by hand and by happyList below (also against check.py's score rule):
   dot2 has blue neighbor 1 -> not happy; dot4 has blue neighbor 5 -> not happy;
   dot3 neighbors 2,4 red -> happy. Score of this single game = 1.
   This is one outcome, not the expected value asked in the problem. */
(function () {
  "use strict";
  var root = document.getElementById("happy-vertex-random-path-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  function happyList(s) {
    var out = [];
    for (var i = 0; i < s.length; i++) {
      if (s[i] !== "R") continue;
      if (i > 0 && s[i - 1] !== "R") continue;
      if (i < s.length - 1 && s[i + 1] !== "R") continue;
      out.push(i);
    }
    return out;
  }
  var J = [
    ["5個の点が一列に並びます。アカとアオが交互に、まだ塗られていない点を1つ塗ります。", ".....", -1, false],
    ["アカが点3を赤に塗りました。これは一つの手順の例です。", "..R..", 2, false],
    ["アオは残りの4点から等しい確率で1つ選びます。今回は点1が青になりました。", "B.R..", 0, false],
    ["アカが点2を赤に塗りました。すでに塗られた点1や点3は選べません。", "BRR..", 1, false],
    ["アオは残りの2点から1つを選び、今回は点5が青になりました。", "BRR.B", 4, false],
    ["最後に残った点4をアカが塗り、すべての点が塗られました。", "BRRRB", 3, false],
    ["点2は赤ですが、となりの点1が青なのでうれしい点になりません。点4も同じです。", "BRRRB", 1, false],
    ["点3は赤で、となりの点2と点4も赤なのでうれしい点です。この回の得点は1です。", "BRRRB", 2, true],
    ["アオの選び方は毎回変わります。得点の平均（期待値）を最大にするアカの塗り方は？", "BRRRB", -1, true]
  ];
  var E = [
    "Five dots in a row. Red and Blue take turns coloring one uncolored dot.",
    "Red colors dot 3. This is just one example sequence.",
    "Blue picks one of the 4 remaining dots with equal probability. This time dot 1 turns blue.",
    "Red colors dot 2. Already colored dots such as 1 and 3 cannot be chosen.",
    "Blue picks one of the 2 remaining dots; this time dot 5 turns blue.",
    "Red colors the last dot, 4. Every dot is now colored.",
    "Dot 2 is red, but its neighbor dot 1 is blue, so it is not happy. Same for dot 4.",
    "Dot 3 is red and both neighbors 2 and 4 are red, so it is happy. This game scores 1.",
    "Blue's picks change every game. How should Red color to maximize the average (expected) score?"
  ];
  var frames = J.map(function (f, k) {
    var s = f[1].split(""), hp = f[3] ? happyList(s) : [];
    var reds = s.filter(function (c) { return c === "R"; }).length;
    var blues = s.filter(function (c) { return c === "B"; }).length;
    return {
      caption: en ? E[k] : f[0], s: s, focus: f[2], hp: hp,
      stats: [[en ? "Red" : "赤", String(reds)], [en ? "Blue" : "青", String(blues)],
        [en ? "Happy" : "うれしい点", f[3] ? String(hp.length) : "—"]]
    };
  });
  var stage = document.createElement("div");
  stage.className = "hvp-stage dm-hvp-stage";
  stage.setAttribute("aria-hidden", "true");
  function draw(fr) {
    var n = 5, w = stage.clientWidth || 400, h = stage.clientHeight || 120;
    var gap = Math.min(56, (w - 20) / n), r = Math.max(10, Math.min(20, gap * 0.36));
    var y = h / 2 - 8, x0 = (w - gap * (n - 1)) / 2, NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", w); svg.setAttribute("height", h); svg.setAttribute("class", "hvp-svg");
    function el(tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    for (var i = 0; i < n - 1; i++) el("line", { x1: x0 + i * gap, x2: x0 + (i + 1) * gap, y1: y, y2: y, "class": "hvp-edge" });
    for (var j = 0; j < n; j++) {
      var x = x0 + j * gap;
      if (fr.hp.indexOf(j) >= 0) el("circle", { cx: x, cy: y, r: r + 5, "class": "hvp-ring" });
      if (fr.focus === j) el("circle", { cx: x, cy: y, r: r + 9, "class": "dm-hvp-focus" });
      var c = fr.s[j];
      el("circle", { cx: x, cy: y, r: r, "class": "hvp-dot dm-hvp-dot " + (c === "R" ? "hvp-red" : c === "B" ? "hvp-blue" : "hvp-free") });
      el("text", { x: x, y: y + r + 22, "class": "hvp-label" }).textContent = j + 1;
    }
    stage.innerHTML = ""; stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
