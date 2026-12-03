// ヘビ写真ビューワー：黒マスを塗り、ヘビを1マスずつたどって、黒マスをちょうど全部使えるか判定する。
// 何通りあるかは数えない（答えを示さないため）。
(function () {
  var root = document.getElementById('snake-photo-count-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    black: 'Black', traced: 'Traced', st: 'Status',
    paint: 'Paint mode', trace: 'Trace mode', clearT: 'Clear trace', clearAll: 'Clear all', undo: 'Undo',
    hintP: 'Click cells to make them black or white. Then switch to trace mode.',
    hintT: 'Click black cells in order from tail to head, each next to the previous one.',
    idle: '—', ok: 'all black cells used', part: 'tracing', bad: 'not allowed',
    cell: function (r, c) { return 'row ' + (r + 1) + ', column ' + (c + 1); }
  } : {
    black: '黒マス', traced: 'たどった', st: '状態',
    paint: '塗るモード', trace: 'たどるモード', clearT: 'たどりを消す', clearAll: '全部消す', undo: '1つ戻す',
    hintP: 'マスを押すと黒・白が切り替わります。塗り終えたら、たどるモードへ。',
    hintT: '尾から頭へ、前のマスと上下左右で隣り合う黒マスを順に押します。',
    idle: '—', ok: '黒マスを全部使えた', part: 'たどり中', bad: 'そのマスへは進めない',
    cell: function (r, c) { return (r + 1) + '行' + (c + 1) + '列'; }
  };
  var N = 5;
  var black = [], path = [], mode = 'paint', msg = '';
  for (var i = 0; i < N * N; i++) black.push(false);
  [6, 7, 8, 11, 12, 13].forEach(function (k) { black[k] = true; });

  // 純粋な関数：次に進めるか
  function canStep(blackArr, p, k, n) {
    if (!blackArr[k] || p.indexOf(k) >= 0) return false;
    if (p.length === 0) return true;
    var q = p[p.length - 1];
    var dr = Math.abs(Math.floor(q / n) - Math.floor(k / n)), dc = Math.abs(q % n - k % n);
    return dr + dc === 1;
  }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('spc-root');
  var stats = el('div', 'vw-stats spc-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage spc-stage');
  var board = el('div', 'spc-board'); stage.appendChild(board);
  var hint = el('div', 'vw-hint spc-hint');
  var controls = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  function btn(label, fn) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }
  var modeBtn = el('button', 'vw-btn vw-swap'); modeBtn.type = 'button';
  var s1 = el('span', 'spc-a', T.trace), s2 = el('span', 'spc-b', T.paint);
  modeBtn.appendChild(s1); modeBtn.appendChild(s2);
  modeBtn.addEventListener('click', function () { mode = mode === 'paint' ? 'trace' : 'paint'; msg = ''; render(); });
  row1.appendChild(modeBtn);
  row1.appendChild(btn(T.undo, function () { path.pop(); msg = ''; render(); }));
  row2.appendChild(btn(T.clearT, function () { path = []; msg = ''; render(); }));
  row2.appendChild(btn(T.clearAll, function () { for (var i = 0; i < N * N; i++) black[i] = false; path = []; msg = ''; render(); }));
  controls.appendChild(row1); controls.appendChild(row2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(controls);

  var cells = [];
  for (var k = 0; k < N * N; k++) (function (k) {
    var c = el('button', 'spc-cell'); c.type = 'button';
    c.addEventListener('click', function () { press(k); });
    board.appendChild(c); cells.push(c);
  })(k);
  board.addEventListener('keydown', function (e) {
    var k = cells.indexOf(document.activeElement); if (k < 0) return;
    var m = { ArrowUp: -N, ArrowDown: N, ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (m == null) return;
    var j = k + m; if (j < 0 || j >= N * N || (Math.abs(m) === 1 && Math.floor(j / N) !== Math.floor(k / N))) return;
    e.preventDefault(); cells[j].focus();
  });

  function press(k) {
    if (mode === 'paint') { black[k] = !black[k]; path = []; msg = ''; }
    else if (canStep(black, path, k, N)) { path.push(k); msg = ''; }
    else msg = 'bad';
    render();
  }
  function render() {
    var nb = black.filter(Boolean).length;
    var status = msg === 'bad' ? T.bad : (path.length === 0 ? T.idle : (path.length === nb ? T.ok : T.part));
    stats.textContent = T.black + ' ' + nb + '　' + T.traced + ' ' + path.length + '　' + T.st + ': ' + status;
    hint.textContent = mode === 'paint' ? T.hintP : T.hintT;
    modeBtn.setAttribute('aria-label', mode === 'paint' ? T.trace : T.paint);
    s1.style.visibility = mode === 'paint' ? 'visible' : 'hidden';
    s2.style.visibility = mode === 'paint' ? 'hidden' : 'visible';
    cells.forEach(function (c, k) {
      var idx = path.indexOf(k);
      c.className = 'spc-cell' + (black[k] ? ' spc-black' : '') + (idx >= 0 ? ' spc-on' : '') +
        (idx === path.length - 1 && idx >= 0 ? ' spc-head' : '') + (idx === 0 ? ' spc-tail' : '');
      c.textContent = idx >= 0 ? String(idx + 1) : '';
      c.setAttribute('aria-label', T.cell(Math.floor(k / N), k % N) + (black[k] ? ' ●' : ' ○') + (idx >= 0 ? ' #' + (idx + 1) : ''));
    });
  }
  function size() {
    var w = stage.clientWidth, s = Math.max(160, Math.min(w - 8, 320));
    board.style.width = board.style.height = s + 'px';
    board.style.fontSize = Math.round(s / N / 2.6) + 'px';
  }
  if (window.ResizeObserver) new ResizeObserver(size).observe(stage);
  size(); render();
})();
