(function () {
  var root = document.getElementById("knight-two-captures-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var T = en ? {
    pieces: "Pieces", moves: "Moves", size: "Board",
    hintPick: "Click a knight with points left, then a knight it can jump to.",
    hintTarget: "Now click a highlighted knight to capture it (or the same knight to cancel).",
    hintStuck: "No capture is possible any more.",
    undo: "Undo", reset: "Reset", rows: "Rows", cols: "Columns",
    cell: function (r, c, p) { return "Row " + (r + 1) + ", column " + (c + 1) + (p < 0 ? ", empty" : ", knight with " + p + " points"); }
  } : {
    pieces: "駒", moves: "手数", size: "盤",
    hintPick: "持ち点が残っている駒を押し、次に跳べる先の駒を押します。",
    hintTarget: "色の付いた駒を押すと取ります（同じ駒を押すと取り消し）。",
    hintStuck: "もう取れる手はありません。",
    undo: "1手戻す", reset: "最初から", rows: "縦", cols: "横",
    cell: function (r, c, p) { return (r + 1) + "行" + (c + 1) + "列、" + (p < 0 ? "空き" : "持ち点" + p + "の駒"); }
  };

  // pure core
  var J = [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
  function targets(s, a, b, i) {
    var r = Math.floor(i / b), c = i % b, out = [];
    if (s[i] < 1) return out;
    J.forEach(function (d) {
      var R = r + d[0], C = c + d[1];
      if (R >= 0 && R < a && C >= 0 && C < b && s[R * b + C] >= 0) out.push(R * b + C);
    });
    return out;
  }
  function move(s, i, j) { var t = s.slice(); t[j] = s[i] - 1; t[i] = -1; return t; }
  function anyMove(s, a, b) { for (var i = 0; i < s.length; i++) if (targets(s, a, b, i).length) return true; return false; }

  var a = 3, b = 4, hist, sel = -1;
  function init() { hist = [new Array(a * b).fill(2)]; sel = -1; }
  init();

  root.classList.add("kt-root");
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage kt-stage"></div>' +
    '<div class="vw-hint"></div><div class="vw-controls"><div class="vw-row kt-r1"></div><div class="vw-row kt-r2"></div></div>';
  var stats = root.querySelector(".vw-stats"), stage = root.querySelector(".vw-stage"),
    hint = root.querySelector(".vw-hint");
  var r1 = root.querySelector(".kt-r1"), r2 = root.querySelector(".kt-r2");

  function mkSel(label, val, cb) {
    var l = document.createElement("label"); l.className = "kt-lab"; l.textContent = label + " ";
    var s = document.createElement("select"); s.className = "kt-sel"; s.setAttribute("aria-label", label);
    for (var k = 1; k <= 6; k++) { var o = document.createElement("option"); o.value = k; o.textContent = k; if (k === val) o.selected = true; s.appendChild(o); }
    s.addEventListener("change", function () { cb(+s.value); });
    l.appendChild(s); return l;
  }
  r1.appendChild(mkSel(T.rows, a, function (v) { a = v; if (a * b < 2) b = 2; init(); build(); }));
  r1.appendChild(mkSel(T.cols, b, function (v) { b = v; if (a * b < 2) a = 2; init(); build(); }));
  function btn(txt, f) { var e = document.createElement("button"); e.className = "vw-btn"; e.type = "button"; e.textContent = txt; e.setAttribute("aria-label", txt); e.addEventListener("click", f); r2.appendChild(e); return e; }
  var bu = btn(T.undo, function () { if (hist.length > 1) hist.pop(); sel = -1; render(); });
  btn(T.reset, function () { init(); render(); });

  var grid;
  function build() {
    r1.querySelectorAll("select")[0].value = a; r1.querySelectorAll("select")[1].value = b;
    stage.innerHTML = ""; grid = document.createElement("div"); grid.className = "kt-grid"; stage.appendChild(grid);
    for (var i = 0; i < a * b; i++) {
      var c = document.createElement("button"); c.type = "button"; c.className = "kt-cell";
      if (((Math.floor(i / b)) + i % b) % 2) c.classList.add("kt-dark");
      (function (k) { c.addEventListener("click", function () { click(k); }); })(i);
      grid.appendChild(c);
    }
    size(); render();
  }
  function size() {
    if (!grid) return;
    var w = stage.clientWidth || 300, h = stage.clientHeight || 300;
    var cs = Math.floor(Math.min((w - 8) / b, (h - 8) / a, 64));
    grid.style.gridTemplateColumns = "repeat(" + b + "," + cs + "px)";
    grid.style.gridAutoRows = cs + "px"; grid.style.fontSize = Math.floor(cs * 0.42) + "px";
  }
  function click(k) {
    var s = hist[hist.length - 1];
    if (sel < 0) { if (targets(s, a, b, k).length) sel = k; }
    else if (k === sel) sel = -1;
    else if (targets(s, a, b, sel).indexOf(k) >= 0) { hist.push(move(s, sel, k)); sel = -1; }
    else if (targets(s, a, b, k).length) sel = k;
    render();
  }
  function render() {
    var s = hist[hist.length - 1], tg = sel >= 0 ? targets(s, a, b, sel) : [];
    var cnt = s.filter(function (x) { return x >= 0; }).length;
    stats.textContent = T.size + " " + a + "×" + b + "　" + T.pieces + " " + cnt + "　" + T.moves + " " + (hist.length - 1);
    hint.textContent = sel >= 0 ? T.hintTarget : (anyMove(s, a, b) ? T.hintPick : T.hintStuck);
    bu.disabled = hist.length < 2;
    Array.prototype.forEach.call(grid.children, function (c, i) {
      var p = s[i];
      c.textContent = p < 0 ? "" : "♞";
      c.dataset.p = p < 0 ? "" : p;
      c.classList.toggle("kt-sel", i === sel);
      c.classList.toggle("kt-tg", tg.indexOf(i) >= 0);
      c.classList.toggle("kt-p0", p === 0); c.classList.toggle("kt-p1", p === 1);
      c.setAttribute("aria-label", T.cell(Math.floor(i / b), i % b, p));
    });
  }
  if (window.ResizeObserver) new ResizeObserver(size).observe(stage);
  build();
})();
