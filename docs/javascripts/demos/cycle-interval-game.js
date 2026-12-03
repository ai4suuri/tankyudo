/* デモ：n=7 の輪で、アリス先手の一つの手順（点1,2,3,4,5 の順に選ぶ。番号は 1 始まり）。
   各コマの塗られた点の数は covered() で計算し、verify_demo.py（python の別実装）と照らして一致を確かめた：
   S={1}:1, {1,2}:2, {1,2,3}:3, {1,2,3,4}:4, {1..5}:7。
   この手順は最善の手順ではなく、例の一つにすぎない（選んだ総数 5 はゲームの長さではない）。 */
(function () {
  "use strict";
  function covered(n, S) {
    var d = function (a, b) { var x = ((a - b) % n + n) % n; return Math.min(x, n - x); };
    var c = new Array(n).fill(false);
    S.forEach(function (a) { c[a] = true; S.forEach(function (b) {
      for (var v = 0; v < n; v++) if (d(a, v) + d(v, b) === d(a, b)) c[v] = true; }); });
    return c;
  }
  if (typeof module !== "undefined") { module.exports = { covered: covered }; return; }
  var root = document.getElementById("cycle-interval-game-demo");
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || "").indexOf("ja") === 0;
  var n = 7;
  var L = ja ? { sel: "選んだ点", paint: "塗られた点", turn: "次の番", A: "アリス", B: "ボブ", end: "終了" }
             : { sel: "Chosen", paint: "Painted", turn: "Next", A: "Alice", B: "Bob", end: "over" };
  var steps = [
    { S: [], bad: -1, ja: "7個の点の輪です。アリスとボブが交互に、まだ塗られていない点を選びます。アリスが先に選びます。",
      en: "A ring of 7 points. Alice and Bob take turns choosing an unpainted point. Alice goes first." },
    { S: [0], bad: -1, ja: "アリスが点1を選びました。選んだ点は塗られます。",
      en: "Alice chooses point 1. A chosen point is painted." },
    { S: [0, 1], bad: -1, ja: "ボブが点2を選びました。点1と点2は隣どうしなので、間に塗られる点はありません。",
      en: "Bob chooses point 2. Points 1 and 2 are neighbours, so nothing between them gets painted." },
    { S: [0, 1, 2], bad: -1, ja: "アリスが点3を選びました。点1と点3の最短の道は点2を通ります（点2はもう塗られています）。",
      en: "Alice chooses point 3. The shortest route from 1 to 3 passes point 2, which is already painted." },
    { S: [0, 1, 2], bad: 1, ja: "ボブは点2を選べません。もう塗られている点は選べない規則です。",
      en: "Bob may not choose point 2: points that are already painted cannot be chosen." },
    { S: [0, 1, 2, 3], bad: -1, ja: "ボブは点4を選びました。点1から点4へは、3本の線で行く道が最短で、それは点2,3を通ります。",
      en: "Bob chooses point 4. From 1 to 4 the shortest route uses 3 lines and passes points 2 and 3." },
    { S: [0, 1, 2, 3, 4], bad: -1, ms: 4000, ja: "アリスが点5を選ぶと、点1から点5への最短の道（点7,6を通る）が塗られ、全部の点が塗られて終わります。",
      en: "Alice chooses point 5. The shortest route from 1 to 5 runs through 7 and 6, so every point is painted and the game ends." },
    { S: [0, 1, 2, 3, 4], bad: -1, ms: 4000, ja: "これは手順の一つにすぎません。両者が最善を尽くすと、選ぶ点の総数はいくつになるでしょうか。",
      en: "This is just one possible play. If both play their best, how many points get chosen in total?" }
  ];
  var frames = steps.map(function (s) {
    var c = covered(n, s.S), cnt = c.filter(Boolean).length, done = cnt === n;
    var nxt = s.S.length % 2 === 0 ? L.A : L.B;
    if (s.bad >= 0) nxt = L.B;
    return { S: s.S, bad: s.bad, c: c, ms: s.ms, caption: ja ? s.ja : s.en,
      stats: [[L.sel, String(s.S.length)], [L.paint, cnt + " / " + n], [L.turn, done ? L.end : nxt]] };
  });
  var stage = document.createElement("div");
  stage.className = "vw-stage cig-stage dm-cig-stage";
  stage.setAttribute("aria-hidden", "true");
  function draw(f) {
    var w = stage.clientWidth || 300, h = stage.clientHeight || 240, size = Math.min(w, h);
    var R = size * 0.38, cx = w / 2, cy = h / 2, r = Math.max(10, Math.min(18, size * 0.1));
    var ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", w); svg.setAttribute("height", h);
    var P = [], i;
    for (i = 0; i < n; i++) { var t = -Math.PI / 2 + 2 * Math.PI * i / n; P.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); }
    for (i = 0; i < n; i++) {
      var j = (i + 1) % n, ln = document.createElementNS(ns, "line");
      ln.setAttribute("x1", P[i][0]); ln.setAttribute("y1", P[i][1]); ln.setAttribute("x2", P[j][0]); ln.setAttribute("y2", P[j][1]);
      ln.setAttribute("class", "cig-edge"); svg.appendChild(ln);
    }
    for (i = 0; i < n; i++) {
      var k = f.S.indexOf(i), g = document.createElementNS(ns, "g");
      g.setAttribute("class", "cig-node" + (f.c[i] ? " cig-painted" : "") + (k >= 0 ? (k % 2 === 0 ? " cig-a" : " cig-b") : "") + (i === f.bad ? " dm-cig-bad" : ""));
      var ci = document.createElementNS(ns, "circle");
      ci.setAttribute("cx", P[i][0]); ci.setAttribute("cy", P[i][1]); ci.setAttribute("r", r); g.appendChild(ci);
      var tx = document.createElementNS(ns, "text");
      tx.setAttribute("x", P[i][0]); tx.setAttribute("y", P[i][1]); tx.textContent = i + 1;
      tx.setAttribute("class", k >= 0 ? "" : "dm-cig-label"); g.appendChild(tx);
      svg.appendChild(g);
    }
    stage.innerHTML = ""; stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
