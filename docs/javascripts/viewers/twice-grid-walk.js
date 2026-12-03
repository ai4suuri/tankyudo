// Viewer for twice-grid-walk. Core: legalMoves(m,n,cap,pos,cnt) is pure.
// Checked against verify.py: from the start on 2x2 (cap 2) A has moves to cells 1 and 2.
(function () {
  var root = document.getElementById('twice-grid-walk-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    turn: '手番', moves: '手数', state: '状態', A: 'Aさん', B: 'Bさん', play: '進行中',
    lose: function (p) { return p + 'は動けません（負け）'; },
    hint: '光っているマスを押すとコマが動きます。数字は入った回数です。',
    rows: '行', cols: '列', cap: '上限', undo: '1手戻す', reset: 'やり直す',
    cell: function (r, c, k) { return (r + 1) + '行' + (c + 1) + '列、入った回数' + k; }
  } : {
    turn: 'Turn', moves: 'Moves', state: 'State', A: 'A', B: 'B', play: 'playing',
    lose: function (p) { return p + ' cannot move (loses)'; },
    hint: 'Click a highlighted cell to move the token. Numbers are entry counts.',
    rows: 'Rows', cols: 'Cols', cap: 'Limit', undo: 'Undo', reset: 'Reset',
    cell: function (r, c, k) { return 'row ' + (r + 1) + ' col ' + (c + 1) + ', count ' + k; }
  };
  function legalMoves(m, n, cap, pos, cnt) {
    var r = Math.floor(pos / n), c = pos % n, out = [];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var a = r + d[0], b = c + d[1];
      if (a >= 0 && a < m && b >= 0 && b < n && cnt[a * n + b] < cap) out.push(a * n + b);
    });
    return out;
  }
  var m = 2, n = 3, cap = 2, hist;
  function reset() { var cnt = []; for (var i = 0; i < m * n; i++) cnt.push(0); cnt[0] = 1; hist = [{ pos: 0, cnt: cnt }]; }
  reset();
  function el(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('tgw');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage tgw-stage');
  var hint = el('div', 'vw-hint', T.hint);
  var ctr = el('div', 'vw-controls');
  root.append(stats, stage, hint, ctr);
  function stepper(label, get, set, lo, hi) {
    var w = el('span', 'tgw-step'); w.append(el('span', null, label + ' '));
    var minus = el('button', 'vw-btn', '−'), val = el('span', 'tgw-val'), plus = el('button', 'vw-btn', '+');
    minus.setAttribute('aria-label', label + ' −'); plus.setAttribute('aria-label', label + ' +');
    minus.onclick = function () { if (get() > lo) { set(get() - 1); reset(); render(); } };
    plus.onclick = function () { if (get() < hi) { set(get() + 1); reset(); render(); } };
    w.append(minus, val, plus); w.upd = function () { val.textContent = get(); }; return w;
  }
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  var sm = stepper(T.rows, function () { return m; }, function (v) { m = v; }, 1, 5);
  var sn = stepper(T.cols, function () { return n; }, function (v) { n = v; }, 1, 6);
  var sc = stepper(T.cap, function () { return cap; }, function (v) { cap = v; }, 1, 3);
  r1.append(sm, sn, sc);
  var bu = el('button', 'vw-btn', T.undo), br = el('button', 'vw-btn', T.reset);
  bu.onclick = function () { if (hist.length > 1) { hist.pop(); render(); } };
  br.onclick = function () { reset(); render(); };
  r2.append(bu, br); ctr.append(r1, r2);
  function render() {
    [sm, sn, sc].forEach(function (s) { s.upd(); });
    var s = hist[hist.length - 1], mv = legalMoves(m, n, cap, s.pos, s.cnt);
    var who = (hist.length - 1) % 2 === 0 ? T.A : T.B;
    stats.textContent = T.turn + ': ' + who + '　' + T.moves + ': ' + (hist.length - 1) + '　' + T.state + ': ' + (mv.length ? T.play : T.lose(who));
    var W = stage.clientWidth || 400, H = stage.clientHeight || 260;
    var sz = Math.max(24, Math.min(64, Math.floor(Math.min((W - 8) / n, (H - 8) / m))));
    stage.innerHTML = '';
    var g = el('div', 'tgw-grid'); g.style.gridTemplateColumns = 'repeat(' + n + ',' + sz + 'px)'; g.style.gridAutoRows = sz + 'px';
    for (var i = 0; i < m * n; i++) {
      (function (i) {
        var b = el('button', 'tgw-cell');
        var k = s.cnt[i];
        b.classList.add('tgw-k' + Math.min(k, 3));
        if (k >= cap) b.classList.add('tgw-full');
        b.textContent = i === s.pos ? '●' : (k ? k : '');
        if (i === s.pos) b.classList.add('tgw-here');
        var ok = mv.indexOf(i) >= 0;
        if (ok) b.classList.add('tgw-legal'); else b.tabIndex = -1;
        b.setAttribute('aria-label', T.cell(Math.floor(i / n), i % n, k));
        b.onclick = function () {
          if (!ok) return; var c = s.cnt.slice(); c[i]++; hist.push({ pos: i, cnt: c }); render();
          var f = stage.querySelector('.tgw-legal'); if (f) f.focus();
        };
        g.appendChild(b);
      })(i);
    }
    stage.appendChild(g);
  }
  new ResizeObserver(render).observe(stage);
  render();
})();
