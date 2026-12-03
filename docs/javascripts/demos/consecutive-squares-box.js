/* デモ：n=3（一辺1,2,3のタイル）を6×6の箱に置く一つの手順。
   確かめたこと（demo_check.js で node 実行）：
   - 3 を (4,4) に置くとはみ出す（4+3>6）。3 を (0,0)、2 を (3,0) に置ける。
   - 1 を (4,1) は 2（列3〜4・行0〜1）と重なる。1 を (3,2) には置ける。
   - 置いた面積 1+4+9=14、すき間 36−14=22（v.py でも出力）。
   6 は最小値ではなく、例のために選んだ大きさ。最小値は示さない。 */
(function () {
  var root = document.getElementById('consecutive-squares-box-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var S = 6;
  function canPlace(placed, s, x, y, k) {
    if (x < 0 || y < 0 || x + k > s || y + k > s) return false;
    return placed.every(function (p) { return p.k !== k && !(x < p.x + p.k && p.x < x + k && y < p.y + p.k && p.y < y + k); });
  }
  var A = { x: 0, y: 0, k: 3 }, B = { x: 3, y: 0, k: 2 }, C = { x: 3, y: 2, k: 1 };
  var steps = [
    { p: [], bad: null, ja: '一辺1・2・3のタイルを1枚ずつ、6×6の箱に入れます。マス目に沿って、重ならず、はみ出さずに置きます。', en: 'Put one tile each of sides 1, 2, 3 into a 6×6 box, along the grid, without overlap and without sticking out.' },
    { p: [], bad: { x: 4, y: 4, k: 3 }, ja: '一辺3を右下のこの位置に置くと、箱からはみ出します。これは許されません。', en: 'Putting the side-3 tile here sticks out of the box. This is not allowed.' },
    { p: [A], bad: null, ja: '一辺3を左上の角に置きました。', en: 'The side-3 tile goes in the top-left corner.' },
    { p: [A, B], bad: null, ja: '一辺2を、一辺3の右どなりに置きました。', en: 'The side-2 tile goes just to the right of the side-3 tile.' },
    { p: [A, B], bad: { x: 4, y: 1, k: 1 }, ja: '一辺1をここに置くと、一辺2のタイルと重なります。これも許されません。', en: 'Putting the side-1 tile here overlaps the side-2 tile. This is not allowed either.' },
    { p: [A, B, C], bad: null, ja: '一辺1を一辺2の下に置きました。3枚とも箱に入りました。', en: 'The side-1 tile goes below the side-2 tile. All three tiles are in the box.' },
    { p: [A, B, C], bad: null, ja: '空いたままのマスは 36−14=22 個です。すき間は残ってかまいません。', en: 'Empty cells: 36 − 14 = 22. Gaps are allowed.' },
    { p: [A, B, C], bad: null, ms: 5000, ja: 'これは並べ方の一つにすぎません。3枚全部が入る箱は、一辺をいくつまで小さくできるでしょうか。', en: 'This is only one arrangement. How small can the side of a box holding all three tiles be?' }
  ];
  var frames = steps.map(function (st) {
    var a = 0; st.p.forEach(function (p) { a += p.k * p.k; });
    if (st.bad && canPlace(st.p, S, st.bad.x, st.bad.y, st.bad.k)) throw new Error('demo check');
    return {
      caption: ja ? st.ja : st.en, ms: st.ms, p: st.p, bad: st.bad,
      stats: [[ja ? '箱' : 'box', '6×6'], [ja ? '置いた' : 'placed', st.p.length + '/3'], [ja ? 'すき間' : 'empty', String(S * S - a)]]
    };
  });
  var stage = document.createElement('div');
  stage.className = 'csb-stage dm-csb';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var board = document.createElement('div'); board.className = 'csb-board';
    var c = Math.min(stage.clientWidth || 300, 300, (stage.clientHeight || 300) - 10) / S;
    board.style.width = board.style.height = c * S + 'px';
    for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) {
      var d = document.createElement('div'); d.className = 'csb-cell';
      d.style.left = x * c + 'px'; d.style.top = y * c + 'px'; d.style.width = d.style.height = c + 'px';
      board.appendChild(d);
    }
    function tile(p, bad) {
      var t = document.createElement('div'); t.className = 'csb-tile' + (bad ? ' dm-csb-bad' : '');
      t.textContent = p.k;
      t.style.left = p.x * c + 'px'; t.style.top = p.y * c + 'px'; t.style.width = t.style.height = p.k * c + 'px';
      t.style.fontSize = Math.max(10, Math.min(18, p.k * c * 0.4)) + 'px';
      board.appendChild(t);
    }
    f.p.forEach(function (p) { tile(p, false); });
    if (f.bad) tile(f.bad, true);
    stage.appendChild(board);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
