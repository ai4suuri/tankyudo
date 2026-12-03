/* Demo: n=2 board (24 triangles, 30 inner edges, 20 tilings; checked against verify.py).
   One mark is placed on an inner edge; three tilings are judged:
   A: a lozenge lies across the mark (fails (i)); B: mark is a border but colors differ (fails (ii));
   C: border and same color (satisfied). Tilings are picked by the pure functions below,
   which re-implement enumeration independently of viewer.js; test with node (demo exports core).
   The number of satisfying tilings is not shown. */
(function () {
  "use strict";
  var S3 = Math.sqrt(3) / 2;
  function core(n) {
    var ins = function (a, b) { return Math.abs(a) <= n && Math.abs(b) <= n && Math.abs(a + b) <= n; };
    var tris = [], E = {}, inner = [];
    for (var a = -n; a <= n; a++) for (var b = -n; b <= n; b++) {
      [[[a, b], [a + 1, b], [a, b + 1]], [[a + 1, b], [a, b + 1], [a + 1, b + 1]]].forEach(function (v) {
        if (v.every(function (p) { return ins(p[0], p[1]); })) tris.push(v);
      });
    }
    tris.forEach(function (v, i) {
      [[0, 1], [0, 2], [1, 2]].forEach(function (pq) {
        var p = v[pq[0]], q = v[pq[1]], k = [p, q].map(String).sort().join("/");
        (E[k] = E[k] || { p: p, q: q, t: [] }).t.push(i);
      });
    });
    for (var k in E) if (E[k].t.length === 2) inner.push(E[k]);
    var type = function (e) { return e.p[1] === e.q[1] ? 0 : e.p[0] === e.q[0] ? 1 : 2; };
    var all = [], own = tris.map(function () { return -1; });
    (function bt() {
      var i = own.indexOf(-1);
      if (i < 0) { all.push(own.slice()); return; }
      inner.forEach(function (e, ei) {
        var j = e.t[0] === i ? e.t[1] : e.t[1] === i ? e.t[0] : -1;
        if (j >= 0 && own[j] === -1) { own[i] = own[j] = ei; bt(); own[i] = own[j] = -1; }
      });
    })();
    function judge(o, ei) {
      var e = inner[ei], c1 = o[e.t[0]] !== ei;
      return [c1, c1 && type(inner[o[e.t[0]]]) === type(inner[o[e.t[1]]])];
    }
    return { tris: tris, inner: inner, type: type, all: all, judge: judge };
  }
  if (typeof module !== "undefined") module.exports = core;
  if (typeof document === "undefined") return;

  function init() {
    var root = document.getElementById("lozenge-same-color-marks-demo");
    if (!root || root.dataset.ready || !window.pzDemo) return; root.dataset.ready = "1";
    var en = (document.documentElement.lang || "").indexOf("en") === 0;
    var C = core(2);
    // choose an edge where all three kinds of tilings exist
    var ei, A, B, T;
    for (ei = 0; ei < C.inner.length; ei++) {
      A = B = T = null;
      C.all.forEach(function (o) { var j = C.judge(o, ei); if (!j[0]) A = A || o; else if (!j[1]) B = B || o; else T = T || o; });
      if (A && B && T) break;
    }
    var Y = en ? "yes" : "はい", N = en ? "no" : "いいえ", D = "—";
    var nm = en ? ["Marks", "(i) border", "(ii) same color"] : ["印", "(i) 境目", "(ii) 同じ色"];
    function st(m, a, b) { return [[nm[0], m], [nm[1], a], [nm[2], b]]; }
    var fr = en ? [
      { o: B, mark: false, caption: "Side n = 2: 24 small triangles. One tiling by lozenges; color tells the direction of the edge inside each lozenge.", stats: st(0, D, D) },
      { o: null, mark: true, caption: "Put a mark (thick green line) on one inner edge. A tiling must make it a border, with the same color on both sides.", stats: st(1, D, D) },
      { o: A, mark: true, caption: "Tiling A: a lozenge lies across the marked edge. Condition (i) fails, so A does not satisfy the mark.", stats: st(1, N, D) },
      { o: B, mark: true, caption: "Tiling B: the mark is a border, but the two lozenges touching it have different colors. (ii) fails.", stats: st(1, Y, N) },
      { o: T, mark: true, caption: "Tiling C: the mark is a border and both sides have the same color. C satisfies the mark.", stats: st(1, Y, Y) },
      { o: T, mark: true, caption: "C is just one such tiling. How many tilings satisfy this mark, and which sets of marks can be satisfied at all?", stats: st(1, D, D) }
    ] : [
      { o: B, mark: false, caption: "一辺 n=2 の盤（小さな三角形24個）の敷き詰めの一つ。色は菱形の中の辺の向きを表します。", stats: st(0, D, D) },
      { o: null, mark: true, caption: "内部の辺の一つに印（太い緑の線）を置きます。印は菱形の境目で、両側が同じ色でなければなりません。", stats: st(1, D, D) },
      { o: A, mark: true, caption: "敷き詰め A：印の辺を菱形がまたいでいます。(i) を満たさないので、A は印を満たしません。", stats: st(1, N, D) },
      { o: B, mark: true, caption: "敷き詰め B：印は境目ですが、両側の菱形の色が違います。(ii) を満たしません。", stats: st(1, Y, N) },
      { o: T, mark: true, caption: "敷き詰め C：印は境目で、両側の菱形が同じ色です。C は印を満たします。", stats: st(1, Y, Y) },
      { o: T, mark: true, caption: "C は満たす敷き詰めの一つにすぎません。この印を満たす敷き詰めは何通りか。どんな印なら満たせるか。", stats: st(1, D, D) }
    ];
    var stage = document.createElement("div"); stage.className = "dm-lzv-stage";
    stage.setAttribute("aria-hidden", "true");
    var NS = "http://www.w3.org/2000/svg", cols = ["#e8c33a", "#d0473c", "#3f6fd1"];
    function el(t, at) { var e = document.createElementNS(NS, t); for (var k in at) e.setAttribute(k, at[k]); return e; }
    function draw(f) {
      var w = stage.clientWidth || 400, h = stage.clientHeight || 300, n = 2;
      var sc = Math.min(w / (2 * S3 * n + 0.8), h / (2 * n + 0.8));
      var P = function (p) { return [w / 2 + p[1] * S3 * sc, h / 2 - (p[0] + p[1] / 2) * sc]; };
      var svg = el("svg", { width: w, height: h });
      C.tris.forEach(function (Tr, i) {
        var fill = f.o ? cols[C.type(C.inner[f.o[i]])] : "#ddd";
        svg.appendChild(el("polygon", { points: Tr.map(function (p) { return P(p).join(","); }).join(" "), fill: fill, stroke: f.o ? fill : "#999", "stroke-width": f.o ? 0.8 : 1 }));
      });
      if (f.o) C.inner.forEach(function (e, k) {
        if (f.o[e.t[0]] === k) return; var a = P(e.p), b = P(e.q);
        svg.appendChild(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#222", "stroke-width": 1.4 }));
      });
      svg.appendChild(el("polygon", { points: [[n, 0], [0, n], [-n, n], [-n, 0], [0, -n], [n, -n]].map(function (p) { return P(p).join(","); }).join(" "), fill: "none", stroke: "#222", "stroke-width": 2 }));
      if (f.mark) { var e = C.inner[ei], a = P(e.p), b = P(e.q);
        svg.appendChild(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#1b8f3a", "stroke-width": 6, "stroke-linecap": "round" })); }
      stage.innerHTML = ""; stage.appendChild(svg);
    }
    window.pzDemo(root, { stage: stage, frames: fr, draw: draw });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
