/* Demo: one sample play on a 3x3 board (cells numbered 0..8 row by row).
 * Checked with demo_check.js (independent of verify.py):
 *  - center(4) legal on empty board; after it, cell 1 is adjacent (illegal);
 *  - corner 0 legal after 4; then legal-move count = 0 and
 *    cell 8 splits whites, cell 2 isolates cell 1, cell 6 isolates cell 3.
 * This is only one play, not best play. */
(function () {
  var root = document.getElementById("shading-turn-game-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var L = en ? ["Turn", "Black", "Legal moves", "First", "Second", "—"] : ["手番", "黒", "塗れるマス", "先手", "後手", "—"];
  function f(b, mark, bad, who, legal, ja, enT) {
    return { b: b, mark: mark, bad: bad, caption: en ? enT : ja,
      stats: [[L[0], who === 0 ? L[3] : who === 1 ? L[4] : L[5]], [L[1], String(b.length)], [L[2], String(legal)]] };
  }
  var frames = [
    f([], -1, false, 0, 9, "3×3 の白い盤。二人が交互に白マスを一つ黒く塗ります。黒は上下左右で隣り合えず、白は全部つながったままでなければなりません。",
      "A white 3x3 board. Players take turns shading one white cell. Shaded cells may not touch side by side, and all white cells must stay connected."),
    f([4], 4, false, 1, 4, "先手が真ん中を塗りました。白い8マスは輪のようにつながっています。",
      "First shades the center. The eight white cells still form one connected ring."),
    f([4], 1, true, 1, 4, "後手が真ん中の上を塗ろうとしても、黒と上下で隣り合うので塗れません。",
      "Second may not shade the cell above the center: it would touch a shaded cell."),
    f([4, 0], 0, false, 0, 0, "後手は左上の角を塗りました。斜めに接するのは許されます。",
      "Second shades the top-left corner. Touching diagonally is allowed."),
    f([4, 0], 8, true, 0, 0, "先手が右下を塗ると、白が上側と左側の二つに分かれるので塗れません。",
      "First may not shade the bottom-right corner: the white cells would split into two groups."),
    f([4, 0], 2, true, 0, 0, "右上を塗ると、上の真ん中の白が一つだけ取り残されるので塗れません。",
      "Shading the top-right corner would cut off the top-middle white cell, so it is not allowed."),
    f([4, 0], 6, true, 0, 0, "左下も同じく、左の真ん中の白が取り残されるので塗れません。残りのマスは黒と隣り合います。",
      "The bottom-left corner likewise cuts off a white cell. Every other cell touches a shaded one."),
    f([4, 0], -1, false, 0, 0, "先手は塗れるマスがなく、この進み方では先手の負けです。これは数ある進み方の一つにすぎません。",
      "First has no legal move and loses this play. This is just one of many possible plays."),
    f([], -1, false, -1, 9, "別の初手や応手では結果が変わるかもしれません。両者が最善を尽くすと、どちらが勝つでしょうか。",
      "Other moves may change the result. With best play from both sides, who wins?")
  ];
  frames[7].ms = 4000; frames[8].ms = 4000;
  var stage = document.createElement("div");
  stage.className = "vw-stage stg-stage dm-stg-stage";
  stage.setAttribute("aria-hidden", "true");
  function draw(fr) {
    stage.innerHTML = "";
    var g = document.createElement("div"); g.className = "stg-grid";
    var s = Math.max(24, Math.floor(Math.min((stage.clientWidth || 300) - 8, (stage.clientHeight || 300) - 8, 240) / 3));
    g.style.gridTemplateColumns = "repeat(3," + s + "px)"; g.style.gridAutoRows = s + "px";
    for (var i = 0; i < 9; i++) {
      var c = document.createElement("div"); c.className = "stg-cell dm-stg-cell";
      if (fr.b.indexOf(i) >= 0) c.classList.add("stg-black");
      if (i === fr.mark) c.classList.add(fr.bad ? "dm-stg-bad" : "dm-stg-new");
      if (i === fr.mark && fr.bad) c.textContent = "×";
      g.appendChild(c);
    }
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
