/* Viewer: loop-order-shortest-table
   Pure core (lotCore): makeTable / oneRound (i→j→k, in place) / correctTable (k-outer Floyd–Warshall).
   Checked with node against verify.py (python): map 2→4→3→1 (n=4) gives row 2 col 1 = ∞ after one round
   and matches the correct table after two; path 1→2→4→3→6→7→5 (n=7) needs 3 rounds. */
(function () {
  var INF = Infinity;
  function makeTable(n, edges) {
    var A = [];
    for (var i = 0; i < n; i++) { A.push([]); for (var j = 0; j < n; j++) A[i].push(i === j ? 0 : INF); }
    edges.forEach(function (e) { A[e[0]][e[1]] = e[2]; });
    return A;
  }
  function oneRound(A) {
    var n = A.length;
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) for (var k = 0; k < n; k++) {
      var s = A[i][k] + A[k][j];
      if (s < A[i][j]) A[i][j] = s;
    }
    return A;
  }
  function correctTable(A0) {
    var A = A0.map(function (r) { return r.slice(); }), n = A.length;
    for (var k = 0; k < n; k++) for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var s = A[i][k] + A[k][j];
      if (s < A[i][j]) A[i][j] = s;
    }
    return A;
  }
  var core = { makeTable: makeTable, oneRound: oneRound, correctTable: correctTable };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; }
  if (typeof document === 'undefined') return;

  var root = document.getElementById('loop-order-shortest-table-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    places: 'places', rounds: 'rounds', ok: 'correct cells',
    hint: 'Tap two places in turn to add a road (time 1). Tapping the same pair again: 2, 3, then removed.',
    run: 'Do one round', reset: 'Back to start', clear: 'Clear roads', random: 'Random map',
    less: 'Fewer places', more: 'More places', place: 'place', sel: 'selected'
  } : {
    places: '地点', rounds: '回数', ok: '正しい欄',
    hint: '地点を2つ順に押すと道（時間1）ができる。同じ組をまた押すと時間2→3→道なしと変わる。',
    run: '1回行う', reset: '最初に戻す', clear: '道を消す', random: '無作為な地図',
    less: '地点を減らす', more: '地点を増やす', place: '地点', sel: '選択中'
  };

  var n = 4, edges = {}, rounds = 0, table = null, sel = -1;
  function edgeList() {
    return Object.keys(edges).map(function (key) { var p = key.split(','); return [+p[0], +p[1], edges[key]]; });
  }
  function rebuild() { table = makeTable(n, edgeList()); rounds = 0; }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('lot-viewer');
  var stats = el('div', 'vw-stats lot-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage lot-stage');
  var hint = el('div', 'vw-hint lot-hint', T.hint);
  var controls = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  function btn(label, aria, fn) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.setAttribute('aria-label', aria); b.addEventListener('click', fn); return b; }
  row1.appendChild(btn('−', T.less, function () { if (n > 2) { n--; trim(); rebuild(); render(); } }));
  row1.appendChild(btn('+', T.more, function () { if (n < 7) { n++; rebuild(); render(); } }));
  row1.appendChild(btn(T.random, T.random, function () {
    edges = {}; var p = 0.25 + Math.random() * 0.4;
    for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) if (a !== b && Math.random() < p) edges[a + ',' + b] = 1 + Math.floor(Math.random() * 3);
    sel = -1; rebuild(); render();
  }));
  row1.appendChild(btn(T.clear, T.clear, function () { edges = {}; sel = -1; rebuild(); render(); }));
  row2.appendChild(btn(T.run, T.run, function () { oneRound(table); rounds++; render(); }));
  row2.appendChild(btn(T.reset, T.reset, function () { rebuild(); render(); }));
  controls.appendChild(row1); controls.appendChild(row2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(controls);

  function trim() { Object.keys(edges).forEach(function (k) { var p = k.split(','); if (+p[0] >= n || +p[1] >= n) delete edges[k]; }); sel = -1; }
  function tap(v) {
    if (sel < 0) { sel = v; }
    else if (sel === v) { sel = -1; }
    else {
      var key = sel + ',' + v, w = edges[key];
      if (!w) edges[key] = 1; else if (w < 3) edges[key] = w + 1; else delete edges[key];
      sel = -1; rebuild();
    }
    render();
    var c = stage.querySelector('[data-v="' + v + '"]'); if (c) c.focus();
  }

  var SVGNS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs) { var e = document.createElementNS(SVGNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function fmt(x) { return x === INF ? '∞' : String(x); }

  function render() {
    var C = correctTable(makeTable(n, edgeList()));
    var good = 0;
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (table[i][j] === C[i][j]) good++;
    stats.textContent = T.places + ' ' + n + ' · ' + T.rounds + ' ' + rounds + ' · ' + T.ok + ' ' + good + '/' + (n * n);

    stage.innerHTML = '';
    var W = stage.clientWidth || 560;
    var wide = W >= 520;
    var gsize = wide ? Math.min(250, W / 2 - 10) : Math.min(230, W - 10);
    var svg = s('svg', { viewBox: '0 0 200 200', width: gsize, height: gsize, 'class': 'lot-graph' });
    var defs = s('defs', {}); var mk = s('marker', { id: 'lot-arrow', viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' });
    mk.appendChild(s('path', { d: 'M0,0 L10,5 L0,10 z', 'class': 'lot-arrowhead' })); defs.appendChild(mk); svg.appendChild(defs);
    var pos = [];
    for (var v = 0; v < n; v++) { var t = -Math.PI / 2 + 2 * Math.PI * v / n; pos.push([100 + 75 * Math.cos(t), 100 + 75 * Math.sin(t)]); }
    edgeList().forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      var ux = dx / L, uy = dy / L, ox = -uy * 5, oy = ux * 5;
      var x1 = a[0] + ux * 14 + ox, y1 = a[1] + uy * 14 + oy, x2 = b[0] - ux * 14 + ox, y2 = b[1] - uy * 14 + oy;
      svg.appendChild(s('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': 'lot-edge', 'marker-end': 'url(#lot-arrow)' }));
      var lab = s('text', { x: (x1 + x2) / 2 + ox * 1.4, y: (y1 + y2) / 2 + oy * 1.4 + 3, 'class': 'lot-w' }); lab.textContent = e[2]; svg.appendChild(lab);
    });
    pos.forEach(function (p, v) {
      var g = s('g', { 'class': 'lot-node' + (v === sel ? ' lot-sel' : ''), tabindex: '0', role: 'button', 'data-v': v,
        'aria-label': T.place + ' ' + (v + 1) + (v === sel ? ' (' + T.sel + ')' : '') });
      g.appendChild(s('circle', { cx: p[0], cy: p[1], r: 12 }));
      var tx = s('text', { x: p[0], y: p[1] + 4 }); tx.textContent = v + 1; g.appendChild(tx);
      g.addEventListener('click', function () { tap(v); });
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tap(v); } });
      svg.appendChild(g);
    });
    var wrap = el('div', 'lot-wrap' + (wide ? ' lot-wide' : ''));
    wrap.appendChild(svg);
    var tb = el('table', 'lot-table');
    var hr = el('tr'); hr.appendChild(el('th', null, ''));
    for (var j2 = 0; j2 < n; j2++) hr.appendChild(el('th', null, String(j2 + 1)));
    tb.appendChild(hr);
    for (var i2 = 0; i2 < n; i2++) {
      var tr = el('tr'); tr.appendChild(el('th', null, String(i2 + 1)));
      for (var j3 = 0; j3 < n; j3++) {
        var td = el('td', table[i2][j3] === C[i2][j3] ? '' : 'lot-bad', fmt(table[i2][j3]));
        tr.appendChild(td);
      }
      tb.appendChild(tr);
    }
    wrap.appendChild(tb);
    stage.appendChild(wrap);
  }

  rebuild();
  edges = { '1,3': 1, '3,2': 1, '2,0': 1 }; rebuild();
  render();
  var lastW = 0;
  if (window.ResizeObserver) new ResizeObserver(function () { var w = stage.clientWidth; if (w !== lastW) { lastW = w; render(); } }).observe(stage);
})();
