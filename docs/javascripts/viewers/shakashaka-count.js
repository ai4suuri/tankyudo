/* Viewer: triangle-painted board, white regions and rectangle check.
   Core (skRegions) cross-checked against an independent convex-hull checker
   (check.js) on all boards of size 2x3 and 3x3: identical verdicts. */
(function () {
  // cell types: 0 white, 1..4 black half at top-left, top-right, bottom-right, bottom-left
  // quarters: 0 N, 1 E, 2 S, 3 W
  var BLACKQ = [[], [0, 3], [0, 1], [1, 2], [2, 3]];
  function skRegions(g, m, n) {
    function white(r, c, q) { return BLACKQ[g[r * n + c]].indexOf(q) < 0; }
    var lab = new Array(m * n * 4).fill(-1), res = [];
    for (var s = 0; s < m * n * 4; s++) {
      var r0 = Math.floor(s / (4 * n)), c0 = Math.floor(s / 4) % n;
      if (lab[s] >= 0 || !white(r0, c0, s % 4)) continue;
      var id = res.length, st = [s], tr = [];
      lab[s] = id;
      // bounding boxes in (x,y) and in (x+y, x-y); units: half cells
      var b = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9, 1e9, -1e9];
      while (st.length) {
        var t = st.pop(), r = Math.floor(t / (4 * n)), c = Math.floor(t / 4) % n, q = t % 4;
        tr.push(t);
        var x = 2 * c, y = 2 * r;
        var pts = [[x + 1, y + 1], [[x, y], [x + 2, y], [x + 2, y + 2], [x, y + 2]][q], [[x + 2, y], [x + 2, y + 2], [x, y + 2], [x, y]][q]];
        pts.forEach(function (p) {
          b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]);
          b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]);
          b[4] = Math.min(b[4], p[0] + p[1]); b[5] = Math.max(b[5], p[0] + p[1]);
          b[6] = Math.min(b[6], p[0] - p[1]); b[7] = Math.max(b[7], p[0] - p[1]);
        });
        var nb = [[r, c, (q + 1) % 4], [r, c, (q + 3) % 4]];
        if (q === 0) nb.push([r - 1, c, 2]); if (q === 2) nb.push([r + 1, c, 0]);
        if (q === 1) nb.push([r, c + 1, 3]); if (q === 3) nb.push([r, c - 1, 1]);
        nb.forEach(function (v) {
          if (v[0] < 0 || v[1] < 0 || v[0] >= m || v[1] >= n || !white(v[0], v[1], v[2])) return;
          var k = (v[0] * n + v[1]) * 4 + v[2];
          if (lab[k] < 0) { lab[k] = id; st.push(k); }
        });
      }
      // each quarter triangle has area 1 (half-cell units squared)
      var area = tr.length;
      var rect = area === (b[1] - b[0]) * (b[3] - b[2]) || 2 * area === (b[5] - b[4]) * (b[7] - b[6]);
      res.push({ tris: tr, rect: rect });
    }
    return res;
  }
  // SVG drawing shared with the demo
  function skDraw(svg, g, m, n, opt) {
    opt = opt || {};
    var NS = 'http://www.w3.org/2000/svg';
    var W = svg.clientWidth || 300, H = svg.clientHeight || 300;
    var cs = Math.floor(Math.min((W - 8) / n, (H - 8) / m));
    var ox = (W - cs * n) / 2, oy = (H - cs * m) / 2;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var R = skRegions(g, m, n), rid = {};
    R.forEach(function (rg, i) { rg.tris.forEach(function (t) { rid[t] = i; }); });
    function el(tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    el('rect', { x: ox - 3, y: oy - 3, width: cs * n + 6, height: cs * m + 6, 'class': 'sk-wall' });
    for (var r = 0; r < m; r++) for (var c = 0; c < n; c++) {
      var x = ox + c * cs, y = oy + r * cs, P = [[x, y], [x + cs, y], [x + cs, y + cs], [x, y + cs]], C = [x + cs / 2, y + cs / 2];
      for (var q = 0; q < 4; q++) {
        var t = (r * n + c) * 4 + q, pts = [C, P[q], P[(q + 1) % 4]];
        var cls = 'sk-q';
        if (BLACKQ[g[r * n + c]].indexOf(q) >= 0) cls += ' sk-black';
        else if (opt.mark && !R[rid[t]].rect) cls += ' sk-bad';
        else if (opt.focus != null && rid[t] === opt.focus(R, rid)) cls += ' sk-focus';
        el('polygon', { points: pts.map(function (p) { return p.join(','); }).join(' '), 'class': cls });
      }
      var cell = el('rect', { x: x, y: y, width: cs, height: cs, 'class': 'sk-cell' });
      if (opt.onCell) opt.onCell(cell, r, c);
    }
    return R;
  }
  window.skShaka = { regions: skRegions, draw: skDraw };

  var root = document.getElementById('shakashaka-count-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    size: 'Board', reg: 'White regions', rect: 'Rectangles', ok: 'Valid', yes: 'yes', no: 'no',
    hint: 'Click a cell to cycle: white → black half at top-left, top-right, bottom-right, bottom-left. Non-rectangular regions are tinted.',
    rows: 'Rows', cols: 'Columns', clear: 'Clear', cell: 'Cell row ', col: ' column '
  } : {
    size: '盤', reg: '白い領域', rect: '長方形', ok: '正しい', yes: 'はい', no: 'いいえ',
    hint: 'マスを押すと 白→黒が左上→右上→右下→左下 と変わります。長方形でない白い領域に色が付きます。',
    rows: '行', cols: '列', clear: '全部白に', cell: 'マス ', col: '行 '
  };
  var m = 2, n = 3, g = new Array(25).fill(0);
  function mk(tag, cls, par) { var e = document.createElement(tag); if (cls) e.className = cls; if (par) par.appendChild(e); return e; }
  root.classList.add('sk-viewer');
  var stats = mk('div', 'vw-stats', root); stats.setAttribute('aria-live', 'polite');
  var stage = mk('div', 'vw-stage sk-stage', root);
  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'sk-svg'); stage.appendChild(svg);
  var hint = mk('div', 'vw-hint', root); hint.textContent = T.hint;
  var ctr = mk('div', 'vw-controls', root);
  function stepper(label, get, set) {
    var row = mk('div', 'vw-row', ctr); mk('span', 'sk-lab', row).textContent = label;
    var minus = mk('button', 'vw-btn', row); minus.textContent = '−'; minus.setAttribute('aria-label', label + ' −1');
    var val = mk('span', 'sk-val', row);
    var plus = mk('button', 'vw-btn', row); plus.textContent = '+'; plus.setAttribute('aria-label', label + ' +1');
    minus.onclick = function () { set(Math.max(1, get() - 1)); };
    plus.onclick = function () { set(Math.min(5, get() + 1)); };
    return val;
  }
  var row0 = mk('div', 'vw-row', ctr);
  var vr = stepper(T.rows, function () { return m; }, function (v) { resize(v, n); });
  var vc = stepper(T.cols, function () { return n; }, function (v) { resize(m, v); });
  ctr.appendChild(row0);
  var clr = mk('button', 'vw-btn', row0); clr.textContent = T.clear; clr.setAttribute('aria-label', T.clear);
  clr.onclick = function () { g.fill(0); render(); };
  function resize(a, b) {
    var ng = new Array(25).fill(0);
    for (var r = 0; r < Math.min(a, m); r++) for (var c = 0; c < Math.min(b, n); c++) ng[r * b + c] = g[r * n + c];
    m = a; n = b; g = ng; render();
  }
  function render(focusKey) {
    vr.textContent = m; vc.textContent = n;
    var R = skDraw(svg, g, m, n, {
      mark: true, onCell: function (cell, r, c) {
        cell.setAttribute('tabindex', '0'); cell.setAttribute('role', 'button');
        cell.setAttribute('aria-label', T.cell + (r + 1) + T.col + (c + 1) + (en ? '' : '列'));
        cell.dataset.k = r * n + c;
        function hit() { g[r * n + c] = (g[r * n + c] + 1) % 5; render(r * n + c); }
        cell.addEventListener('click', hit);
        cell.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } });
      }
    });
    if (focusKey != null) { var f = svg.querySelector('[data-k="' + focusKey + '"]'); if (f) f.focus(); }
    var k = R.filter(function (x) { return x.rect; }).length;
    stats.textContent = T.size + ' ' + m + '×' + n + ' ・ ' + T.reg + ' ' + R.length + ' ・ ' + T.rect + ' ' + k + ' ・ ' + T.ok + ': ' + (k === R.length ? T.yes : T.no);
  }
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
