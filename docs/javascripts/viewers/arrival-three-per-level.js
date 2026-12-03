/* Viewer: ball with alternating doors, three rooms on one level.
   Core step() checked against check.py (A:7, B:3, C:6 of 8 reach goal 1; all-first labeling from A: A,C,B,A,1). */
(function () {
  var root = document.getElementById('arrival-three-per-level-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en ? {
    pos: 'Ball', moves: 'Moves', goal: 'Goal', none: '—',
    hint: 'Click a room to swap its even/odd doors. Bold arrow = even door. Then press Step.',
    step: 'Step', run: 'Run to goal', reset: 'Reset', start: 'Start:',
    room: 'room', evenTo: 'even door to', goalN: 'goal '
  } : {
    pos: '玉の位置', moves: '移動', goal: '着いたゴール', none: '—',
    hint: '部屋を押すと偶数扉と奇数扉が入れ替わります。太い矢印が偶数扉。「1歩」で玉が進みます。',
    step: '1歩', run: 'ゴールまで', reset: '最初から', start: '出発：',
    room: '部屋', evenTo: '偶数扉の行き先', goalN: 'ゴール'
  };
  var D = { A: ['C', '1'], B: ['A', '0'], C: ['B', '1'] };
  var ROOMS = ['A', 'B', 'C'];
  function evenTarget(v, lab) { return D[v][lab[v]]; }
  function step(st, lab) { // pure
    var v = st.v; if (!D[v]) return st;
    var c = Object.assign({}, st.c);
    var nx = c[v] % 2 === 0 ? D[v][lab[v]] : D[v][1 - lab[v]];
    c[v]++;
    return { v: nx, c: c, n: st.n + 1 };
  }
  var lab = { A: 0, B: 0, C: 0 }, start = 'A', st;
  function reset() { st = { v: start, c: { A: 0, B: 0, C: 0 }, n: 0 }; }
  reset();
  function nm(x) { return D[x] ? x + '1' : T.goalN + x; }

  root.innerHTML = '';
  function el(t, c, p) { var e = document.createElement(t); if (c) e.className = c; (p || root).appendChild(e); return e; }
  var stats = el('div', 'vw-stats av3-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage av3-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row', ctr), r2 = el('div', 'vw-row', ctr);
  function btn(p, txt, f) { var b = el('button', 'vw-btn', p); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', txt); b.onclick = f; return b; }
  btn(r1, T.step, function () { st = step(st, lab); render(); });
  btn(r1, T.run, function () { var k = 0; while (D[st.v] && k++ < 200) st = step(st, lab); render(); });
  btn(r1, T.reset, function () { reset(); render(); });
  el('span', 'av3-lbl', r2).textContent = T.start;
  var sb = {};
  ROOMS.forEach(function (r) { sb[r] = btn(r2, r + '1', function () { start = r; reset(); render(); }); });

  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg'); stage.appendChild(svg);
  function S(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  var P = { '1': [90, 50], '0': [310, 50], A: [70, 200], B: [200, 250], C: [330, 200] };
  function render() {
    stats.textContent = T.pos + ': ' + nm(st.v) + '　' + T.moves + ': ' + st.n + '　' + T.goal + ': ' + (D[st.v] ? T.none : nm(st.v));
    ROOMS.forEach(function (r) { sb[r].setAttribute('aria-pressed', start === r ? 'true' : 'false'); });
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', '0 0 400 300');
    var defs = S('defs', {});
    var m = S('marker', { id: 'av3-ar', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
    S('path', { d: 'M0,0L10,5L0,10z', class: 'av3-head' }, m);
    ROOMS.forEach(function (r) {
      D[r].forEach(function (t, i) {
        var a = P[r], b = P[t], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
        var ux = dx / L, uy = dy / L, off = 8;
        var x1 = a[0] + ux * 30 - uy * off, y1 = a[1] + uy * 30 + ux * off, x2 = b[0] - ux * 32 - uy * off, y2 = b[1] - uy * 32 + ux * off;
        S('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: i === lab[r] ? 'av3-even' : 'av3-odd', 'marker-end': 'url(#av3-ar)' });
      });
    });
    ['1', '0'].forEach(function (g) {
      S('rect', { x: P[g][0] - 34, y: P[g][1] - 22, width: 68, height: 44, rx: 8, class: 'av3-goal' + (st.v === g ? ' av3-here' : '') });
      S('text', { x: P[g][0], y: P[g][1] + 6, class: 'av3-t' }).textContent = nm(g);
    });
    ROOMS.forEach(function (r) {
      var g = S('g', { tabindex: 0, role: 'button', class: 'av3-room', 'aria-label': T.room + ' ' + r + '1, ' + T.evenTo + ' ' + nm(evenTarget(r, lab)) });
      function tog() { lab[r] = 1 - lab[r]; reset(); render(); }
      g.addEventListener('click', tog);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
      S('circle', { cx: P[r][0], cy: P[r][1], r: 28, class: 'av3-node' + (st.v === r ? ' av3-here' : '') }, g);
      S('text', { x: P[r][0], y: P[r][1] - 2, class: 'av3-t' }, g).textContent = r + '1';
      S('text', { x: P[r][0], y: P[r][1] + 15, class: 'av3-c' }, g).textContent = st.c[r];
    });
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
