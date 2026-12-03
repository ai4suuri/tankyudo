(function () {
  var root = document.getElementById("shading-turn-game-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var T = en ? {
    turn: "Turn", first: "First", second: "Second", black: "Black", legal: "Legal moves",
    over: "No legal move: ", loses: " loses",
    hint: "Click a white cell to shade it. Shaded cells may not touch side by side; white cells must stay connected.",
    bad1: "Not allowed: touches a shaded cell side by side.",
    bad2: "Not allowed: white cells would be split.",
    rows: "Rows", cols: "Cols", undo: "Undo", reset: "Reset", cell: "Row %r, column %c"
  } : {
    turn: "手番", first: "先手", second: "後手", black: "黒", legal: "塗れるマス",
    over: "塗れるマスなし：", loses: "の負け",
    hint: "白マスを押すと黒く塗ります。黒は上下左右で隣り合えず、白は全部つながっていなければなりません。",
    bad1: "塗れません：上下左右に黒マスがあります。",
    bad2: "塗れません：白マスが分かれてしまいます。",
    rows: "行", cols: "列", undo: "一手戻す", reset: "最初から", cell: "%r 行 %c 列"
  };

  // ---- pure core ----
  function neighbors(m, n, i) {
    var r = Math.floor(i / n), c = i % n, out = [];
    if (r > 0) out.push(i - n);
    if (r < m - 1) out.push(i + n);
    if (c > 0) out.push(i - 1);
    if (c < n - 1) out.push(i + 1);
    return out;
  }
  function whiteConnected(m, n, b) {
    var N = m * n, start = -1, cnt = 0;
    for (var i = 0; i < N; i++) if (!b[i]) { cnt++; if (start < 0) start = i; }
    if (cnt === 0) return false;
    var seen = {}, st = [start], k = 1; seen[start] = 1;
    while (st.length) {
      var x = st.pop(), nb = neighbors(m, n, x);
      for (var j = 0; j < nb.length; j++) {
        var y = nb[j];
        if (!b[y] && !seen[y]) { seen[y] = 1; k++; st.push(y); }
      }
    }
    return k === cnt;
  }
  // 0 ok, 1 adjacent, 2 disconnect, 3 already black
  function moveStatus(m, n, b, i) {
    if (b[i]) return 3;
    var nb = neighbors(m, n, i);
    for (var j = 0; j < nb.length; j++) if (b[nb[j]]) return 1;
    var b2 = b.slice(); b2[i] = 1;
    return whiteConnected(m, n, b2) ? 0 : 2;
  }
  function legalCount(m, n, b) {
    var c = 0;
    for (var i = 0; i < m * n; i++) if (moveStatus(m, n, b, i) === 0) c++;
    return c;
  }

  // ---- state ----
  var M = 3, Nn = 3, board, hist, msg = "";
  function reset() { board = []; for (var i = 0; i < M * Nn; i++) board.push(0); hist = []; msg = ""; }
  reset();

  root.classList.add("stg-root");
  root.innerHTML = "";
  var stats = el("div", "vw-stats stg-stats"); stats.setAttribute("aria-live", "polite");
  var stage = el("div", "vw-stage stg-stage");
  var grid = el("div", "stg-grid"); stage.appendChild(grid);
  var hint = el("div", "vw-hint stg-hint");
  var controls = el("div", "vw-controls");
  var row1 = el("div", "vw-row"), row2 = el("div", "vw-row");
  controls.appendChild(row1); controls.appendChild(row2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(controls);

  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function sel(label, val, set) {
    var w = el("label", "stg-sel"); w.appendChild(document.createTextNode(label + " "));
    var s = el("select");
    for (var k = 1; k <= 6; k++) { var o = el("option"); o.value = k; o.textContent = k; if (k === val) o.selected = true; s.appendChild(o); }
    s.addEventListener("change", function () { set(+s.value); reset(); build(); });
    w.appendChild(s); return w;
  }
  row1.appendChild(sel(T.rows, M, function (v) { M = v; }));
  row1.appendChild(sel(T.cols, Nn, function (v) { Nn = v; }));
  var bu = el("button", "vw-btn"); bu.type = "button"; bu.textContent = T.undo; bu.setAttribute("aria-label", T.undo);
  bu.addEventListener("click", function () { if (hist.length) { board[hist.pop()] = 0; msg = ""; render(); } });
  var br = el("button", "vw-btn"); br.type = "button"; br.textContent = T.reset; br.setAttribute("aria-label", T.reset);
  br.addEventListener("click", function () { reset(); render(); });
  row2.appendChild(bu); row2.appendChild(br);

  var cells = [];
  function build() {
    grid.innerHTML = ""; cells = [];
    for (var i = 0; i < M * Nn; i++) {
      (function (i) {
        var b = el("button", "stg-cell"); b.type = "button";
        b.setAttribute("aria-label", T.cell.replace("%r", Math.floor(i / Nn) + 1).replace("%c", i % Nn + 1));
        b.addEventListener("click", function () { play(i); });
        grid.appendChild(b); cells.push(b);
      })(i);
    }
    layout(); render();
  }
  function play(i) {
    if (legalCount(M, Nn, board) === 0) return;
    var s = moveStatus(M, Nn, board, i);
    if (s === 0) { board[i] = 1; hist.push(i); msg = ""; }
    else if (s === 1) msg = T.bad1;
    else if (s === 2) msg = T.bad2;
    render();
  }
  function render() {
    var who = hist.length % 2 === 0 ? T.first : T.second;
    var lc = legalCount(M, Nn, board);
    var bl = hist.length;
    stats.textContent = lc === 0
      ? T.over + who + T.loses + " · " + T.black + " " + bl
      : T.turn + ": " + who + " · " + T.black + " " + bl + " · " + T.legal + " " + lc;
    hint.textContent = msg || T.hint;
    for (var i = 0; i < cells.length; i++) {
      cells[i].classList.toggle("stg-black", !!board[i]);
      cells[i].setAttribute("aria-pressed", board[i] ? "true" : "false");
    }
  }
  function layout() {
    var w = stage.clientWidth || 300, h = stage.clientHeight || 300;
    var s = Math.max(16, Math.floor(Math.min((w - 8) / Nn, (h - 8) / M, 64)));
    grid.style.gridTemplateColumns = "repeat(" + Nn + "," + s + "px)";
    grid.style.gridAutoRows = s + "px";
  }
  if (window.ResizeObserver) new ResizeObserver(layout).observe(stage);
  build();
})();
