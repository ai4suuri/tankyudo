(function () {
  'use strict';
  // 中核の判定：edges は "r,c,h"（h=1 で右へ、0 で下へ）の集合
  function edgeList(m, n) {
    var L = [];
    for (var r = 0; r < m; r++) for (var c = 0; c < n; c++) {
      if (c + 1 < n) L.push([r, c, 1]);
      if (r + 1 < m) L.push([r, c, 0]);
    }
    return L;
  }
  function ends(e) { return [[e[0], e[1]], e[2] ? [e[0], e[1] + 1] : [e[0] + 1, e[1]]]; }
  function analyze(m, n, sel) {
    var deg = [], adj = [], k = 0;
    for (var i = 0; i < m * n; i++) { deg.push(0); adj.push([]); }
    sel.forEach(function (e) {
      var p = ends(e), a = p[0][0] * n + p[0][1], b = p[1][0] * n + p[1][1];
      deg[a]++; deg[b]++; adj[a].push(b); adj[b].push(a); k++;
    });
    var two = deg.filter(function (d) { return d === 2; }).length;
    var full = false;
    if (two === m * n && k === m * n) {
      var seen = [true], st = [0], cnt = 1;
      for (var j = 1; j < m * n; j++) seen.push(false);
      while (st.length) { var v = st.pop(); adj[v].forEach(function (w) { if (!seen[w]) { seen[w] = true; cnt++; st.push(w); } }); }
      full = cnt === m * n;
    }
    return { edges: k, two: two, deg: deg, full: full };
  }
  if (typeof module !== 'undefined') { module.exports = { edgeList: edgeList, analyze: analyze }; return; }

  var root = document.getElementById('hamilton-loop-grid-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var T = ja ? {
    lines: '線', cells: '線2本のマス', ok: '全マス周回', yes: 'できた', no: 'まだ',
    hint: 'マスの間の点線を押すと線を引き、もう一度押すと消します。どのマスも線は2本までです。',
    over: 'そのマスにはもう線が2本あります。', rows: '行', cols: '列', clear: '全部消す',
    edge: function (a, b) { return 'マス' + a + 'とマス' + b + 'の間の線'; }
  } : {
    lines: 'Lines', cells: 'Cells with 2 lines', ok: 'Full loop', yes: 'yes', no: 'not yet',
    hint: 'Press a dotted gap between cells to draw a line; press again to erase. Each cell takes at most 2 lines.',
    over: 'That cell already has 2 lines.', rows: 'Rows', cols: 'Columns', clear: 'Clear all',
    edge: function (a, b) { return 'Line between cell ' + a + ' and cell ' + b; }
  };
  var m = 3, n = 4, sel = {}, msg = '';
  root.classList.add('hc-root');
  root.innerHTML = '<div class="vw-stats hc-stats" aria-live="polite"></div><div class="vw-stage hc-stage"></div>' +
    '<div class="vw-hint hc-hint"></div><div class="vw-controls"><div class="vw-row hc-row-size"></div><div class="vw-row hc-row-act"></div></div>';
  var stats = root.querySelector('.hc-stats'), stage = root.querySelector('.hc-stage'), hint = root.querySelector('.hc-hint');
  function btn(label, aria, fn) { var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label; b.setAttribute('aria-label', aria); b.onclick = fn; return b; }
  var sizeRow = root.querySelector('.hc-row-size');
  var rl = document.createElement('span'), cl = document.createElement('span');
  rl.className = cl.className = 'hc-lab';
  sizeRow.append(btn('−', T.rows + ' −', function () { if (m > 2) { m--; sel = {}; msg = ''; render(); } }), rl,
    btn('+', T.rows + ' +', function () { if (m < 6) { m++; sel = {}; msg = ''; render(); } }),
    btn('−', T.cols + ' −', function () { if (n > 2) { n--; sel = {}; msg = ''; render(); } }), cl,
    btn('+', T.cols + ' +', function () { if (n < 6) { n++; sel = {}; msg = ''; render(); } }));
  root.querySelector('.hc-row-act').append(btn(T.clear, T.clear, function () { sel = {}; msg = ''; render(); }));
  var NS = 'http://www.w3.org/2000/svg';
  function el(t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function cur() { return edgeList(m, n).filter(function (e) { return sel[e.join(',')]; }); }
  function toggle(e) {
    var key = e.join(',');
    if (sel[key]) { delete sel[key]; msg = ''; }
    else {
      var a = analyze(m, n, cur()), p = ends(e);
      if (a.deg[p[0][0] * n + p[0][1]] >= 2 || a.deg[p[1][0] * n + p[1][1]] >= 2) { msg = T.over; }
      else { sel[key] = 1; msg = ''; }
    }
    render(key);
  }
  function render(focusKey) {
    rl.textContent = T.rows + ' ' + m; cl.textContent = T.cols + ' ' + n;
    var a = analyze(m, n, cur());
    stats.textContent = T.lines + ' ' + a.edges + ' ／ ' + T.cells + ' ' + a.two + '/' + (m * n) + ' ／ ' + T.ok + ': ' + (a.full ? T.yes : T.no);
    hint.textContent = msg || T.hint;
    var W = stage.clientWidth || 300, H = stage.clientHeight || 260;
    var s = Math.min(W / (6 + 0.4), H / (6 + 0.4)), ox = (W - s * n) / 2, oy = (H - s * m) / 2;
    stage.innerHTML = '';
    var svg = el('svg', { width: W, height: H, class: 'hc-svg' });
    for (var r = 0; r < m; r++) for (var c = 0; c < n; c++) {
      svg.appendChild(el('rect', { x: ox + c * s + 2, y: oy + r * s + 2, width: s - 4, height: s - 4, rx: 4, class: 'hc-cell' + (a.deg[r * n + c] === 2 ? ' hc-done' : '') }));
    }
    edgeList(m, n).forEach(function (e) {
      var p = ends(e), key = e.join(',');
      var x1 = ox + (p[0][1] + 0.5) * s, y1 = oy + (p[0][0] + 0.5) * s, x2 = ox + (p[1][1] + 0.5) * s, y2 = oy + (p[1][0] + 0.5) * s;
      var g = el('g', { class: 'hc-edge' + (sel[key] ? ' hc-on' : ''), tabindex: 0, role: 'button',
        'aria-pressed': sel[key] ? 'true' : 'false', 'data-k': key,
        'aria-label': T.edge((p[0][0] + 1) + '-' + (p[0][1] + 1), (p[1][0] + 1) + '-' + (p[1][1] + 1)) });
      var hw = s * 0.22;
      g.appendChild(el('rect', { x: Math.min(x1, x2) - hw, y: Math.min(y1, y2) - hw, width: Math.abs(x2 - x1) + 2 * hw, height: Math.abs(y2 - y1) + 2 * hw, class: 'hc-hit' }));
      g.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: 'hc-line' }));
      g.onclick = function () { toggle(e); };
      g.onkeydown = function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(e); } };
      svg.appendChild(g);
    });
    stage.appendChild(svg);
    if (focusKey) { var f = svg.querySelector('[data-k="' + focusKey + '"]'); if (f) f.focus(); }
  }
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
