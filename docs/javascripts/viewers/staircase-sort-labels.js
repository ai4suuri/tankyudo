(function () {
  var root = document.getElementById('staircase-sort-labels-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    size: 'Size n', placed: 'Placed', bad: 'Broken', ok: 'All labels satisfied',
    hint: 'Click a label to flip A/D. Click an empty cell to write the next number; click a number to erase it.',
    minus: 'Smaller board', plus: 'Larger board', clear: 'Erase all', reset: 'Reset labels',
    row: 'Row ', col: 'Column ', cell: 'Cell row {r} column {c}', empty: 'empty'
  } : {
    size: '大きさ n', placed: '書いた数', bad: '破れている所', ok: 'すべての札を満たす',
    hint: '札を押すと A/D が入れ替わります。空のマスを押すと次の数を書き、数を押すと消します。',
    minus: '盤を小さく', plus: '盤を大きく', clear: '数を全部消す', reset: '札を戻す',
    row: '段 ', col: '列 ', cell: '{r}段目 {c}列目のマス', empty: '空'
  };

  // pure: list of violated adjacent pairs on a staircase board
  function violations(n, r, c, v) {
    var bad = [];
    for (var i = 0; i < n; i++) for (var j = 0; j + 1 < n - i; j++) {
      var a = v[i][j], b = v[i][j + 1];
      if (a && b && ((r[i] === 'A') !== (a < b))) bad.push([[i, j], [i, j + 1]]);
    }
    for (var j2 = 0; j2 < n; j2++) for (var i2 = 0; i2 + 1 < n - j2; i2++) {
      var p = v[i2][j2], q = v[i2 + 1][j2];
      if (p && q && ((c[j2] === 'A') !== (p < q))) bad.push([[i2, j2], [i2 + 1, j2]]);
    }
    return bad;
  }

  var n = 3, r, c, v;
  function fresh() { r = []; c = []; v = []; for (var i = 0; i < n; i++) { r.push('A'); c.push('A'); v.push(new Array(n).fill(0)); } }
  function clearNums() { v = []; for (var i = 0; i < n; i++) v.push(new Array(n).fill(0)); }
  fresh();

  root.classList.add('sl-root');
  root.innerHTML = '<div class="vw-stats sl-stats" aria-live="polite"></div><div class="vw-stage sl-stage"></div>' +
    '<div class="vw-hint sl-hint"></div><div class="vw-controls"><div class="vw-row"></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage');
  root.querySelector('.vw-hint').textContent = T.hint;
  var row = root.querySelector('.vw-row');
  function btn(label, aria, fn) { var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label; b.setAttribute('aria-label', aria); b.onclick = fn; row.appendChild(b); return b; }
  btn('n −', T.minus, function () { if (n > 2) { n--; fresh(); draw(); } });
  btn('n +', T.plus, function () { if (n < 5) { n++; fresh(); draw(); } });
  btn(T.clear, T.clear, function () { clearNums(); draw(); });
  btn(T.reset, T.reset, function () { fresh(); draw(); });

  function used() { var s = {}; for (var i = 0; i < n; i++) for (var j = 0; j < n - i; j++) if (v[i][j]) s[v[i][j]] = 1; return s; }
  function nextNum() { var s = used(), k = 1; while (s[k]) k++; return k; }

  function draw() {
    var N = n * (n + 1) / 2, s = used(), k = Object.keys(s).length;
    var bad = violations(n, r, c, v), badSet = {};
    bad.forEach(function (e) { e.forEach(function (p) { badSet[p[0] + ',' + p[1]] = 1; }); });
    var msg = T.size + ' ' + n + ' ・ ' + T.placed + ' ' + k + '/' + N + ' ・ ' + T.bad + ' ' + bad.length;
    if (k === N && bad.length === 0) msg += ' ・ ' + T.ok;
    stats.textContent = msg;
    var W = stage.clientWidth || 400, H = stage.clientHeight || 340;
    var sz = Math.floor(Math.min((W - 8) / (6 + 1), (H - 8) / (6 + 1)));
    stage.innerHTML = '';
    var box = document.createElement('div'); box.className = 'sl-box';
    box.style.width = (sz * 6) + 'px'; box.style.height = (sz * 6) + 'px';
    box.style.fontSize = Math.max(11, Math.floor(sz * 0.38)) + 'px';
    stage.appendChild(box);
    function place(el, x, y) { el.style.left = x * sz + 'px'; el.style.top = y * sz + 'px'; el.style.width = (sz - 4) + 'px'; el.style.height = (sz - 4) + 'px'; box.appendChild(el); }
    for (var i = 0; i < n; i++) (function (i) {
      var b = document.createElement('button'); b.className = 'sl-lab ' + (r[i] === 'A' ? 'sl-a' : 'sl-d');
      b.textContent = r[i] + (en ? '→' : '→'); b.textContent = r[i];
      b.setAttribute('aria-label', T.row + (i + 1) + ': ' + r[i]);
      b.onclick = function () { r[i] = r[i] === 'A' ? 'D' : 'A'; draw(); };
      place(b, 0, i + 1);
    })(i);
    for (var j = 0; j < n; j++) (function (j) {
      var b = document.createElement('button'); b.className = 'sl-lab ' + (c[j] === 'A' ? 'sl-a' : 'sl-d');
      b.textContent = c[j];
      b.setAttribute('aria-label', T.col + (j + 1) + ': ' + c[j]);
      b.onclick = function () { c[j] = c[j] === 'A' ? 'D' : 'A'; draw(); };
      place(b, j + 1, 0);
    })(j);
    for (var i3 = 0; i3 < n; i3++) for (var j3 = 0; j3 < n - i3; j3++) (function (i, j) {
      var b = document.createElement('button'); b.className = 'sl-cell' + (badSet[i + ',' + j] ? ' sl-bad' : '');
      b.textContent = v[i][j] || '';
      b.setAttribute('aria-label', T.cell.replace('{r}', i + 1).replace('{c}', j + 1) + ': ' + (v[i][j] || T.empty));
      b.onclick = function () { if (v[i][j]) v[i][j] = 0; else { var m = nextNum(); if (m <= N) v[i][j] = m; } draw(); };
      place(b, j + 1, i + 1);
    })(i3, j3);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(stage);
  draw();
})();
