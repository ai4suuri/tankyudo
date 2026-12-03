// Demo for (a,b)=(3,2), t=0..2.
// Checked with node (pure fns below) vs check.py: |t=1|=9, |t=2|=41 (both listed in the problem).
// From (3,0): 9 moves land on 9 points; (3,0)+W = (0,0) also reached by staying twice -> counted once.
// 81 move pairs give 41 distinct points at t=2.
(function () {
  var root = document.getElementById('kururin-reachable-points-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var A = 3, B = 2, R = 7;
  var M = [[0,0],[A,0],[-A,0],[0,A],[0,-A],[B,B],[B,-B],[-B,B],[-B,-B]];
  function step(S) { var o = {}; Object.keys(S).forEach(function (k) { var p = k.split(',').map(Number);
    M.forEach(function (d) { o[(p[0]+d[0]) + ',' + (p[1]+d[1])] = 1; }); }); return o; }
  function from(p) { var o = {}; M.forEach(function (d) { o[(p[0]+d[0]) + ',' + (p[1]+d[1])] = 1; }); return o; }
  var S0 = { '0,0': 1 }, S1 = step(S0), S2 = step(S1);
  var L = ja ? ['a, b', '秒', '点の数'] : ['a, b', 'seconds', 'points'];
  function F(cj, ce, t, pts, extra, hl) {
    return { caption: ja ? cj : ce, stats: [[L[0], '3, 2'], [L[1], String(t)], [L[2], pts == null ? '?' : String(Object.keys(pts).length)]],
      pts: pts || {}, extra: extra || {}, hl: hl || null };
  }
  var frames = [
    F('駒は原点にいます。a = 3、b = 2 として、1秒ごとに9通りの動きから1つを選びます。', 'The piece starts at the origin. With a = 3, b = 2, each second it picks one of nine moves.', 0, S0),
    F('縦横の動きは3マス、斜めの動きは横2マス・縦2マスです。とどまることもできます。', 'Straight moves go 3 squares; diagonal moves go 2 across and 2 up or down. Staying is allowed too.', 0, S0, from([0,0])),
    F('1秒後に駒がいうる点は、この9点です。', 'After 1 second, the piece can be at these 9 points.', 1, S1),
    F('2秒後を考えます。まず東の点 (3, 0) から、もう1秒の9通りの動きを試します。', 'Now 2 seconds. First try the nine moves again from the east point (3, 0).', 1, S1, from([3,0]), [3,0]),
    F('(3, 0) から西へ3マス戻ると原点です。原点は「2回とどまる」でも着くので、1つの点として数えます。', 'Going 3 west from (3, 0) returns to the origin, also reached by staying twice. It counts as one point.', 1, S1, { '0,0': 1 }, [3,0]),
    F('9点それぞれから9通りずつ、81通りの行き方があります。重なった点はまとめて数えます。', 'From each of the 9 points there are 9 moves: 81 ways. Points reached more than once count once.', 2, null, S2),
    F('2秒後に駒がいうる点は、こうなります。', 'These are the points the piece can be at after 2 seconds.', 2, S2),
    F('3秒後、4秒後…と点の数を並べると、どんな列になるでしょう。a, b を変えるとどう変わるでしょう。', 'Listing the counts for 3, 4, … seconds, what sequence appears? How does it change with a and b?', 2, S2)
  ];
  var stage = document.createElement('div'); stage.className = 'dm-krp-stage'; stage.setAttribute('aria-hidden', 'true');
  var cv = document.createElement('canvas'); stage.appendChild(cv);
  function draw(fr) {
    var sz = Math.max(100, Math.min(stage.clientWidth || 300, stage.clientHeight || 300));
    var dpr = window.devicePixelRatio || 1;
    cv.width = sz * dpr; cv.height = sz * dpr; cv.style.width = sz + 'px'; cv.style.height = sz + 'px';
    var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = 2 * R + 1, cell = sz / n;
    function X(x) { return (x + R + 0.5) * cell; } function Y(y) { return (R - y + 0.5) * cell; }
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, sz, sz); c.strokeStyle = '#ddd6c4'; c.lineWidth = 0.5;
    for (var i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i*cell,0); c.lineTo(i*cell,sz); c.stroke();
      c.beginPath(); c.moveTo(0,i*cell); c.lineTo(sz,i*cell); c.stroke(); }
    c.fillStyle = '#1d2a3a';
    Object.keys(fr.pts).forEach(function (k) { var p = k.split(',').map(Number);
      c.beginPath(); c.arc(X(p[0]), Y(p[1]), cell*0.33, 0, 7); c.fill(); });
    c.strokeStyle = '#d35400'; c.lineWidth = 2;
    Object.keys(fr.extra).forEach(function (k) { var p = k.split(',').map(Number);
      c.beginPath(); c.arc(X(p[0]), Y(p[1]), cell*0.42, 0, 7); c.stroke(); });
    if (fr.hl) { c.strokeStyle = '#2e86c1'; c.lineWidth = 2.5; c.strokeRect(X(fr.hl[0]) - cell/2, Y(fr.hl[1]) - cell/2, cell, cell); }
    c.strokeStyle = '#c0392b'; c.lineWidth = 1.5; c.strokeRect(R*cell, R*cell, cell, cell);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
