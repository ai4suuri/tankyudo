(function () {
  "use strict";
  var S3 = Math.sqrt(3) / 2;
  // ---- pure core ----
  function build(n) {
    function ins(a, b) { return Math.abs(a) <= n && Math.abs(b) <= n && Math.abs(a + b) <= n; }
    var tris = [], edges = {}, key = function (p, q) { return p < q ? p + "|" + q : q + "|" + p; };
    for (var a = -n; a <= n; a++) for (var b = -n; b <= n; b++) for (var t = 0; t < 2; t++) {
      var v = t === 0 ? [[a, b], [a + 1, b], [a, b + 1]] : [[a + 1, b], [a, b + 1], [a + 1, b + 1]];
      if (v.every(function (p) { return ins(p[0], p[1]); })) tris.push(v);
    }
    tris.forEach(function (v, i) {
      for (var x = 0; x < 3; x++) for (var y = x + 1; y < 3; y++) {
        var k = key(v[x].join(","), v[y].join(","));
        (edges[k] = edges[k] || { k: k, p: v[x], q: v[y], t: [] }).t.push(i);
      }
    });
    var inner = Object.keys(edges).map(function (k) { return edges[k]; }).filter(function (e) { return e.t.length === 2; });
    var nb = tris.map(function () { return []; });
    inner.forEach(function (e, idx) { nb[e.t[0]].push([e.t[1], idx]); nb[e.t[1]].push([e.t[0], idx]); });
    return { n: n, tris: tris, inner: inner, nb: nb, ins: ins };
  }
  function etype(e) {
    var da = e.q[0] - e.p[0], db = e.q[1] - e.p[1];
    if (db === 0) return 0; if (da === 0) return 1; return 2;
  }
  // owner[i] = index of inner edge shared by the lozenge containing triangle i
  function tilings(B, limit) {
    var out = [], own = B.tris.map(function () { return -1; });
    (function bt() {
      if (limit && out.length >= limit) return;
      var i = own.indexOf(-1);
      if (i < 0) { out.push(own.slice()); return; }
      B.nb[i].forEach(function (x) {
        if (own[x[0]] === -1) { own[i] = own[x[0]] = x[1]; bt(); own[i] = own[x[0]] = -1; }
      });
    })();
    return out;
  }
  function satisfies(B, own, ei) {
    var e = B.inner[ei], i = e.t[0], j = e.t[1];
    return own[i] !== ei && etype(B.inner[own[i]]) === etype(B.inner[own[j]]);
  }
  function around(B, v) { // 6 triangles around v in cyclic order, or null
    var ids = [];
    B.tris.forEach(function (T, i) { if (T.some(function (p) { return p[0] === v[0] && p[1] === v[1]; })) ids.push(i); });
    if (ids.length !== 6) return null;
    var cen = function (i) { var T = B.tris[i]; var a = (T[0][0] + T[1][0] + T[2][0]) / 3 - v[0], b = (T[0][1] + T[1][1] + T[2][1]) / 3 - v[1]; return Math.atan2(b * S3, a + b / 2); };
    ids.sort(function (x, y) { return cen(x) - cen(y); });
    return ids;
  }
  function flip(B, own, v) {
    var r = around(B, v); if (!r) return null;
    var pair = function (x, y) { for (var k = 0; k < B.nb[x].length; k++) if (B.nb[x][k][0] === y) return B.nb[x][k][1]; return -1; };
    for (var s = 0; s < 2; s++) {
      var ok = true;
      for (var m = 0; m < 3; m++) { var x = r[(2 * m + s) % 6], y = r[(2 * m + s + 1) % 6]; if (own[x] !== pair(x, y) || own[y] !== own[x]) ok = false; }
      if (ok) {
        var o = own.slice();
        for (m = 0; m < 3; m++) { x = r[(2 * m + 1 - s + 6) % 6]; y = r[(2 * m + 2 - s) % 6]; o[x] = o[y] = pair(x, y); }
        return o;
      }
    }
    return null;
  }
  var core = { build: build, etype: etype, tilings: tilings, satisfies: satisfies, flip: flip };
  if (typeof module !== "undefined") module.exports = core;
  if (typeof document === "undefined") return;
  window.pzLozengeCore = core;

  function init() {
    var root = document.getElementById("lozenge-same-color-marks-viewer");
    if (!root || root.dataset.ready) return; root.dataset.ready = "1";
    var en = (document.documentElement.lang || "").indexOf("en") === 0;
    var L = en ? {
      marks: "Marks", ok: "Satisfied", all: "All satisfied", yes: "yes", no: "no",
      hint: "Mark mode: click an inner edge to toggle a mark. Turn mode: click a dot to turn the three lozenges around it.",
      mark: "Mark mode", turn: "Turn mode", clear: "Clear marks", reset: "Reset tiling", size: "Side n",
      edge: "inner edge", dot: "turn lozenges around this point"
    } : {
      marks: "印", ok: "満たす印", all: "すべて満たす", yes: "はい", no: "いいえ",
      hint: "印モード：内部の辺を押すと印を置く・外す。回すモード：点を押すとその周りの菱形3枚を回す。",
      mark: "印モード", turn: "回すモード", clear: "印を消す", reset: "敷き詰めを戻す", size: "一辺 n",
      edge: "内部の辺", dot: "この点の周りの菱形を回す"
    };
    var st = { n: 2, mode: "mark", marks: {}, B: null, own: null };
    root.className += " lzv";
    root.innerHTML = '<div class="vw-stats lzv-stats" aria-live="polite"></div><div class="vw-stage lzv-stage"></div>' +
      '<div class="vw-hint lzv-hint"></div><div class="vw-controls"><div class="vw-row lzv-r1"></div><div class="vw-row lzv-r2"></div></div>';
    var stats = root.querySelector(".lzv-stats"), stage = root.querySelector(".lzv-stage");
    root.querySelector(".lzv-hint").textContent = L.hint;
    function btn(row, label, fn, cls) { var b = document.createElement("button"); b.type = "button"; b.className = "vw-btn " + (cls || ""); b.innerHTML = label; b.addEventListener("click", fn); root.querySelector(row).appendChild(b); return b; }
    var mb = btn(".lzv-r1", '<span class="vw-swap"><span>' + L.mark + '</span><span>' + L.turn + '</span></span>', function () { st.mode = st.mode === "mark" ? "turn" : "mark"; draw(); });
    btn(".lzv-r1", L.clear, function () { st.marks = {}; draw(); });
    btn(".lzv-r1", L.reset, function () { st.own = tilings(st.B, 1)[0]; draw(); });
    var lab = document.createElement("span"); lab.className = "lzv-lab"; lab.textContent = L.size; root.querySelector(".lzv-r2").appendChild(lab);
    var nbtns = [1, 2, 3].map(function (k) { return btn(".lzv-r2", String(k), function () { setN(k); }, "lzv-n"); });
    function setN(k) { st.n = k; st.B = build(k); st.own = tilings(st.B, 1)[0]; st.marks = {}; draw(); }
    var NS = "http://www.w3.org/2000/svg";
    function el(t, at) { var e = document.createElementNS(NS, t); for (var k in at) e.setAttribute(k, at[k]); return e; }
    function key(e, f) { e.setAttribute("tabindex", "0"); e.addEventListener("click", f); e.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); f(); } }); }
    function draw() {
      var B = st.B, own = st.own;
      mb.setAttribute("aria-pressed", st.mode === "turn"); mb.classList.toggle("lzv-turn", st.mode === "turn");
      nbtns.forEach(function (b, i) { b.setAttribute("aria-pressed", i + 1 === st.n); });
      var w = stage.clientWidth || 400, h = stage.clientHeight || 300, n = B.n;
      var sc = Math.min(w / (2 * n * S3 * 2 + 0.6), h / (2 * n + 0.6)) * 1;
      sc = Math.min(w / (2 * S3 * n + 0.8), h / (2 * n + 0.8));
      var P = function (p) { return [w / 2 + p[1] * S3 * sc, h / 2 - (p[0] + p[1] / 2) * sc]; };
      var svg = el("svg", { width: w, height: h, viewBox: "0 0 " + w + " " + h });
      var cols = ["#e8c33a", "#d0473c", "#3f6fd1"];
      B.tris.forEach(function (T, i) {
        var pts = T.map(function (p) { return P(p).join(","); }).join(" ");
        svg.appendChild(el("polygon", { points: pts, fill: cols[etype(B.inner[own[i]])], stroke: cols[etype(B.inner[own[i]])], "stroke-width": 0.8 }));
      });
      var nm = 0, nok = 0;
      B.inner.forEach(function (e, ei) {
        var a = P(e.p), b = P(e.q), boundary = own[e.t[0]] !== ei;
        if (boundary) svg.appendChild(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], "class": "lzv-tile" }));
        if (st.marks[ei]) {
          nm++; var ok = satisfies(B, own, ei); if (ok) nok++;
          svg.appendChild(el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], "class": "lzv-mark " + (ok ? "lzv-good" : "lzv-bad") }));
        }
        if (st.mode === "mark") {
          var hit = el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], "class": "lzv-hit", "aria-label": L.edge + " " + (ei + 1) });
          key(hit, function () { if (st.marks[ei]) delete st.marks[ei]; else st.marks[ei] = 1; draw(); });
          svg.appendChild(hit);
        }
      });
      // outer boundary
      var corner = [[n, 0], [0, n], [-n, n], [-n, 0], [0, -n], [n, -n]].map(function (p) { return P(p).join(","); }).join(" ");
      svg.appendChild(el("polygon", { points: corner, "class": "lzv-outer" }));
      if (st.mode === "turn") {
        for (var a = -n + 1; a < n; a++) for (var b = -n + 1; b < n; b++) if (Math.abs(a + b) < n) {
          (function (v) {
            if (!flip(B, own, v)) return;
            var c = P(v), d = el("circle", { cx: c[0], cy: c[1], r: Math.max(6, sc * 0.16), "class": "lzv-dot", "aria-label": L.dot });
            key(d, function () { var o = flip(B, st.own, v); if (o) { st.own = o; draw(); } });
            svg.appendChild(d);
          })([a, b]);
        }
      }
      stage.innerHTML = ""; stage.appendChild(svg);
      stats.textContent = L.marks + " " + nm + " ・ " + L.ok + " " + nok + " ・ " + L.all + " " + (nm === nok ? L.yes : L.no);
    }
    setN(2);
    new ResizeObserver(function () { draw(); }).observe(stage);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  document.addEventListener("DOMContentContentLoaded", init);
})();
