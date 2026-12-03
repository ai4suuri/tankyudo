// Demo: 5×5 sheet, one (not optimal-claimed) guillotine procedure ending with two 2×3 pieces.
// Checked: each cut splits one piece edge to edge; piece areas sum to 25 in every frame.
(function () {
  var root = document.getElementById("guillotine-cut-2x3-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").indexOf("en") === 0;
  function P(r, c, h, w) { return { r: r, c: c, h: h, w: w }; }
  function good(p) { return (p.h === 2 && p.w === 3) || (p.h === 3 && p.w === 2); }
  var A = [P(0, 0, 5, 5)], B = [P(0, 0, 2, 5), P(2, 0, 3, 5)],
    C = [P(0, 0, 2, 3), P(0, 3, 2, 2), P(2, 0, 3, 5)],
    D = [P(0, 0, 2, 3), P(0, 3, 2, 2), P(2, 0, 3, 3), P(2, 3, 3, 2)];
  var raw = [
    [A, null, "5×5のマス目の紙です。一回の切断では、手元の紙片一枚を、一辺から向かいの辺までマス目の線でまっすぐ切ります。", "A 5×5 sheet. Each cut takes one piece and splits it along a grid line running from one edge straight to the opposite edge."],
    [A, { r: 2, c: 0, len: 5, h: 1 }, "上から2マスの線で、紙全体を横に切ることにします。", "We plan to cut the whole sheet horizontally, 2 cells from the top."],
    [B, null, "紙片が2×5と3×5の二枚になりました。", "Now there are two pieces: 2×5 and 3×5."],
    [B, { r: 2, c: 0, len: 3, h: 0, bad: 1 }, "3×5の紙片を途中まで切って止めることはできません。切るなら向かいの辺まで切ります。", "Stopping a cut halfway through the 3×5 piece is not allowed; a cut must reach the opposite edge."],
    [B, { r: 0, c: 3, len: 2, h: 0 }, "2×5の紙片だけを、左から3マスの線で縦に切ります。もう一枚には影響しません。", "Cut only the 2×5 piece vertically, 3 cells from the left. The other piece is untouched."],
    [C, null, "2×3の紙片が一枚できました（色付き）。残りの2×2は2×3を含めません。", "One 2×3 piece is done (colored). The leftover 2×2 is too small for one."],
    [C, { r: 2, c: 3, len: 3, h: 0 }, "次に3×5の紙片を、左から3マスの線で縦に切ります。", "Next, cut the 3×5 piece vertically, 3 cells from the left."],
    [D, null, "3×2の紙片ができ、2×3の形は二枚になりました。これは切り方の一つにすぎません。", "A 3×2 piece appears, so this way gives two. It is just one of many ways to cut."],
    [D, null, "5×5の紙では、切り方を工夫すると最大何枚か。制約なしで置く場合と比べるとどうか。", "How many can a 5×5 sheet give at most with such cuts? How does that compare with free placement?"]
  ];
  var frames = raw.map(function (f) {
    var g = f[0].filter(good).length;
    return { pieces: f[0], line: f[1], caption: en ? f[3] : f[2],
      stats: [[en ? "Pieces" : "紙片", f[0].length], [en ? "2×3 pieces" : "2×3の紙片", g]] };
  });
  var stage = document.createElement("div");
  stage.className = "gc dm-gc-stage"; stage.setAttribute("aria-hidden", "true");
  function draw(f) {
    var box = stage.clientWidth || 300, hh = stage.clientHeight || 260, s = Math.floor(Math.min(box, hh) / 5);
    var html = '<div class="gc-board" style="width:' + 5 * s + 'px;height:' + 5 * s + 'px">';
    f.pieces.forEach(function (p) {
      html += '<div class="gc-piece' + (good(p) ? " gc-good" : "") + '" style="left:' + p.c * s + 'px;top:' + p.r * s +
        'px;width:' + p.w * s + 'px;height:' + p.h * s + 'px"></div>';
    });
    var l = f.line;
    if (l) {
      var st = l.h ? "left:" + l.c * s + "px;top:" + (l.r * s - 2) + "px;width:" + l.len * s + "px;height:4px"
        : (l.bad ? "left:" + (s * 1) + "px;top:" + (l.r * s) + "px;width:4px;height:" + (l.len * s * 0.4) + "px"
          : "left:" + (l.c * s - 2) + "px;top:" + l.r * s + "px;width:4px;height:" + l.len * s + "px");
      html += '<div class="dm-gc-line' + (l.bad ? " dm-gc-bad" : "") + '" style="' + st + '"></div>';
    }
    stage.innerHTML = html + "</div>";
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
