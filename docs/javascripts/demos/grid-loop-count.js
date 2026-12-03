/* Demo for grid-loop-count: 3 rows x 4 cols board.
 * Checked (node check_demo.js, independent of verify.py's DFS count):
 *  - TOUR (0,1,2,3,7,11,10,6,5,9,8,4) is a Hamiltonian cycle of 3x4 (12 lines, all degree 2, connected).
 *  - Its top-bottom flip is also a Hamiltonian cycle and has a different edge set.
 *  - TWO (two 6-dot loops) has 12 lines, all degree 2, but 2 components -> not a tour.
 *  - 0-5 is diagonal (not a grid line).
 * The demo shows only individual tours as examples, never the count.
 */
(function () {
  var root = document.getElementById('grid-loop-count-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var M = 3, N = 4;
  var TOUR = [0, 1, 2, 3, 7, 11, 10, 6, 5, 9, 8, 4];
  function cyc(a) { var e = []; for (var i = 0; i < a.length; i++) e.push([a[i], a[(i + 1) % a.length]]); return e; }
  var full = cyc(TOUR);
  var flip = full.map(function (p) { return p.map(function (v) { return (2 - Math.floor(v / 4)) * 4 + v % 4; }); });
  var two = cyc([0, 1, 5, 9, 8, 4]).concat(cyc([2, 3, 7, 11, 10, 6]));
  var L = en ? ['Lines', 'Tour?'] : ['線', '巡回路か'];
  var Y = en ? 'yes' : 'はい', Nn = en ? 'no' : 'いいえ';
  function S(k, t) { return [[L[0], String(k)], [L[1], t]]; }
  var C = en ? [
    'A 3-by-4 board: 12 dots. Lines may join only dots that are next to each other up, down, left or right.',
    'A diagonal line like this one is not allowed.',
    'Every dot is used once here, but these are two separate loops. A tour must be one single loop.',
    'Now we try drawing one loop. Start along the top row...',
    'Keep going, never visiting a dot twice...',
    'Back to the start after all 12 dots: this is one tour (just one example).',
    'Going around the other way, or starting elsewhere, gives the same tour. It is counted once.',
    'Flipping the board top-to-bottom gives a different set of lines, so it counts as another tour.',
    'How many tours does a 3-by-4 board have? And how does the number change with the board size?'
  ] : [
    '3行4列の盤で、点は12個。線は上下左右に隣り合う点どうしだけを結べる。',
    'このような斜めの線は引けない。',
    'どの点も1回ずつ通っているが、輪が2つに分かれている。巡回路は1つの輪でなければならない。',
    '1つの輪を描いてみる。まず上の行を進む…',
    '同じ点を2度通らないように進める…',
    '12個の点をすべて通って出発点に戻った。これで巡回路が1つ（例の一つにすぎない）。',
    '逆向きに回っても、出発点を変えても同じ巡回路で、1通りと数える。',
    '盤を上下に反転すると線の組が変わるので、別の巡回路として数える。',
    '3行4列の盤に巡回路は何通りあるか。盤の大きさを変えると数はどう変わるか。'
  ];
  var frames = [
    { e: [], s: S(0, '—') },
    { e: [], bad: [0, 5], s: S(0, '—') },
    { e: two, s: S(12, Nn) },
    { e: full.slice(0, 3), s: S(3, '—') },
    { e: full.slice(0, 8), s: S(8, '—') },
    { e: full, s: S(12, Y), done: 1 },
    { e: full, s: S(12, Y), done: 1 },
    { e: flip, s: S(12, Y), done: 1 },
    { e: [], s: S(0, '—') }
  ].map(function (f, i) { f.caption = C[i]; f.stats = f.s; return f; });

  var stage = document.createElement('div');
  stage.className = 'vw-stage gl-stage dm-gl-stage';
  stage.setAttribute('aria-hidden', 'true');
  var NS = 'http://www.w3.org/2000/svg';
  function mk(t, a) { var x = document.createElementNS(NS, t); for (var k in a) x.setAttribute(k, a[k]); return x; }
  function draw(f) {
    var W = stage.clientWidth || 400, H = stage.clientHeight || 260;
    var g = Math.min((W - 40) / (N - 1), (H - 40) / (M - 1), 80);
    var ox = (W - g * (N - 1)) / 2, oy = (H - g * (M - 1)) / 2;
    function px(v) { return [ox + (v % N) * g, oy + Math.floor(v / N) * g]; }
    var svg = mk('svg', { width: W, height: H, 'class': 'gl-svg' + (f.done ? ' gl-done' : '') });
    for (var r = 0; r < M; r++) for (var c = 0; c < N; c++) {
      var v = r * N + c;
      [[0, 1], [1, 0]].forEach(function (d) {
        if (r + d[0] >= M || c + d[1] >= N) return;
        var a = px(v), b = px((r + d[0]) * N + c + d[1]);
        svg.appendChild(mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'class': 'gl-line' }));
      });
    }
    var grp = mk('g', { 'class': 'gl-on' });
    f.e.forEach(function (p) { var a = px(p[0]), b = px(p[1]); grp.appendChild(mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'class': 'gl-line' })); });
    svg.appendChild(grp);
    if (f.bad) { var a = px(f.bad[0]), b = px(f.bad[1]); svg.appendChild(mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'class': 'dm-gl-bad' })); }
    for (var k = 0; k < M * N; k++) { var p = px(k); svg.appendChild(mk('circle', { cx: p[0], cy: p[1], r: Math.max(4, g * 0.09), 'class': 'gl-dot' })); }
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
