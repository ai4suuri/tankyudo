(function () {
  "use strict";
  var ID = "max-black-frame-distribution";

  // ---- pure core ----
  function isFrame(g, t, b, l, r) {
    if (b <= t || r <= l) return false;
    for (var c = l; c <= r; c++) if (!g[t][c] || !g[b][c]) return false;
    for (var i = t; i <= b; i++) if (!g[i][l] || !g[i][r]) return false;
    return true;
  }
  function analyze(g) {
    var n = g.length, count = 0, best = 0, rect = null;
    for (var t = 0; t < n; t++) for (var b = t + 1; b < n; b++)
      for (var l = 0; l < n; l++) for (var r = l + 1; r < n; r++)
        if (isFrame(g, t, b, l, r)) {
          count++;
          var a = (b - t + 1) * (r - l + 1);
          if (a > best) { best = a; rect = [t, b, l, r]; }
        }
    return { count: count, best: best, rect: rect };
  }
  window.__mbfCore = { isFrame: isFrame, analyze: analyze };

  function init() {
    var root = document.getElementById(ID + "-viewer");
    if (!root) return;
    var ja = (document.documentElement.lang || "").toLowerCase().indexOf("ja") === 0;
    var T = ja ? {
      n: "n", black: "黒", frames: "額縁の数", best: "最大額縁",
      hint: "マスを押すと白黒が変わります。枠線は面積が最大の額縁の一つです。",
      minus: "n を減らす", plus: "n を増やす", clear: "全部白", all: "全部黒", rnd: "ランダム",
      cell: function (i, j, b) { return (i + 1) + "行" + (j + 1) + "列 " + (b ? "黒" : "白"); }
    } : {
      n: "n", black: "Black", frames: "Frames", best: "Largest frame",
      hint: "Click a cell to flip its color. The outline marks one frame of largest area.",
      minus: "Decrease n", plus: "Increase n", clear: "All white", all: "All black", rnd: "Random",
      cell: function (i, j, b) { return "row " + (i + 1) + " col " + (j + 1) + " " + (b ? "black" : "white"); }
    };
    var n = 4, g;
    function blank(v) { g = []; for (var i = 0; i < n; i++) { g.push([]); for (var j = 0; j < n; j++) g[i].push(v); } }
    blank(0);

    root.innerHTML = "";
    root.classList.add("mbf-root");
    var stats = el("div", "vw-stats"); stats.setAttribute("aria-live", "polite");
    var stage = el("div", "vw-stage mbf-stage");
    var board = el("div", "mbf-board"); stage.appendChild(board);
    var outline = el("div", "mbf-outline");
    var hint = el("div", "vw-hint"); hint.textContent = T.hint;
    var controls = el("div", "vw-controls");
    var r1 = el("div", "vw-row"), r2 = el("div", "vw-row");
    controls.appendChild(r1); controls.appendChild(r2);
    r1.appendChild(btn("−", T.minus, function () { if (n > 2) { n--; blank(0); build(); } }));
    var nLab = el("span", "mbf-n"); r1.appendChild(nLab);
    r1.appendChild(btn("+", T.plus, function () { if (n < 6) { n++; blank(0); build(); } }));
    r2.appendChild(btn(T.clear, T.clear, function () { blank(0); render(); }));
    r2.appendChild(btn(T.all, T.all, function () { blank(1); render(); }));
    r2.appendChild(btn(T.rnd, T.rnd, function () {
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) g[i][j] = Math.random() < 0.6 ? 1 : 0; render();
    }));
    [stats, stage, hint, controls].forEach(function (x) { root.appendChild(x); });

    function el(tag, cls) { var e = document.createElement(tag); e.className = cls; return e; }
    function btn(txt, label, fn) {
      var b = el("button", "vw-btn"); b.type = "button"; b.textContent = txt;
      b.setAttribute("aria-label", label); b.addEventListener("click", fn); return b;
    }
    var cells = [];
    function build() {
      board.innerHTML = ""; cells = [];
      board.style.gridTemplateColumns = "repeat(" + n + ",1fr)";
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) (function (i, j) {
        var c = el("button", "mbf-cell"); c.type = "button";
        c.addEventListener("click", function () { g[i][j] ^= 1; render(); });
        board.appendChild(c); cells.push(c);
      })(i, j);
      board.appendChild(outline);
      nLab.textContent = "n = " + n;
      size(); render();
    }
    function size() {
      var w = stage.clientWidth, h = stage.clientHeight;
      var s = Math.max(120, Math.min(w - 8, h - 8, 340));
      board.style.width = s + "px"; board.style.height = s + "px";
      placeOutline();
    }
    var res;
    function placeOutline() {
      if (!res || !res.rect) { outline.style.display = "none"; return; }
      var r = res.rect, p = 100 / n;
      outline.style.display = "block";
      outline.style.top = (r[0] * p) + "%"; outline.style.left = (r[2] * p) + "%";
      outline.style.height = ((r[1] - r[0] + 1) * p) + "%"; outline.style.width = ((r[3] - r[2] + 1) * p) + "%";
    }
    function render() {
      var k = 0, black = 0;
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++, k++) {
        cells[k].classList.toggle("mbf-on", !!g[i][j]);
        cells[k].setAttribute("aria-label", T.cell(i, j, g[i][j]));
        black += g[i][j];
      }
      res = analyze(g);
      stats.textContent = T.n + " = " + n + " ・ " + T.black + " " + black + " ・ " + T.frames + " " + res.count + " ・ " + T.best + " " + res.best;
      placeOutline();
    }
    if (window.ResizeObserver) new ResizeObserver(size).observe(stage);
    build();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
