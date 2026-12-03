/* 3行4列の盤で、全マス周回の一つの例を線を足しながら作るデモ。
 * 確かめたこと（check_viewer.js, node）：下の順路 P の12本の線は、viewer.js の analyze で
 * 全マス周回と判定される。各コマの「線2本のマス」の数は下の deg 関数で数え、手で照合した
 * （3本→2, 6本→5, 9本→8, 11本→10, 12本→12）。答え（3行4列の個数）はどのコマにも出さない。 */
(function () {
  'use strict';
  var root = document.getElementById('hamilton-loop-grid-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var m = 3, n = 4;
  var P = [[0,0],[0,1],[0,2],[0,3],[1,3],[2,3],[2,2],[1,2],[1,1],[2,1],[2,0],[1,0]];
  var E = P.map(function (p, i) { return [p, P[(i + 1) % P.length]]; });
  function deg(k) {
    var d = {}; E.slice(0, k).forEach(function (e) { e.forEach(function (p) { d[p] = (d[p] || 0) + 1; }); });
    var c = 0; for (var x in d) if (d[x] === 2) c++; return { map: d, two: c };
  }
  var L = ja ? ['線', '線2本のマス', '全マス周回'] : ['Lines', 'Cells with 2 lines', 'Full loop'];
  var Y = ja ? 'はい' : 'yes', N = ja ? 'まだ' : 'not yet';
  var spec = [
    [0, null, '3行4列の盤です。隣り合うマスを線で結び、全部のマスを1回ずつ通って戻る輪を作ります。', 'A 3×4 board. Join neighbouring cells with lines to make a loop through every cell exactly once.'],
    [3, null, '上の行を左から右へ結びました。線が2本あるマスは、輪の途中として通り終わったマスです。', 'The top row is joined left to right. A cell with 2 lines has been passed through.'],
    [3, [[0,1],[1,1]], '上の行の2列目から下へ線を引くことはできません。そのマスには線がもう2本あり、3本目は許されません。', 'We cannot draw down from row 1, column 2: that cell already has 2 lines, and a third is not allowed.'],
    [6, null, '右の列を下り、下の行を左へ戻りました。', 'Down the right column, then left along the bottom row.'],
    [9, null, '中の行へ上がって左へ進み、また下の行へ下りました。', 'Up into the middle row, left, and back down to the bottom row.'],
    [11, null, '左下から左の列を上がりました。まだ端の2マスは線が1本ずつです。', 'Up the left column from the bottom left. Two cells still have only 1 line each.'],
    [12, null, '最後の線で出発したマスに戻り、全マス周回が一つできました。これは一つの例にすぎません。', 'The last line returns to the start: one full loop. This is only one example.'],
    [12, null, 'どこから出発しても、どちら向きにたどっても、線の形が同じなら同じ周回として数えます。', 'Starting cell and direction do not matter: loops with the same line shape count as one.'],
    [12, null, '3行4列の盤で、線の形の違う全マス周回はいくつあるでしょう。盤の大きさを変えると、その数はどうなるでしょう。', 'How many loops with different shapes does the 3×4 board have? How does the number change with the board size?']
  ];
  var frames = spec.map(function (s, i) {
    var d = deg(s[0]);
    return { k: s[0], bad: s[1], d: d.map, caption: ja ? s[2] : s[3], ms: i === 8 ? 5000 : undefined,
      stats: [[L[0], String(s[0])], [L[1], d.two + '/12'], [L[2], s[0] === 12 ? Y : N]] };
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage hc-stage dm-hc-stage';
  stage.setAttribute('aria-hidden', 'true');
  var NS = 'http://www.w3.org/2000/svg';
  function el(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function draw(f) {
    var W = stage.clientWidth || 300, H = stage.clientHeight || 240;
    var s = Math.min(W / 6.4, H / 6.4, (W - 20) / n, (H - 20) / m), ox = (W - s * n) / 2, oy = (H - s * m) / 2;
    stage.innerHTML = '';
    var svg = el('svg', { width: W, height: H, class: 'hc-svg' });
    function cx(p) { return ox + (p[1] + 0.5) * s; } function cy(p) { return oy + (p[0] + 0.5) * s; }
    for (var r = 0; r < m; r++) for (var c = 0; c < n; c++)
      svg.appendChild(el('rect', { x: ox + c * s + 2, y: oy + r * s + 2, width: s - 4, height: s - 4, rx: 4, class: 'hc-cell' + (f.d[[r, c]] === 2 ? ' hc-done' : '') }));
    E.slice(0, f.k).forEach(function (e) {
      var g = el('g', { class: 'hc-edge hc-on dm-hc-edge' });
      g.appendChild(el('line', { x1: cx(e[0]), y1: cy(e[0]), x2: cx(e[1]), y2: cy(e[1]), class: 'hc-line' }));
      svg.appendChild(g);
    });
    if (f.bad) svg.appendChild(el('line', { x1: cx(f.bad[0]), y1: cy(f.bad[0]), x2: cx(f.bad[1]), y2: cy(f.bad[1]), class: 'dm-hc-bad' }));
    svg.appendChild(el('circle', { cx: cx(P[0]), cy: cy(P[0]), r: s * 0.12, class: 'dm-hc-start' }));
    stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
