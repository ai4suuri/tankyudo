/* Demo: 1x3 board, t=3, sequence R,B,R,R,B, one possible placement order.
   States computed by pure step(); checked by demo-check (node) against hand trace and
   verify.py rules: [R1,_,_] -> [R1,_,B1] -> [_,R2,B1] -> [_,_,B1] -> [_,B2,_]. */
(function () {
  var root = document.getElementById('coin-stack-rows-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var SEQ = ['R', 'B', 'R', 'R', 'B'], T = 3, M = 3;
  function step(b, k, c) {
    b = b.slice(); var h = 1;
    [k - 1, k + 1].forEach(function (u) { if (u >= 0 && u < M && b[u] && b[u].c === c) { h += b[u].h; b[u] = null; } });
    b[k] = h >= T ? null : { c: c, h: h }; return b;
  }
  var b0 = [null, null, null], b1 = step(b0, 0, 'R'), b2 = step(b1, 2, 'B'), b3 = step(b2, 1, 'R'),
      b4 = step(b3, 0, 'R'), b5 = step(b4, 1, 'B');
  function L(j, e) { return ja ? j : e; }
  var frames = [
    { b: b0, n: 0, caption: L('1行3列の盤、t = 3。色の並びは 赤,青,赤,赤,青。同じ色のとなりは新しいコインに集まり、高さ3で消えます。', '1 × 3 board, t = 3. Sequence: red, blue, red, red, blue. Same-colored neighbors gather onto the new coin; height 3 vanishes.') },
    { b: b1, n: 1, mark: 0, caption: L('1枚目の赤を左のマスに置きます。となりに同じ色はないので高さ1のままです。', 'Place the 1st coin (red) on the left cell. No same-colored neighbor, so it stays at height 1.') },
    { b: b2, n: 2, mark: 2, caption: L('2枚目の青を右のマスに置きます。', 'Place the 2nd coin (blue) on the right cell.') },
    { b: b3, n: 3, mark: 1, caption: L('3枚目の赤を真ん中に置くと、左の赤が乗って高さ2。右の青は色が違うので動きません。', 'Put the 3rd coin (red) in the middle: the left red joins it (height 2). The blue on the right does not move.') },
    { b: b3, n: 3, bad: 1, caption: L('4枚目の赤は、山のある真ん中には置けません。空いているマスにしか置けない規則です。', 'The 4th coin (red) cannot go on the occupied middle cell; coins go only on empty cells.') },
    { b: b4, n: 4, mark: 0, caption: L('左に置くと、となりの赤2枚が乗って高さ3になり、t 以上なので山ごと消えます。', 'Placed on the left, the neighboring red stack of 2 joins it: height 3 ≥ t, so the stack vanishes.') },
    { b: b5, n: 5, mark: 1, caption: L('5枚目の青を真ん中に置くと、右の青が乗って高さ2。これで全部置けました。', 'The 5th coin (blue) in the middle picks up the right blue: height 2. All coins are placed.') },
    { b: b5, n: 5, ms: 5000, caption: L('これは置き方の一つにすぎません。どの並びなら最後まで置けるかを、1行と2行の盤で数えて比べます。', 'This is just one way of placing. The question: which sequences can be placed to the end? Count and compare 1-row and 2-row boards.') }
  ];
  frames.forEach(function (f) {
    var empty = f.b.filter(function (x) { return !x; }).length;
    f.stats = [[L('置いた数', 'Placed'), f.n + '/5'], [L('空きマス', 'Empty cells'), String(empty)], ['t', '3']];
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage hx-stage dm-hx';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var seq = document.createElement('div'); seq.className = 'hx-seq';
    SEQ.forEach(function (c, i) {
      var d = document.createElement('span');
      d.className = 'hx-chip hx-' + c + (i < f.n ? ' hx-used' : '') + (i === f.n ? ' hx-cur' : '');
      d.style.display = 'inline-block'; seq.appendChild(d);
    });
    var board = document.createElement('div'); board.className = 'hx-board';
    var size = Math.max(36, Math.min(80, Math.floor((stage.clientWidth - 30) / M) - 6));
    board.style.gridTemplateColumns = 'repeat(' + M + ',' + size + 'px)';
    f.b.forEach(function (x, k) {
      var d = document.createElement('div');
      d.className = 'hx-cell' + (x ? ' hx-' + x.c : '') + (f.mark === k ? ' dm-hx-new' : '') + (f.bad === k ? ' dm-hx-bad' : '');
      d.style.width = d.style.height = size + 'px';
      d.style.display = 'flex'; d.style.alignItems = 'center'; d.style.justifyContent = 'center';
      d.textContent = f.bad === k ? '×' : (x ? x.h : '');
      if (f.bad === k) d.style.color = '#ff9800';
      board.appendChild(d);
    });
    stage.appendChild(seq); stage.appendChild(board);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
