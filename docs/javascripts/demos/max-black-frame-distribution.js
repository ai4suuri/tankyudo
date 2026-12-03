/*
 * Demo: one 3x3 board
 *   1 1 1
 *   1 1 1
 *   1 0 1   (1 = black)
 * Checked (node, check_demo.js, independent of verify.py's code but same definition):
 *   rows1-2 x cols1-2 (2x2) frame, area 4; rows1-2 x cols1-3 frame, area 6;
 *   3x3 not a frame (row3 col2 white); rows1-3 x cols1-2 not a frame (same cell);
 *   number of frames on this board = 3; total colorings 2^9 = 512.
 */
(function () {
  "use strict";
  var ID = "max-black-frame-distribution";
  function init() {
    var root = document.getElementById(ID + "-demo");
    if (!root || !window.pzDemo) return;
    var ja = (document.documentElement.lang || "").toLowerCase().indexOf("ja") === 0;
    var G = [[1, 1, 1], [1, 1, 1], [1, 0, 1]];
    function isFrame(t, b, l, r) {
      if (b <= t || r <= l) return false;
      for (var c = l; c <= r; c++) if (!G[t][c] || !G[b][c]) return false;
      for (var i = t; i <= b; i++) if (!G[i][l] || !G[i][r]) return false;
      return true;
    }
    var L = ja ? { blk: "区画", area: "面積", ok: "判定", y: "額縁", n: "額縁でない", na: "対象外", d: "—" }
               : { blk: "Block", area: "Area", ok: "Check", y: "frame", n: "not a frame", na: "not allowed", d: "—" };
    function F(rect, ja_, en, state) {
      var a = rect ? (rect[1] - rect[0] + 1) * (rect[3] - rect[2] + 1) : null;
      var lab = rect ? (rect[1] - rect[0] + 1) + "×" + (rect[3] - rect[2] + 1) : L.d;
      var st = state || (rect ? (isFrame(rect[0], rect[1], rect[2], rect[3]) ? L.y : L.n) : L.d);
      return { rect: rect, bad: state === L.na ? null : (rect && !isFrame(rect[0], rect[1], rect[2], rect[3]) ? [2, 1] : null),
        caption: ja ? ja_ : en, stats: [[L.blk, lab], [L.area, a == null ? L.d : String(a)], [L.ok, st]] };
    }
    var frames = [
      F(null, "3×3 の盤で、黒いマスが 8 個、白いマスが 1 個の塗り方を例にします。",
        "Take a 3×3 coloring with 8 black cells and 1 white cell."),
      F(null, "連続する2行以上・2列以上の長方形の区画を選び、その外周のマスがすべて黒なら「額縁」です。",
        "Pick a block of at least 2 consecutive rows and 2 consecutive columns. If all its border cells are black, it is a frame."),
      F([0, 1, 0, 1], "左上の 2×2 の区画。外周の 4 マスはすべて黒なので額縁で、面積は 4 です。",
        "The top-left 2×2 block. All 4 border cells are black, so it is a frame of area 4."),
      F([0, 1, 0, 2], "上の 2 行全体の 2×3 の区画。外周はすべて黒なので額縁で、面積は 6 です。",
        "The 2×3 block of the top two rows. Its border is all black: a frame of area 6."),
      F([0, 2, 0, 2], "盤全体の 3×3 の区画。いちばん下の行の白いマスが外周にあるので、額縁ではありません。",
        "The whole 3×3 block. The white cell lies on the bottom row of its border, so it is not a frame."),
      F([0, 2, 0, 1], "左 2 列の 3×2 の区画。白いマスが右下の角にあるので、これも額縁ではありません。",
        "The 3×2 block of the left two columns. The white cell is its bottom-right corner: not a frame."),
      F([0, 0, 0, 2], "1 行だけの区画は、行が 2 つ以上という条件を満たさないので数えません。",
        "A block with a single row does not have at least 2 rows, so it is not counted.", L.na),
      F(null, "この盤には額縁が 3 個あります。その面積の最大値がこの塗り方の「最大額縁」です。",
        "This board has 3 frames. The largest of their areas is the largest frame of this coloring."),
      F(null, "3×3 の塗り方は全部で 512 通り。最大額縁の値ごとに、塗り方は何通りあるでしょうか。",
        "There are 512 colorings of a 3×3 grid. For each value of the largest frame, how many colorings give it?")
    ];
    var stage = document.createElement("div");
    stage.className = "mbf-stage dm-mbf-stage"; stage.setAttribute("aria-hidden", "true");
    function draw(fr) {
      stage.innerHTML = "";
      var s = Math.max(100, Math.min(stage.clientWidth - 8, stage.clientHeight - 8, 300)) || 240;
      var board = document.createElement("div");
      board.className = "mbf-board";
      board.style.gridTemplateColumns = "repeat(3,1fr)";
      board.style.width = s + "px"; board.style.height = s + "px";
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        var c = document.createElement("div");
        c.className = "mbf-cell" + (G[i][j] ? " mbf-on" : "");
        if (fr.bad && fr.bad[0] === i && fr.bad[1] === j) c.classList.add("dm-mbf-bad");
        board.appendChild(c);
      }
      if (fr.rect) {
        var o = document.createElement("div"), r = fr.rect, p = 100 / 3;
        o.className = "mbf-outline" + (fr.stats[2][1] === L.y ? "" : " dm-mbf-no");
        o.style.top = r[0] * p + "%"; o.style.left = r[2] * p + "%";
        o.style.height = (r[1] - r[0] + 1) * p + "%"; o.style.width = (r[3] - r[2] + 1) * p + "%";
        board.appendChild(o);
      }
      stage.appendChild(board);
    }
    window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
