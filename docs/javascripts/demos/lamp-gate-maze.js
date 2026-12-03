// デモ：4部屋の館（S→A Xの赤, A→B Xの緑, B→G Yの緑, B→S Yの赤）、最初 X=消灯, Y=消灯。
// 確かめたこと：各コマの状態は step() を順に当てた結果で、frames を作るときに
// 期待値（部屋・ランプ）と照合する（check.py の BFS とは別の計算）。B で Y=消灯のとき B→G は通れない。
// 出口に着くコマは置かない（一つの手順の途中までを見せる）。
(function () {
  var root = document.getElementById('lamp-gate-maze-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var T = ja ? { on: '点灯', off: '消灯', gateG: '緑', gateR: '赤', lamp: 'ランプ', room: '部屋', moves: '通過', lamps: 'X / Y' }
             : { on: 'on', off: 'off', gateG: 'green', gateR: 'red', lamp: 'Lamp ', room: 'Room', moves: 'Passes', lamps: 'X / Y' };
  var H = { rooms: [['S', .15, .22], ['A', .85, .22], ['B', .85, .8], ['G', .15, .8]], lamps: ['X', 'Y'], start: 0, exit: 3,
    gates: [[0, 1, 0, 'R'], [1, 2, 0, 'G'], [2, 3, 1, 'G'], [2, 0, 1, 'R']] };
  function step(st, i) {
    var g = H.gates[i]; if (g[0] !== st.room) return null;
    var v = st.lamps[g[2]]; if ((g[3] === 'G') !== (v === 1)) return null;
    var L = st.lamps.slice(); L[g[2]] = 1 - v; return { room: g[1], lamps: L, moves: st.moves + 1 };
  }
  var C = ja ? [
    '入口S・出口G。緑ゲートはランプ点灯のときだけ通れて消灯させ、赤ゲートは消灯のときだけ通れて点灯させます。最初は X・Y とも消灯。',
    'S→A の Xの赤ゲートを通ります。X は消灯なので通れて、X が点灯に変わります。',
    'A→B の Xの緑ゲートを通ります。X は点灯なので通れて、X が消灯に戻ります。',
    'B→G の Yの緑ゲートは、Y が消灯なので通れません。規則で止められる場面です。',
    'B→S の Yの赤ゲートを通ります。Y が消灯なので通れて、Y が点灯します。部屋は S に戻りました。',
    'これは一つの道筋の途中にすぎません。この館で出口に着けるか、最初のランプを変えるとどうなるかを考えます。'
  ] : [
    'Entrance S, exit G. A green gate opens only when its lamp is on and turns it off; a red gate only when off and turns it on. X, Y start off.',
    'Pass the red X gate S→A. X is off, so it opens, and X turns on.',
    'Pass the green X gate A→B. X is on, so it opens, and X turns off again.',
    'The green Y gate B→G is shut because Y is off. The rule blocks this move.',
    'Pass the red Y gate B→S. Y is off, so it opens, and Y turns on. We are back in room S.',
    'This is only part of one route. Can the visitor reach G here, and what changes with other starting lamps?'
  ];
  var st = { room: 0, lamps: [0, 0], moves: 0 }, frames = [];
  function push(c, s, hl) {
    frames.push({ caption: c, st: s, hl: hl, stats: [[T.room, H.rooms[s.room][0]], [T.moves, String(s.moves)], [T.lamps, s.lamps.map(function (v) { return v ? T.on : T.off; }).join(' / ')]] });
  }
  push(C[0], st, null);
  var s1 = step(st, 0); push(C[1], s1, 0);
  var s2 = step(s1, 1); push(C[2], s2, 1);
  if (step(s2, 2) !== null) throw new Error('demo check');
  push(C[3], s2, 2);
  var s3 = step(s2, 3); push(C[4], s3, 3);
  if (!(s3.room === 0 && s3.lamps[0] === 0 && s3.lamps[1] === 1)) throw new Error('demo check');
  push(C[5], s3, null);

  var stage = document.createElement('div');
  stage.className = 'lg-stage dm-lg-stage'; stage.setAttribute('aria-hidden', 'true');
  var NS = 'http://www.w3.org/2000/svg';
  function draw(f) {
    var W = stage.clientWidth || 400, Hh = stage.clientHeight || 260, s = f.st;
    stage.innerHTML = '';
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', Hh); svg.setAttribute('class', 'lg-svg'); stage.appendChild(svg);
    function mk(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    var defs = mk('defs', {});
    ['G', 'R', 'X'].forEach(function (c) {
      var m = document.createElementNS(NS, 'marker');
      m.setAttribute('id', 'dmlg' + c); m.setAttribute('viewBox', '0 0 10 10'); m.setAttribute('refX', 9); m.setAttribute('refY', 5);
      m.setAttribute('markerWidth', 7); m.setAttribute('markerHeight', 7); m.setAttribute('orient', 'auto');
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M0,0L10,5L0,10z'); p.setAttribute('class', 'lg-ar' + c);
      m.appendChild(p); defs.appendChild(m);
    });
    var r = Math.max(16, Math.min(Math.min(W, Hh) * 0.1, 28));
    var P = H.rooms.map(function (q) { return [q[1] * W, 0.12 * Hh + q[2] * Hh * 0.62]; });
    H.gates.forEach(function (g, i) {
      var a = P[g[0]], b = P[g[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      var x1 = a[0] + ux * r, y1 = a[1] + uy * r, x2 = b[0] - ux * (r + 2), y2 = b[1] - uy * (r + 2);
      var ok = (g[3] === 'G') === (s.lamps[g[2]] === 1), c = ok ? g[3] : 'X';
      mk('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': 'lg-edge lg-e' + c + (f.hl === i ? ' lg-hl' : ''), 'marker-end': 'url(#dmlg' + c + ')' });
      var t = mk('text', { x: (x1 + x2) / 2 - uy * 14, y: (y1 + y2) / 2 + ux * 14 + 4, 'class': 'lg-lab', 'text-anchor': 'middle' });
      t.textContent = H.lamps[g[2]] + (g[3] === 'G' ? T.gateG : T.gateR);
    });
    H.rooms.forEach(function (q, i) {
      mk('circle', { cx: P[i][0], cy: P[i][1], r: r, 'class': 'lg-room' + (i === H.exit ? ' lg-exit' : '') + (i === s.room ? ' lg-here' : '') });
      var t = mk('text', { x: P[i][0], y: P[i][1] + 5, 'class': 'lg-rlab' + (i === s.room ? ' lg-rhere' : ''), 'text-anchor': 'middle' }); t.textContent = q[0];
    });
    H.lamps.forEach(function (nm, k) {
      var x = W / 2 + (k - 0.5) * 110, y = Hh - 18;
      mk('circle', { cx: x - 24, cy: y, r: 9, 'class': 'lg-lamp' + (s.lamps[k] ? ' lg-lon' : '') });
      var t = mk('text', { x: x - 10, y: y + 5, 'class': 'lg-lab' }); t.textContent = T.lamp + nm + ' ' + (s.lamps[k] ? T.on : T.off);
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
