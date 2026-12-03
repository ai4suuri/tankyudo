/* Coin stacking viewer. Core: hxPlace (pure). Checked against verify.py (python) by
   replaying random games in node: identical board states. */
(function () {
  var root = document.getElementById('coin-stack-rows-viewer');
  if (!root) return;
  var T = 3;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var S = ja ? {
    step: '置いた数', next: '次', status: '状態', play: 'プレイ中', ok: '成功', ng: '失敗（空きなし）',
    hint: 'マスを押すと次のコインを置きます。並びのコインを押すと色が変わります（置く前だけ）。',
    rows1: '1行', rows2: '2行', cols: '列', len: '長さ', rand: '並びを変える', reset: 'やり直す', undo: '一手戻す',
    red: '赤', blue: '青', empty: '空', cell: 'マス', h: '高さ'
  } : {
    step: 'Placed', next: 'Next', status: 'Status', play: 'playing', ok: 'success', ng: 'fail (no empty cell)',
    hint: 'Click a cell to place the next coin. Click a coin in the sequence to flip its color (before placing).',
    rows1: '1 row', rows2: '2 rows', cols: 'cols', len: 'length', rand: 'New sequence', reset: 'Reset', undo: 'Undo',
    red: 'red', blue: 'blue', empty: 'empty', cell: 'cell', h: 'height'
  };
  function neighbors(r, m, k) {
    var i = Math.floor(k / m), j = k % m, out = [];
    if (i > 0) out.push(k - m); if (i < r - 1) out.push(k + m);
    if (j > 0) out.push(k - 1); if (j < m - 1) out.push(k + 1);
    return out;
  }
  function hxPlace(board, r, m, k, c, t) {
    var b = board.slice(), h = 1;
    neighbors(r, m, k).forEach(function (u) { if (b[u] && b[u].c === c) { h += b[u].h; b[u] = null; } });
    b[k] = h >= t ? null : { c: c, h: h };
    return b;
  }
  var st = { r: 1, m: 3, L: 8, seq: [], hist: [] };
  function randSeq() { st.seq = []; for (var i = 0; i < st.L; i++) st.seq.push(Math.random() < 0.5 ? 'R' : 'B'); }
  function fresh() { st.hist = [new Array(st.r * st.m).fill(null)]; }
  randSeq(); fresh();

  root.className += ' hx-root';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage hx-stage"><div class="hx-seq"></div><div class="hx-board"></div></div>' +
    '<div class="vw-hint"></div><div class="vw-controls"><div class="vw-row hx-r1"></div><div class="vw-row hx-r2"></div></div>';
  var stats = root.querySelector('.vw-stats'), seqEl = root.querySelector('.hx-seq'), boardEl = root.querySelector('.hx-board');
  var stage = root.querySelector('.vw-stage');
  root.querySelector('.vw-hint').textContent = S.hint;
  function btn(row, label, fn) {
    var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label; b.setAttribute('aria-label', label);
    b.addEventListener('click', fn); root.querySelector(row).appendChild(b); return b;
  }
  var b1 = btn('.hx-r1', S.rows1, function () { st.r = 1; fresh(); render(); });
  var b2 = btn('.hx-r1', S.rows2, function () { st.r = 2; fresh(); render(); });
  btn('.hx-r1', S.cols + ' −', function () { if (st.m > 2) { st.m--; fresh(); render(); } });
  btn('.hx-r1', S.cols + ' +', function () { if (st.m < 6) { st.m++; fresh(); render(); } });
  btn('.hx-r2', S.len + ' −', function () { if (st.L > 2) { st.L--; st.seq.pop(); fresh(); render(); } });
  btn('.hx-r2', S.len + ' +', function () { if (st.L < 16) { st.L++; st.seq.push(Math.random() < 0.5 ? 'R' : 'B'); fresh(); render(); } });
  btn('.hx-r2', S.rand, function () { randSeq(); fresh(); render(); });
  btn('.hx-r2', S.undo, function () { if (st.hist.length > 1) { st.hist.pop(); render(); } });
  btn('.hx-r2', S.reset, function () { fresh(); render(); });

  function render() {
    var n = st.hist.length - 1, board = st.hist[n], hasEmpty = board.some(function (x) { return !x; });
    var status = n >= st.L ? S.ok : (hasEmpty ? S.play : S.ng);
    var nx = n < st.L ? (st.seq[n] === 'R' ? S.red : S.blue) : '—';
    stats.textContent = S.step + ' ' + n + '/' + st.L + ' · ' + S.next + ': ' + nx + ' · t = ' + T + ' · ' + S.status + ': ' + status;
    b1.classList.toggle('hx-on', st.r === 1); b2.classList.toggle('hx-on', st.r === 2);
    seqEl.innerHTML = '';
    st.seq.forEach(function (c, i) {
      var d = document.createElement('button');
      d.className = 'hx-chip hx-' + c + (i < n ? ' hx-used' : '') + (i === n ? ' hx-cur' : '');
      d.setAttribute('aria-label', (i + 1) + ': ' + (c === 'R' ? S.red : S.blue));
      d.addEventListener('click', function () { if (n === 0) { st.seq[i] = c === 'R' ? 'B' : 'R'; render(); } });
      seqEl.appendChild(d);
    });
    var W = stage.clientWidth - 16, H = stage.clientHeight - 60;
    var size = Math.max(28, Math.min(80, Math.floor(W / st.m) - 6, Math.floor(H / 2) - 6));
    boardEl.style.gridTemplateColumns = 'repeat(' + st.m + ',' + size + 'px)';
    boardEl.innerHTML = '';
    board.forEach(function (x, k) {
      var d = document.createElement('button');
      d.className = 'hx-cell' + (x ? ' hx-' + x.c : '');
      d.style.width = d.style.height = size + 'px';
      d.textContent = x ? x.h : '';
      d.setAttribute('aria-label', S.cell + ' ' + (k + 1) + ': ' + (x ? (x.c === 'R' ? S.red : S.blue) + ' ' + S.h + ' ' + x.h : S.empty));
      d.addEventListener('click', function () {
        if (n >= st.L || x) return;
        st.hist.push(hxPlace(board, st.r, st.m, k, st.seq[n], T)); render();
      });
      boardEl.appendChild(d);
    });
  }
  new ResizeObserver(render).observe(stage);
  render();
  window.hxPlace = window.hxPlace || hxPlace;
})();
