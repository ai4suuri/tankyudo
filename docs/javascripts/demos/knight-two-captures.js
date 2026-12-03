/* Demo: one sample sequence on the 3x3 board (not an optimal one).
   Checked by the pure functions below (assertions run at load) and against check.py:
   - (1,1)->(2,3), (2,3)->(3,1), (1,2)->(3,1) are all legal knight captures (1-based row,col).
   - after them: 6 pieces; the piece on (3,1) has points 1 but no knight on its jump squares;
     the centre (2,2) has no jump square on a 3x3 board. Minimum for 3x3 (=3, check.py) is not shown. */
(function () {
  var root = document.getElementById("knight-two-captures-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var A = 3, B = 3;
  var J = [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
  function jumps(i) { var r = Math.floor(i / B), c = i % B, o = [];
    J.forEach(function (d) { var R = r + d[0], C = c + d[1]; if (R >= 0 && R < A && C >= 0 && C < B) o.push(R * B + C); }); return o; }
  function targets(s, i) { return s[i] < 1 ? [] : jumps(i).filter(function (j) { return s[j] >= 0; }); }
  function move(s, i, j) { if (targets(s, i).indexOf(j) < 0) throw new Error("illegal"); var t = s.slice(); t[j] = s[i] - 1; t[i] = -1; return t; }
  function cnt(s) { return s.filter(function (x) { return x >= 0; }).length; }

  var s0 = [2,2,2,2,2,2,2,2,2];
  var s1 = move(s0, 0, 5), s2 = move(s1, 5, 6), s3 = move(s2, 1, 6);
  if (cnt(s3) !== 6 || s3[6] !== 1 || targets(s3, 6).length || jumps(4).length || targets(s2, 6).length) throw new Error("demo check");

  var C = en ? [
    "A 3×3 board with a knight on every square. Each knight starts with 2 points (the small number).",
    "Pick the knight in the top-left corner. The green squares are the knights it can jump to.",
    "It captures the knight at row 2, column 3, moves there and drops to 1 point. 8 pieces remain.",
    "The same knight captures again, at row 3, column 1. It now has 0 points.",
    "A knight with 0 points may not capture any more, even though the knight at row 1, column 2 is a jump away.",
    "Another knight (row 1, column 2) with 2 points captures the 0-point knight. The captured points vanish.",
    "The centre knight has no square to jump to on this board, so it can never capture or be captured.",
    "This is just one sequence, stopped here with 6 pieces. How few pieces can remain, and for which boards only one?"
  ] : [
    "3×3 の盤の全マスにナイトを置きます。小さな数字は持ち点で、最初はどれも 2 です。",
    "左上の駒を選びます。緑の枠が、この駒が跳んで取れる駒です。",
    "2行3列の駒を取ってそこへ移り、持ち点が 1 に減ります。駒は 8 個です。",
    "同じ駒が続けて 3行1列の駒を取ります。持ち点は 0 になりました。",
    "持ち点 0 の駒はもう取れません。1行2列に跳べる駒があっても動けません。",
    "持ち点 2 の 1行2列の駒が、持ち点 0 の駒を取ります。取られた駒の持ち点は消えます。",
    "中央の駒は、この盤では跳べるマスがありません。取ることも取られることもありません。",
    "これは一つの手順にすぎず、駒 6 個で止めました。何個まで減らせるか、1個にできる盤はどれか。"
  ];
  var L = en ? ["Pieces", "Moves"] : ["駒", "手数"];
  function F(k, s, m, sel, tg, ex) { return { caption: C[k], stats: [[L[0], cnt(s)], [L[1], m]], s: s, sel: sel, tg: tg || [], ex: ex == null ? -1 : ex }; }
  var frames = [
    F(0, s0, 0, -1), F(1, s0, 0, 0, targets(s0, 0)), F(2, s1, 1, 5), F(3, s2, 2, 6),
    F(4, s2, 2, 6, [], 1), F(5, s3, 3, 6), F(6, s3, 3, 4), F(7, s3, 3, -1)
  ];
  frames[7].ms = 5000;

  var stage = document.createElement("div");
  stage.className = "vw-stage kt-stage dm-kt-stage"; stage.setAttribute("aria-hidden", "true");
  var grid = document.createElement("div"); grid.className = "kt-grid"; stage.appendChild(grid);
  for (var i = 0; i < 9; i++) { var c = document.createElement("div"); c.className = "kt-cell" + ((Math.floor(i / 3) + i % 3) % 2 ? " kt-dark" : ""); grid.appendChild(c); }

  function draw(f) {
    var w = stage.clientWidth || 300, h = stage.clientHeight || 300;
    var cs = Math.floor(Math.min((w - 8) / 3, (h - 8) / 3, 64));
    grid.style.gridTemplateColumns = "repeat(3," + cs + "px)"; grid.style.gridAutoRows = cs + "px";
    grid.style.fontSize = Math.floor(cs * 0.42) + "px";
    Array.prototype.forEach.call(grid.children, function (c, i) {
      var p = f.s[i]; c.textContent = p < 0 ? "" : "♞"; c.dataset.p = p < 0 ? "" : p;
      c.classList.toggle("kt-sel", i === f.sel); c.classList.toggle("kt-tg", f.tg.indexOf(i) >= 0);
      c.classList.toggle("dm-kt-x", i === f.ex);
      c.classList.toggle("kt-p0", p === 0); c.classList.toggle("kt-p1", p === 1);
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
