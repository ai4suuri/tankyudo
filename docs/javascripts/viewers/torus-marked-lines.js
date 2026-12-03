// 印を付けた行・列だけをずらせる数字札の盤（ビューワー）
// 中核の計算 shiftRow / shiftCol / countReachable は純粋な関数。
// countReachable は check.py（Python の幅優先探索）と同じ値になることを
// 2×2（24）, 2×3（720）, 3×3（181440）の全線で確かめた。
(function () {
  var root = document.getElementById("torus-marked-lines-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var T = en ? {
    marks: "Marked", moves: "Moves", reach: "Reachable", size: "Board",
    hint: "Tap ○ to mark a row/column. Only marked lines slide (arrows). Count works up to 9 cards.",
    rows: "Rows", cols: "Cols", shuffle: "Shuffle", reset: "Sort", count: "Count",
    clear: "Clear marks", markR: "Toggle mark on row ", markC: "Toggle mark on column ",
    left: "Slide row left ", right: "Slide row right ", up: "Slide column up ", down: "Slide column down ",
    big: "too big"
  } : {
    marks: "印", moves: "手数", reach: "行き着ける数", size: "盤",
    hint: "○を押すと行・列に印が付きます。印のある線だけ矢印でずらせます。数えるのは札9枚まで。",
    rows: "行", cols: "列", shuffle: "混ぜる", reset: "そろえる", count: "数える",
    clear: "印を消す", markR: "行の印を切り替え ", markC: "列の印を切り替え ",
    left: "行を左へ ", right: "行を右へ ", up: "列を上へ ", down: "列を下へ ",
    big: "大きすぎ"
  };

  function sorted(m, n) { var a = []; for (var i = 0; i < m * n; i++) a.push(i + 1); return a; }
  function shiftRow(b, m, n, i, d) {
    var c = b.slice();
    for (var j = 0; j < n; j++) c[i * n + ((j + d + n) % n)] = b[i * n + j];
    return c;
  }
  function shiftCol(b, m, n, j, d) {
    var c = b.slice();
    for (var r = 0; r < m; r++) c[((r + d + m) % m) * n + j] = b[r * n + j];
    return c;
  }
  function countReachable(m, n, rowsM, colsM) {
    var s = sorted(m, n), seen = new Set([s.join(",")]), fr = [s];
    while (fr.length) {
      var nf = [];
      for (var k = 0; k < fr.length; k++) {
        var x = fr[k], ys = [];
        for (var i = 0; i < m; i++) if (rowsM[i]) { ys.push(shiftRow(x, m, n, i, 1)); ys.push(shiftRow(x, m, n, i, -1)); }
        for (var j = 0; j < n; j++) if (colsM[j]) { ys.push(shiftCol(x, m, n, j, 1)); ys.push(shiftCol(x, m, n, j, -1)); }
        for (var q = 0; q < ys.length; q++) { var key = ys[q].join(","); if (!seen.has(key)) { seen.add(key); nf.push(ys[q]); } }
      }
      fr = nf;
    }
    return seen.size;
  }
  function all(len) { var a = []; for (var i = 0; i < len; i++) a.push(true); return a; }
  function none(len) { var a = []; for (var i = 0; i < len; i++) a.push(false); return a; }

  var m = 2, n = 3, board, rowsM, colsM, moves, reachTxt;
  function resetAll() { board = sorted(m, n); rowsM = none(m); colsM = none(n); moves = 0; reachTxt = "—"; }
  resetAll();

  root.classList.add("tm-root");
  var stats = el("div", "vw-stats"); stats.setAttribute("aria-live", "polite");
  var stage = el("div", "vw-stage tm-stage");
  var hint = el("div", "vw-hint"); hint.textContent = T.hint;
  var controls = el("div", "vw-controls");
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(controls);

  var row1 = el("div", "vw-row"), row2 = el("div", "vw-row");
  controls.appendChild(row1); controls.appendChild(row2);
  function btn(parent, label, aria, fn) {
    var b = el("button", "vw-btn"); b.type = "button"; b.textContent = label;
    b.setAttribute("aria-label", aria || label); b.addEventListener("click", fn); parent.appendChild(b); return b;
  }
  btn(row1, T.rows + " −", T.rows + " −", function () { if (m > 2) { m--; resetAll(); render(); } });
  btn(row1, T.rows + " +", T.rows + " +", function () { if (m < 4) { m++; resetAll(); render(); } });
  btn(row1, T.cols + " −", T.cols + " −", function () { if (n > 2) { n--; resetAll(); render(); } });
  btn(row1, T.cols + " +", T.cols + " +", function () { if (n < 4) { n++; resetAll(); render(); } });
  btn(row2, T.shuffle, null, function () {
    var opts = [];
    for (var i = 0; i < m; i++) if (rowsM[i]) opts.push(["r", i]);
    for (var j = 0; j < n; j++) if (colsM[j]) opts.push(["c", j]);
    if (!opts.length) return;
    for (var k = 0; k < 40; k++) {
      var o = opts[Math.floor(Math.random() * opts.length)], d = Math.random() < 0.5 ? 1 : -1;
      board = o[0] === "r" ? shiftRow(board, m, n, o[1], d) : shiftCol(board, m, n, o[1], d);
    }
    moves = 0; render();
  });
  btn(row2, T.reset, null, function () { board = sorted(m, n); moves = 0; render(); });
  btn(row2, T.clear, null, function () { rowsM = none(m); colsM = none(n); reachTxt = "—"; render(); });
  btn(row2, T.count, null, function () {
    if (m * n > 9) { reachTxt = T.big; render(); return; }
    var a = countReachable(m, n, rowsM, colsM), full = countReachable(m, n, all(m), all(n));
    reachTxt = a + " / " + full; render();
  });

  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function markCount() { var c = 0; rowsM.forEach(function (v) { if (v) c++; }); colsM.forEach(function (v) { if (v) c++; }); return c; }

  function render() {
    stats.textContent = T.size + " " + m + "×" + n + " · " + T.marks + " " + markCount() + " · " + T.moves + " " + moves + " · " + T.reach + " " + reachTxt;
    var w = stage.clientWidth || 400, h = stage.clientHeight || 300;
    var cell = Math.max(24, Math.min(54, Math.floor(Math.min(w / 8, h / 8))));
    stage.style.setProperty("--tm-cell", cell + "px");
    stage.innerHTML = "";
    var g = el("div", "tm-grid");
    g.style.gridTemplateColumns = "repeat(" + (n + 3) + ", var(--tm-cell))";
    g.style.gridTemplateRows = "repeat(" + (m + 3) + ", var(--tm-cell))";
    function put(node, r, c) { node.style.gridRow = (r + 1); node.style.gridColumn = (c + 1); g.appendChild(node); }
    function sbtn(txt, aria, on, fn, cls) {
      var b = el("button", "tm-sbtn " + (cls || "")); b.type = "button"; b.textContent = txt;
      b.setAttribute("aria-label", aria); if (on === false) b.disabled = true;
      b.addEventListener("click", fn); return b;
    }
    for (var j = 0; j < n; j++) (function (j) {
      put(sbtn(colsM[j] ? "●" : "○", T.markC + (j + 1), true, function () { colsM[j] = !colsM[j]; reachTxt = "—"; render(); }, "tm-mark" + (colsM[j] ? " tm-on" : "")), 0, j + 2);
      put(sbtn("▲", T.up + (j + 1), colsM[j], function () { board = shiftCol(board, m, n, j, -1); moves++; render(); }), 1, j + 2);
      put(sbtn("▼", T.down + (j + 1), colsM[j], function () { board = shiftCol(board, m, n, j, 1); moves++; render(); }), m + 2, j + 2);
    })(j);
    for (var i = 0; i < m; i++) (function (i) {
      put(sbtn(rowsM[i] ? "●" : "○", T.markR + (i + 1), true, function () { rowsM[i] = !rowsM[i]; reachTxt = "—"; render(); }, "tm-mark" + (rowsM[i] ? " tm-on" : "")), i + 2, 0);
      put(sbtn("◀", T.left + (i + 1), rowsM[i], function () { board = shiftRow(board, m, n, i, -1); moves++; render(); }), i + 2, 1);
      put(sbtn("▶", T.right + (i + 1), rowsM[i], function () { board = shiftRow(board, m, n, i, 1); moves++; render(); }), i + 2, n + 2);
      for (var jj = 0; jj < n; jj++) {
        var v = board[i * n + jj], c = el("div", "tm-cell");
        if (rowsM[i] || colsM[jj]) c.classList.add("tm-live");
        c.style.setProperty("--tm-h", (((v - 1) % n) * 360 / n) + "");
        c.style.setProperty("--tm-l", (35 + 25 * Math.floor((v - 1) / n) / Math.max(1, m - 1)) + "%");
        c.textContent = v; put(c, i + 2, jj + 2);
      }
    })(i);
    stage.appendChild(g);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
