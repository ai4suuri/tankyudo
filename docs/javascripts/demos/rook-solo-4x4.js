/*
 * Demo: one 4×4 example with 4 rooks (squares numbered 0..15 row by row).
 * Start: rooks at 0, 2, 3, 10, all with 2 captures left.
 * Checked with node (demo_check.js) using this file's targets(), and against
 * check.py's targets(): targets(start,0)=[2]; after 0x2, targets(s,2)=[3,10] (order-free);
 * after 2x10 the rook on 3 has no target and the rook on 10 has 0 captures left.
 * Shows only one sequence that gets stuck; it does not tell whether this arrangement can succeed.
 */
(function () {
  var root = document.getElementById('rook-solo-4x4-demo');
  if (!root || !window.pzDemo) return;
  var N = 4;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

  function targets(s, i) {
    var out = [], r = Math.floor(i / N), c = i % N, d = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var k = 0; k < 4; k++) {
      var rr = r + d[k][0], cc = c + d[k][1];
      while (rr >= 0 && rr < N && cc >= 0 && cc < N) {
        var j = rr * N + cc;
        if (s[j] >= 0) { out.push(j); break; }
        rr += d[k][0]; cc += d[k][1];
      }
    }
    return out;
  }
  function capture(s, i, j) { var t = s.slice(); t[j] = s[i] - 1; t[i] = -1; return t; }
  function cnt(s) { return s.filter(function (x) { return x >= 0; }).length; }

  var s0 = []; for (var i = 0; i < 16; i++) s0.push(-1);
  s0[0] = 2; s0[2] = 2; s0[3] = 2; s0[10] = 2;
  var s1 = capture(s0, 0, 2), s2 = capture(s1, 2, 10);

  var L = en ? ['Pieces', 'Moves'] : ['駒', '手数'];
  function F(s, moves, sel, tgt, bad, ja, eg, ms) {
    var f = { s: s, sel: sel, tgt: tgt, bad: bad || [], caption: en ? eg : ja, stats: [[L[0], cnt(s)], [L[1], moves]] };
    if (ms) f.ms = ms;
    return f;
  }
  var frames = [
    F(s0, 0, -1, [], [], '4×4 盤に飛車が4個。右下の数は残り取り回数で、はじめはどれも 2 です。取りを続けて駒を1個にできれば成功です。',
      'Four rooks on a 4×4 board. The small number is the captures left, 2 at the start. Succeed by capturing down to one piece.'),
    F(s0, 0, 0, targets(s0, 0), [3], '左上の飛車が取れるのは、同じ行・列で間に駒がない駒だけ。右端の駒は間に駒があるので取れません。',
      'The top-left rook may capture only a piece in its row or column with nothing between. The far-right piece is blocked.'),
    F(s1, 1, 2, [], [], '左上の飛車が同じ行の駒を取りました。取られた駒は消え、取った飛車はそのマスへ移り、残り取り回数が 1 になります。',
      'The top-left rook captured along its row. The captured piece is gone; the capturer moves to its square with 1 capture left.'),
    F(s1, 1, 2, targets(s1, 2), [], 'この飛車からは、右の駒と下の駒の2つが取れます。',
      'From here this rook can capture two pieces: the one to its right and the one below.'),
    F(s2, 2, 10, [], [], '下の駒を取りました。この飛車の残り取り回数は 0 になり、もう取れません。',
      'It captured the piece below. Its captures left are now 0, so it can no longer capture.'),
    F(s2, 2, 3, [], [10], '右上の飛車は回数が残りますが、同じ行・列に駒がありません。駒が2個のまま動けず、この手順は失敗です。',
      'The top-right rook still has captures, but nothing shares its row or column. Two pieces remain and no move exists: this order fails.', 3500),
    F(s0, 0, -1, [], [], 'これは一つの手順にすぎません。配置を無作為に選ぶとき、成功できる確率は駒の数 k でどう変わるでしょうか。',
      'That was just one order. When the arrangement is random, how does the chance that success is possible change with k?', 3500)
  ];

  var stage = document.createElement('div');
  stage.className = 'rk-stage dm-rk-stage';
  stage.setAttribute('aria-hidden', 'true');
  var board = document.createElement('div');
  board.className = 'rk-board dm-rk-board';
  stage.appendChild(board);

  function size() {
    var side = Math.max(140, Math.min(stage.clientWidth - 8, (stage.clientHeight || 280) - 8, 300));
    board.style.width = board.style.height = side + 'px';
    board.style.fontSize = (side / 4 * 0.5) + 'px';
  }
  function draw(f) {
    size();
    board.innerHTML = '';
    for (var q = 0; q < 16; q++) {
      var c = document.createElement('div');
      c.className = 'rk-cell' + ((Math.floor(q / N) + q) % 2 ? ' rk-dark' : '') +
        (q === f.sel ? ' rk-sel' : '') + (f.tgt.indexOf(q) >= 0 ? ' rk-tgt' : '') + (f.bad.indexOf(q) >= 0 ? ' dm-rk-bad' : '');
      if (f.s[q] >= 0) {
        var p = document.createElement('span');
        p.className = 'rk-piece' + (f.s[q] === 0 ? ' rk-spent' : '');
        p.textContent = '♜';
        var b = document.createElement('span'); b.className = 'rk-bud'; b.textContent = String(f.s[q]);
        p.appendChild(b); c.appendChild(p);
      }
      board.appendChild(c);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
