// デモ：2×3 の盤で、印（1行目・1列目・3列目）を付けた線だけをずらす一例。
// 各コマの盤は純粋な関数 shiftRow / shiftCol で作り、手計算と照らした：
//  123/456 → 1行目右 312/456 → 1列目下 412/356 → 3列目上 416/352 → 1行目左 164/352。
// この印の付け方は一つの例にすぎず、条件を満たすかどうかは述べない。
(function () {
  var root = document.getElementById("torus-marked-lines-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var m = 2, n = 3, rowsM = [true, false], colsM = [true, false, true];
  function shiftRow(b, i, d) { var c = b.slice(); for (var j = 0; j < n; j++) c[i * n + ((j + d + n) % n)] = b[i * n + j]; return c; }
  function shiftCol(b, j, d) { var c = b.slice(); for (var r = 0; r < m; r++) c[((r + d + m) % m) * n + j] = b[r * n + j]; return c; }
  var b0 = [1, 2, 3, 4, 5, 6];
  var b1 = shiftRow(b0, 0, 1), b2 = shiftCol(b1, 0, 1), b3 = shiftCol(b2, 2, -1), b4 = shiftRow(b3, 0, -1);
  var L = en ? ["Marks", "Moves", "Last move"] : ["印", "手数", "直前の手"];
  function F(board, moves, last, hl, ja, eng, ms) {
    var f = { board: board, hl: hl, caption: en ? eng : ja, stats: [[L[0], "3"], [L[1], String(moves)], [L[2], last]] };
    if (ms) f.ms = ms; return f;
  }
  var frames = [
    F(b0, 0, "—", null, "2×3 の盤に札1〜6がそろっています。印●を付けたのは1行目・1列目・3列目の3本で、ずらせるのはこの線だけです。",
      "Cards 1–6 are sorted on a 2×3 board. Row 1, column 1 and column 3 are marked (●); only these lines may slide.", 3500),
    F(b1, 1, en ? "row 1 →" : "1行目 →", ["r", 0], "1行目を右へ1マス。右端の3ははみ出して左端に入ります。",
      "Slide row 1 right by one. Card 3 falls off the right end and comes back on the left."),
    F(b2, 2, en ? "col 1 ↓" : "1列目 ↓", ["c", 0], "1列目を下へ1マス。下端の4が上端に回り、3が下に移ります。",
      "Slide column 1 down. Card 4 wraps from the bottom to the top; card 3 moves down."),
    F(b2, 2, en ? "row 2 ✕" : "2行目 ✕", ["x", 1], "2行目には印がないので、ずらせません。盤はそのままです。",
      "Row 2 has no mark, so it cannot slide. The board stays the same."),
    F(b3, 3, en ? "col 3 ↑" : "3列目 ↑", ["c", 2], "3列目を上へ1マス。2と6が入れ替わる形になります。",
      "Slide column 3 up. Cards 2 and 6 trade places."),
    F(b4, 4, en ? "row 1 ←" : "1行目 ←", ["r", 0], "1行目を左へ1マス。ここまでの4手は、印の線で行き着ける並べ方の一例です。",
      "Slide row 1 left. These four moves are just one example of an arrangement reached with the marked lines."),
    F(b4, 4, "—", null, "問い：全部の線を使えるときに行き着ける並べ方すべてへ、印の線だけで行き着けるようにするには、最少で何本に印が要るか。",
      "Question: at least how many lines must be marked so that every arrangement reachable with all lines can be reached with marked lines only?", 4500)
  ];
  var stage = document.createElement("div"); stage.className = "tm-stage dm-tm-stage"; stage.setAttribute("aria-hidden", "true");
  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function draw(f) {
    var w = stage.clientWidth || 400, h = stage.clientHeight || 260;
    var cell = Math.max(24, Math.min(54, Math.floor(Math.min(w / 7, h / 6))));
    stage.style.setProperty("--tm-cell", cell + "px");
    stage.innerHTML = "";
    var g = el("div", "tm-grid");
    g.style.gridTemplateColumns = "repeat(" + (n + 3) + ", var(--tm-cell))";
    g.style.gridTemplateRows = "repeat(" + (m + 3) + ", var(--tm-cell))";
    function put(node, r, c) { node.style.gridRow = r + 1; node.style.gridColumn = c + 1; g.appendChild(node); }
    function mk(txt, on, act, bad) {
      var s = el("div", "tm-sbtn dm-tm-sbtn" + (on ? " tm-mark tm-on" : "") + (act ? " dm-tm-act" : "") + (bad ? " dm-tm-bad" : ""));
      s.textContent = txt; return s;
    }
    var hl = f.hl || [];
    for (var j = 0; j < n; j++) put(mk(colsM[j] ? "●" : "○", colsM[j], hl[0] === "c" && hl[1] === j), 0, j + 2);
    for (var i = 0; i < m; i++) {
      put(mk(rowsM[i] ? "●" : "○", rowsM[i], hl[0] === "r" && hl[1] === i, hl[0] === "x" && hl[1] === i), i + 2, 0);
      for (var k = 0; k < n; k++) {
        var v = f.board[i * n + k], c = el("div", "tm-cell");
        if (rowsM[i] || colsM[k]) c.classList.add("tm-live");
        c.style.setProperty("--tm-h", String(((v - 1) % n) * 120));
        c.style.setProperty("--tm-l", (35 + 25 * Math.floor((v - 1) / n)) + "%");
        c.textContent = v; put(c, i + 2, k + 2);
      }
    }
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
