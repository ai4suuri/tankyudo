// Splitter network viewer. Core: splNet(k, t) is a pure function.
// Checked against verify.py (exact fractions): 2-splitter net A->[B,exit],B->[exit,exit] gives 1/2,1/4,1/4.
(function () {
  var root = document.getElementById('splitter-even-share-viewer');
  if (!root) return;
  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var L = EN ? {
    spl: 'Splitters', ex: 'Final exits', st: 'Status',
    ok: 'all equal', ng: 'not equal', over: '3+ inlets', trap: 'flow trapped', few: 'need 2+ exits',
    hint: 'Click a splitter (or use ◀ ▶) to select it, then switch where its two outlets go.',
    add: '+ splitter', rem: '− splitter', reset: 'Reset', sel: 'Selected', out: 'Out', exit: 'exit',
    prev: 'previous splitter', next: 'next splitter', inp: 'in'
  } : {
    spl: '分配器', ex: '最終出口', st: '判定',
    ok: 'すべて等しい', ng: '等しくない', over: '入口3本以上', trap: '届かない流れ', few: '出口が2個未満',
    hint: '分配器を押すか ◀ ▶ で選び、その2つの出口の行き先を切り替えます。',
    add: '+ 分配器', rem: '− 分配器', reset: '初期化', sel: '選択', out: '出口', exit: '最終出口',
    prev: '前の分配器', next: '次の分配器', inp: '入口'
  };
  var NAMES = 'ABCDEF';

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a || 1; }
  function F(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function add(a, b) { return F(a.n * b.d + b.n * a.d, a.d * b.d); }
  function mul(a, b) { return F(a.n * b.n, a.d * b.d); }
  function div(a, b) { return F(a.n * b.d, a.d * b.n); }
  function fs(a) { return a.d === 1 ? String(a.n) : a.n + '/' + a.d; }

  // t[2s+j] = target splitter index, or -1 for a final exit. External inlet goes to splitter 0.
  function splNet(k, t) {
    var indeg = [], i, j, s;
    for (i = 0; i < k; i++) indeg.push(i === 0 ? 1 : 0);
    t.forEach(function (x) { if (x >= 0) indeg[x]++; });
    var over = indeg.some(function (d) { return d > 2; });
    var reach = [0], seen = {0: true};
    for (i = 0; i < reach.length; i++) { s = reach[i]; for (j = 0; j < 2; j++) { var x = t[2 * s + j]; if (x >= 0 && !seen[x]) { seen[x] = true; reach.push(x); } } }
    var good = {}, ch = true;
    while (ch) { ch = false; for (s = 0; s < k; s++) if (!good[s]) for (j = 0; j < 2; j++) { var y = t[2 * s + j]; if (y < 0 || good[y]) { good[s] = true; ch = true; break; } } }
    var trap = reach.some(function (r) { return !good[r]; });
    var nEx = t.filter(function (x) { return x < 0; }).length;
    var res = { indeg: indeg, over: over, trap: trap, nEx: nEx, v: null, exits: [] };
    if (over || trap) return res;
    // solve v = e0 + sum over reachable s of v_s/2 per arc s->x
    var M = [];
    for (i = 0; i < k; i++) { var row = []; for (j = 0; j <= k; j++) row.push(F(i === j ? 1 : 0, 1)); if (i === 0) row[k] = F(1, 1); M.push(row); }
    for (s = 0; s < k; s++) if (seen[s]) for (j = 0; j < 2; j++) { var z = t[2 * s + j]; if (z >= 0) M[z][s] = add(M[z][s], F(-1, 2)); }
    for (var c = 0; c < k; c++) {
      var p = c; while (M[p][c].n === 0) p++;
      var tmp = M[c]; M[c] = M[p]; M[p] = tmp;
      for (var r = 0; r < k; r++) if (r !== c && M[r][c].n !== 0) {
        var f = div(M[r][c], M[c][c]);
        for (j = 0; j <= k; j++) M[r][j] = add(M[r][j], mul(F(-f.n, f.d), M[c][j]));
      }
    }
    res.v = M.map(function (rw, i2) { return div(rw[k], rw[i2]); });
    for (s = 0; s < k; s++) for (j = 0; j < 2; j++) if (t[2 * s + j] < 0) res.exits.push({ s: s, j: j, val: mul(res.v[s], F(1, 2)) });
    return res;
  }
  function status(r) {
    if (r.over) return L.over;
    if (r.trap) return L.trap;
    if (r.nEx < 2) return L.few;
    var e = r.exits.every(function (x) { return x.val.n * r.nEx === x.val.d; });
    return e ? L.ok : L.ng;
  }

  var k = 2, t = [1, -1, -1, -1], sel = 0;
  function initial() { k = 2; t = [1, -1, -1, -1]; sel = 0; }

  root.classList.add('spl-viewer');
  root.innerHTML = '';
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el('div', 'vw-stats spl-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage spl-stage');
  var hint = el('div', 'vw-hint spl-hint', L.hint);
  var controls = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row'), r3 = el('div', 'vw-row');
  function btn(txt, label, fn, cls) { var b = el('button', 'vw-btn' + (cls ? ' ' + cls : ''), txt); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }
  var bRem = btn(L.rem, L.rem, function () { if (k > 1) { k--; t = t.slice(0, 2 * k).map(function (x) { return x >= k ? -1 : x; }); if (sel >= k) sel = k - 1; render(); } });
  var bAdd = btn(L.add, L.add, function () { if (k < 6) { k++; t.push(-1, -1); render(); } });
  var bRes = btn(L.reset, L.reset, function () { initial(); render(); });
  r1.append(bRem, bAdd, bRes);
  var bPrev = btn('◀', L.prev, function () { sel = (sel + k - 1) % k; render(); });
  var selLab = el('span', 'spl-sel');
  var bNext = btn('▶', L.next, function () { sel = (sel + 1) % k; render(); });
  r2.append(bPrev, selLab, bNext);
  var outB = [0, 1].map(function (j) {
    var b = btn('', '', function () { var x = t[2 * sel + j]; x = x + 1; if (x >= k) x = -1; t[2 * sel + j] = x; render(); }, 'spl-out');
    r3.appendChild(b); return b;
  });
  controls.append(r1, r2, r3);
  root.append(stats, stage, hint, controls);

  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs, parent) { var e = document.createElementNS(SVGNS, tag); for (var a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; }

  function draw() {
    var r = splNet(k, t);
    var W = Math.max(300, stage.clientWidth || 560), H = 290;
    stage.innerHTML = '';
    var svg = sv('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H, role: 'img', 'aria-label': L.spl });
    var defs = sv('defs', {}, svg);
    var mk = sv('marker', { id: 'spl-arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    sv('path', { d: 'M0,0 L10,5 L0,10 z', 'class': 'spl-arrhead' }, mk);
    var R = 18, Y = 125;
    var X = []; for (var i = 0; i < k; i++) X.push(W * (i + 1) / (k + 1));
    function lab(x, y, txt) { var g = sv('text', { x: x, y: y, 'class': 'spl-flow', 'text-anchor': 'middle' }, svg); g.textContent = txt; }
    function flowOf(s) { return r.v ? fs(mul(r.v[s], F(1, 2))) : ''; }
    // inlet
    sv('path', { d: 'M' + X[0] + ',22 L' + X[0] + ',' + (Y - R - 2), 'class': 'spl-edge spl-inlet', 'marker-end': 'url(#spl-arr)' }, svg);
    lab(X[0] + 14, 20, L.inp + ' 1');
    var exitNo = 0;
    for (var s = 0; s < k; s++) {
      for (var j = 0; j < 2; j++) {
        var x = t[2 * s + j], d, lx, ly;
        if (x < 0) {
          var ex = X[s] + (j ? 22 : -22), ey = 240;
          d = 'M' + (X[s] + (j ? 8 : -8)) + ',' + (Y + R - 3) + ' L' + ex + ',' + (ey - 13);
          sv('path', { d: d, 'class': 'spl-edge', 'marker-end': 'url(#spl-arr)' }, svg);
          sv('rect', { x: ex - 12, y: ey - 12, width: 24, height: 24, rx: 3, 'class': 'spl-exit' }, svg);
          exitNo++;
          var tn = sv('text', { x: ex, y: ey + 4, 'class': 'spl-exitno', 'text-anchor': 'middle' }, svg); tn.textContent = exitNo;
          if (r.v) lab(ex, ey + 30, flowOf(s));
          continue;
        }
        if (x === s) {
          var sz = j ? 48 : 34, sgn = 1;
          d = 'M' + (X[s] - 8) + ',' + (Y - R + 3) + ' C' + (X[s] - sz) + ',' + (Y - R - sz) + ' ' + (X[s] + sz) + ',' + (Y - R - sz) + ' ' + (X[s] + 8) + ',' + (Y - R + 3);
          lx = X[s]; ly = Y - R - sz * 0.75 - 4 * sgn;
        } else {
          var dir = x > s ? 1 : -1, dist = Math.abs(x - s);
          var par = t[2 * s + 1 - j] === x ? (j ? 1.6 : 1) : 1;
          var h = (28 + 22 * dist) * par;
          var x1 = X[s] + dir * R * 0.7, x2 = X[x] - dir * R * 0.7;
          var y1 = Y - dir * R * 0.7, y2 = Y - dir * R * 0.7;
          var cy = Y - dir * h;
          d = 'M' + x1 + ',' + y1 + ' Q' + ((x1 + x2) / 2) + ',' + cy + ' ' + x2 + ',' + y2;
          lx = (x1 + x2) / 2; ly = (y1 + 2 * cy + y2) / 4 + (dir > 0 ? -4 : 14);
        }
        sv('path', { d: d, 'class': 'spl-edge', 'marker-end': 'url(#spl-arr)' }, svg);
        if (r.v) lab(lx, ly, flowOf(s));
      }
    }
    for (s = 0; s < k; s++) {
      var g = sv('g', { 'class': 'spl-node' + (s === sel ? ' spl-on' : '') + (r.indeg[s] > 2 ? ' spl-bad' : ''), tabindex: 0, role: 'button', 'aria-label': L.sel + ' ' + NAMES[s] }, svg);
      sv('circle', { cx: X[s], cy: Y, r: R }, g);
      var tx = sv('text', { x: X[s], y: Y + 5, 'text-anchor': 'middle' }, g); tx.textContent = NAMES[s];
      (function (ss, gg) {
        gg.addEventListener('click', function () { sel = ss; render(); });
        gg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sel = ss; render(); } });
      })(s, g);
    }
    stage.appendChild(svg);
    return r;
  }
  function tname(x) { return x < 0 ? L.exit : NAMES[x]; }
  function render() {
    var r = draw();
    stats.textContent = L.spl + ' ' + k + ' ・ ' + L.ex + ' ' + r.nEx + ' ・ ' + L.st + ': ' + status(r);
    selLab.textContent = L.sel + ': ' + NAMES[sel];
    outB.forEach(function (b, j) {
      b.textContent = L.out + (j + 1) + ' → ' + tname(t[2 * sel + j]);
      b.setAttribute('aria-label', NAMES[sel] + ' ' + L.out + (j + 1) + ' → ' + tname(t[2 * sel + j]));
    });
    bRem.disabled = k <= 1; bAdd.disabled = k >= 6;
  }
  var lastW = 0;
  new ResizeObserver(function () { var w = stage.clientWidth; if (w !== lastW) { lastW = w; draw(); } }).observe(stage);
  render();
})();
