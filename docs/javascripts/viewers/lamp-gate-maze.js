// 迷路館ビューワー（ランプと回転ゲート）
// 中核の step(hall, state, gateIndex) は純粋な関数。check.py の全探索とは別に、
// 末尾の selfCheck で 4部屋の館 (消灯,消灯) から 6回で出口、X点灯なら到達不能を BFS で照合（console に出さない）。
(function () {
  var root = document.getElementById('lamp-gate-maze-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var T = ja ? {
    room: '部屋', moves: '通過', lamps: 'ランプ', on: '点灯', off: '消灯',
    hall1: '館：導入（2部屋）', hall2: '館：4部屋', reset: '最初から',
    init: '最初の', gateG: '緑', gateR: '赤',
    hint0: 'ゲートのボタンで通ります。下の行で館とランプの最初の状態を選べます。',
    ok: '通りました。', ng: 'いまは通れません（部屋かランプの状態が違います）。',
    goal: '出口に着きました。ここで終わりです。', lamp: 'ランプ'
  } : {
    room: 'Room', moves: 'Passes', lamps: 'Lamps', on: 'on', off: 'off',
    hall1: 'Hall: intro (2 rooms)', hall2: 'Hall: 4 rooms', reset: 'Restart',
    init: 'start ', gateG: 'green', gateR: 'red',
    hint0: 'Press a gate button to pass. The lower row picks the hall and the starting lamps.',
    ok: 'Passed.', ng: 'Cannot pass now (wrong room or lamp state).',
    goal: 'Reached the exit. The visit ends here.', lamp: 'Lamp'
  };
  var HALLS = [
    { rooms: [['0', .2, .5], ['1', .8, .5]], lamps: ['X'], start: 0, exit: 1,
      gates: [[0, 1, 0, 'G'], [1, 0, 0, 'R']] },
    { rooms: [['S', .15, .22], ['A', .85, .22], ['B', .85, .8], ['G', .15, .8]], lamps: ['X', 'Y'], start: 0, exit: 3,
      gates: [[0, 1, 0, 'R'], [1, 2, 0, 'G'], [2, 3, 1, 'G'], [2, 0, 1, 'R']] }
  ];
  function step(hall, st, i) {
    var g = hall.gates[i];
    if (st.room === hall.exit || g[0] !== st.room) return null;
    var v = st.lamps[g[2]];
    if ((g[3] === 'G' && v !== 1) || (g[3] === 'R' && v !== 0)) return null;
    var L = st.lamps.slice(); L[g[2]] = 1 - v;
    return { room: g[1], lamps: L, moves: st.moves + 1 };
  }
  function selfCheck() {
    function bfs(h, init) {
      var s = { room: h.start, lamps: init, moves: 0 }, seen = {}, q = [s];
      seen[s.room + ':' + init.join('')] = 1;
      while (q.length) {
        var c = q.shift(); if (c.room === h.exit) return c.moves;
        for (var i = 0; i < h.gates.length; i++) {
          var n = step(h, c, i); if (!n) continue;
          var k = n.room + ':' + n.lamps.join(''); if (!seen[k]) { seen[k] = 1; q.push(n); }
        }
      }
      return -1;
    }
    return bfs(HALLS[1], [0, 0]) === 6 && bfs(HALLS[1], [1, 0]) === -1 && bfs(HALLS[0], [0]) === -1;
  }
  root._lgCheck = selfCheck;

  var hi = 1, init = [[1], [0, 0]], st;
  function el(t, c, p) { var e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; }
  root.classList.add('lg-root');
  var stats = el('div', 'vw-stats', root); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage lg-stage', root);
  var hint = el('div', 'vw-hint', root);
  var ctr = el('div', 'vw-controls', root);
  var row1 = el('div', 'vw-row', ctr), row2 = el('div', 'vw-row', ctr);
  var gateBtns = [];
  for (var i = 0; i < 4; i++) (function (i) {
    var b = el('button', 'vw-btn lg-gate', row1); b.type = 'button';
    b.onclick = function () { pass(i); }; gateBtns.push(b);
  })(i);
  var hallBtn = el('button', 'vw-btn vw-swap', row2); hallBtn.type = 'button';
  var s1 = el('span', '', hallBtn), s2 = el('span', '', hallBtn);
  s1.textContent = T.hall1; s2.textContent = T.hall2;
  hallBtn.onclick = function () { hi = 1 - hi; reset(); };
  var lampBtns = [];
  for (var j = 0; j < 2; j++) (function (j) {
    var b = el('button', 'vw-btn vw-swap lg-lampbtn', row2); b.type = 'button';
    var a = el('span', '', b), c = el('span', '', b);
    b._a = a; b._c = c;
    b.onclick = function () { var I = init[hi]; if (j < I.length) { I[j] = 1 - I[j]; reset(); } };
    lampBtns.push(b);
  })(j);
  var rs = el('button', 'vw-btn', row2); rs.type = 'button'; rs.textContent = T.reset;
  rs.setAttribute('aria-label', T.reset); rs.onclick = function () { reset(); };

  function reset() { var h = HALLS[hi]; st = { room: h.start, lamps: init[hi].slice(), moves: 0 }; hint.textContent = T.hint0; render(); }
  function pass(i) {
    var h = HALLS[hi]; if (i >= h.gates.length) return;
    var n = step(h, st, i);
    if (!n) { hint.textContent = T.ng; return; }
    st = n; hint.textContent = st.room === h.exit ? T.goal : T.ok; render();
  }
  function gname(h, g) { return h.rooms[g[0]][0] + '→' + h.rooms[g[1]][0] + ' ' + h.lamps[g[2]] + (g[3] === 'G' ? T.gateG : T.gateR); }
  function render() {
    var h = HALLS[hi];
    s1.style.visibility = hi === 0 ? 'visible' : 'hidden'; s2.style.visibility = hi === 1 ? 'visible' : 'hidden';
    hallBtn.setAttribute('aria-label', hi === 0 ? T.hall1 : T.hall2);
    stats.textContent = T.room + ' ' + h.rooms[st.room][0] + ' ・ ' + T.moves + ' ' + st.moves + ' ・ ' +
      h.lamps.map(function (n, k) { return n + '=' + (st.lamps[k] ? T.on : T.off); }).join(', ');
    gateBtns.forEach(function (b, i) {
      var g = h.gates[i];
      b.style.visibility = g ? 'visible' : 'hidden';
      if (g) { b.textContent = gname(h, g); b.setAttribute('aria-label', gname(h, g)); b.classList.toggle('lg-g', g[3] === 'G'); b.classList.toggle('lg-r', g[3] === 'R'); }
    });
    lampBtns.forEach(function (b, j) {
      var has = j < h.lamps.length; b.style.visibility = has ? 'visible' : 'hidden';
      var nm = has ? h.lamps[j] : 'Y';
      b._a.textContent = T.init + nm + ': ' + T.on; b._c.textContent = T.init + nm + ': ' + T.off;
      var on = has && init[hi][j] === 1;
      b._a.style.visibility = on ? 'visible' : 'hidden'; b._c.style.visibility = on ? 'hidden' : 'visible';
      b.setAttribute('aria-label', T.init + nm + ': ' + (on ? T.on : T.off));
    });
    draw();
  }
  function draw() { window.lgDraw(stage, HALLS[hi], st, T); }
  new ResizeObserver(function () { draw(); }).observe(stage);

  // 描画（デモと共有）
  window.lgDraw = window.lgDraw || function (stage, h, st, T, hl) {
    var W = stage.clientWidth || 400, H = stage.clientHeight || 260, NS = 'http://www.w3.org/2000/svg';
    stage.innerHTML = '';
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('class', 'lg-svg'); stage.appendChild(svg);
    function mk(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    var defs = mk('defs', {});
    ['G', 'R', 'X'].forEach(function (c) {
      var m = document.createElementNS(NS, 'marker');
      m.setAttribute('id', 'lgm' + c + (hl ? 'd' : '')); m.setAttribute('viewBox', '0 0 10 10'); m.setAttribute('refX', 9); m.setAttribute('refY', 5);
      m.setAttribute('markerWidth', 7); m.setAttribute('markerHeight', 7); m.setAttribute('orient', 'auto');
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M0,0L10,5L0,10z'); p.setAttribute('class', 'lg-ar' + c);
      m.appendChild(p); defs.appendChild(m);
    });
    var r = Math.min(W, H) * 0.1; r = Math.max(16, Math.min(r, 28));
    var P = h.rooms.map(function (q) { return [q[1] * W, 0.12 * H + q[2] * H * 0.62]; });
    h.gates.forEach(function (g, i) {
      var a = P[g[0]], b = P[g[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      var off = h.gates.some(function (o) { return o[0] === g[1] && o[1] === g[0]; }) ? 10 : 0;
      var nx = -uy * off, ny = ux * off;
      var x1 = a[0] + ux * r + nx, y1 = a[1] + uy * r + ny, x2 = b[0] - ux * (r + 2) + nx, y2 = b[1] - uy * (r + 2) + ny;
      var on = st.lamps[g[2]], usable = (g[3] === 'G' ? on === 1 : on === 0);
      var c = usable ? g[3] : 'X';
      mk('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': 'lg-edge lg-e' + c + (hl === i ? ' lg-hl' : ''), 'marker-end': 'url(#lgm' + c + (hl != null ? 'd' : '') + ')' });
      var t = mk('text', { x: (x1 + x2) / 2 + nx * 1.6 + (off ? 0 : -uy * 12), y: (y1 + y2) / 2 + ny * 1.6 + (off ? 0 : ux * 12) + 4, 'class': 'lg-lab', 'text-anchor': 'middle' });
      t.textContent = h.lamps[g[2]] + (g[3] === 'G' ? T.gateG : T.gateR);
    });
    h.rooms.forEach(function (q, i) {
      mk('circle', { cx: P[i][0], cy: P[i][1], r: r, 'class': 'lg-room' + (i === h.exit ? ' lg-exit' : '') + (i === st.room ? ' lg-here' : '') });
      var t = mk('text', { x: P[i][0], y: P[i][1] + 5, 'class': 'lg-rlab' + (i === st.room ? ' lg-rhere' : ''), 'text-anchor': 'middle' }); t.textContent = q[0];
    });
    var ly = H - 18, n = h.lamps.length;
    h.lamps.forEach(function (nm, k) {
      var x = W / 2 + (k - (n - 1) / 2) * 110;
      mk('circle', { cx: x - 24, cy: ly, r: 9, 'class': 'lg-lamp' + (st.lamps[k] ? ' lg-lon' : '') });
      var t = mk('text', { x: x - 10, y: ly + 5, 'class': 'lg-lab' }); t.textContent = T.lamp + nm + ' ' + (st.lamps[k] ? T.on : T.off);
    });
  };
  reset();
})();
