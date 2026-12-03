(function () {
  var ID = 'grid-loop-count';
  var root = document.getElementById(ID + '-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    pts: 'Dots', lines: 'Lines', st: 'Status',
    ok: 'This is a tour', no: 'Not a tour yet',
    hint: 'Click (or Tab + Enter) a gap between two neighboring dots to draw or erase a line.',
    rows: 'Rows', cols: 'Cols', clear: 'Clear', minus: 'fewer', plus: 'more',
    edge: function (a, b) { return 'Line between ' + a + ' and ' + b; }
  } : {
    pts: '点', lines: '線', st: '判定',
    ok: '巡回路になっている', no: 'まだ巡回路ではない',
    hint: '隣り合う2点のすき間をクリック（Tab と Enter でも可）すると線を引く・消す。',
    rows: '行', cols: '列', clear: '消す', minus: '減らす', plus: '増やす',
    edge: function (a, b) { return a + ' と ' + b + ' の間の線'; }
  };

  // pure: is the edge set a Hamiltonian cycle of the m x n grid?
  function isTour(m, n, edges) {
    var N = m * n, deg = new Array(N).fill(0), adj = [], k, cnt = 0;
    for (k = 0; k < N; k++) adj.push([]);
    Object.keys(edges).forEach(function (key) {
      if (!edges[key]) return;
      var p = key.split('-').map(Number);
      deg[p[0]]++; deg[p[1]]++; adj[p[0]].push(p[1]); adj[p[1]].push(p[0]); cnt++;
    });
    if (cnt !== N) return false;
    for (k = 0; k < N; k++) if (deg[k] !== 2) return false;
    var seen = [0], vis = {0: 1}, i = 0;
    while (i < seen.length) { adj[seen[i++]].forEach(function (w) { if (!vis[w]) { vis[w] = 1; seen.push(w); } }); }
    return seen.length === N;
  }
  root.__isTour = isTour;

  var m = 4, n = 4, edges = {};
  root.classList.add('gl-root');
  root.innerHTML = '';
  var stats = el('div', 'vw-stats gl-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage gl-stage');
  var hint = el('div', 'vw-hint gl-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);
  var row1 = el('div', 'vw-row'); ctr.appendChild(row1);
  sizer(T.rows, function (d) { m = clamp(m + d); edges = {}; render(); });
  sizer(T.cols, function (d) { n = clamp(n + d); edges = {}; render(); });
  var row2 = el('div', 'vw-row'); ctr.appendChild(row2);
  var clr = btn(T.clear, T.clear, function () { edges = {}; render(); }); row2.appendChild(clr);
  var sizeLbl = el('span', 'gl-size'); row2.appendChild(sizeLbl);

  function clamp(v) { return Math.max(2, Math.min(6, v)); }
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function btn(txt, lab, f) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', lab); b.onclick = f; return b; }
  function sizer(name, f) {
    var s = el('span', 'gl-lbl'); s.textContent = name; row1.appendChild(s);
    row1.appendChild(btn('−', name + ' ' + T.minus, function () { f(-1); }));
    row1.appendChild(btn('+', name + ' ' + T.plus, function () { f(1); }));
  }
  function nm(v) { return '(' + (Math.floor(v / n) + 1) + ',' + (v % n + 1) + ')'; }

  function render() {
    var lines = Object.keys(edges).filter(function (k) { return edges[k]; }).length;
    var ok = isTour(m, n, edges);
    stats.textContent = T.pts + ' ' + (m * n) + '　' + T.lines + ' ' + lines + '　' + T.st + ': ' + (ok ? T.ok : T.no);
    sizeLbl.textContent = m + ' × ' + n;
    var W = stage.clientWidth || 400, H = stage.clientHeight || 300;
    var g = Math.min((W - 40) / (n - 1 + 0.0001), (H - 40) / (m - 1 + 0.0001), 70);
    var ox = (W - g * (n - 1)) / 2, oy = (H - g * (m - 1)) / 2;
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('class', 'gl-svg' + (ok ? ' gl-done' : ''));
    function px(v) { return [ox + (v % n) * g, oy + Math.floor(v / n) * g]; }
    var r, c;
    for (r = 0; r < m; r++) for (c = 0; c < n; c++) {
      var v = r * n + c;
      [[0, 1], [1, 0]].forEach(function (d) {
        if (r + d[0] >= m || c + d[1] >= n) return;
        var w = (r + d[0]) * n + c + d[1], key = v + '-' + w, a = px(v), b = px(w);
        var on = !!edges[key];
        var grp = document.createElementNS(NS, 'g');
        grp.setAttribute('class', 'gl-edge' + (on ? ' gl-on' : ''));
        grp.setAttribute('tabindex', '0'); grp.setAttribute('role', 'button');
        grp.setAttribute('aria-pressed', on ? 'true' : 'false');
        grp.setAttribute('aria-label', T.edge(nm(v), nm(w)));
        var hit = document.createElementNS(NS, 'line');
        hit.setAttribute('class', 'gl-hit');
        var ln = document.createElementNS(NS, 'line'); ln.setAttribute('class', 'gl-line');
        [hit, ln].forEach(function (L) { L.setAttribute('x1', a[0]); L.setAttribute('y1', a[1]); L.setAttribute('x2', b[0]); L.setAttribute('y2', b[1]); grp.appendChild(L); });
        hit.setAttribute('stroke-width', Math.max(14, g * 0.45));
        function tog() { edges[key] = !edges[key]; render(); var f = stage.querySelector('[data-k="' + key + '"]'); if (f) f.focus(); }
        grp.setAttribute('data-k', key);
        grp.addEventListener('click', tog);
        grp.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
        svg.appendChild(grp);
      });
    }
    for (r = 0; r < m; r++) for (c = 0; c < n; c++) {
      var p = px(r * n + c), dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]); dot.setAttribute('r', Math.max(4, g * 0.09));
      dot.setAttribute('class', 'gl-dot'); svg.appendChild(dot);
    }
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
