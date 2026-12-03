(function () {
  var root = document.getElementById('stick-line-game-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    len: 'Board', turn: 'Turn', mover: 'To move', first: 'First', second: 'Second',
    hint: 'Pick a stick length, then click the leftmost cell where it goes.',
    bad: 'That stick does not fit there (out of board or overlaps).',
    over: function (p) { return 'No place for this turn: ' + p + ' player loses.'; },
    undo: 'Undo', reset: 'Reset', stick: 'Length', cell: 'Cell ', lmin: 'L −', lplus: 'L +'
  } : {
    len: '盤', turn: 'ターン', mover: '手番', first: '先手', second: '後手',
    hint: '棒の長さを選び、棒の左端に置くマスを押します。',
    bad: 'そこには置けません（盤からはみ出すか、重なります）。',
    over: function (p) { return 'このターンに置ける場所がありません：' + p + 'の負けです。'; },
    undo: '一手戻す', reset: '最初から', stick: '長さ', cell: 'マス ', lmin: 'L −', lplus: 'L +'
  };
  // pure core
  function fits(board, s, k) {
    if (s < 0 || s + k > board.length) return false;
    for (var i = s; i < s + k; i++) if (board[i]) return false;
    return true;
  }
  function canMove(board, t) {
    for (var k = t; k <= t + 1; k++) for (var s = 0; s + k <= board.length; s++) if (fits(board, s, k)) return true;
    return false;
  }
  var L = 7, hist = [], pick = 0, msg = '';
  function board() { var b = new Array(L).fill(0); hist.forEach(function (m, i) { for (var j = m.s; j < m.s + m.k; j++) b[j] = i + 1; }); return b; }
  root.className = 'slv';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage slv-stage"></div><div class="vw-hint"></div>' +
    '<div class="vw-controls"><div class="vw-row slv-r1"></div><div class="vw-row slv-r2"></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), hint = root.querySelector('.vw-hint');
  var r1 = root.querySelector('.slv-r1'), r2 = root.querySelector('.slv-r2');
  function btn(row, label, fn) { var b = document.createElement('button'); b.className = 'vw-btn'; b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = fn; row.appendChild(b); return b; }
  var kb = [btn(r1, '', function () { pick = 0; msg = ''; render(); }), btn(r1, '', function () { pick = 1; msg = ''; render(); })];
  btn(r1, T.undo, function () { hist.pop(); msg = ''; render(); });
  btn(r2, T.lmin, function () { if (L > 1) { L--; hist = []; msg = ''; render(); } });
  btn(r2, T.lplus, function () { if (L < 30) { L++; hist = []; msg = ''; render(); } });
  btn(r2, T.reset, function () { hist = []; pick = 0; msg = ''; render(); });
  function render() {
    var b = board(), t = hist.length + 1, p = t % 2 ? T.first : T.second, k = t + pick;
    var end = !canMove(b, t);
    stats.textContent = T.len + ' L=' + L + ' ・ ' + T.turn + ' ' + t + ' ・ ' + T.mover + ': ' + p;
    kb[0].textContent = T.stick + ' ' + t; kb[1].textContent = T.stick + ' ' + (t + 1);
    kb.forEach(function (x, i) { x.setAttribute('aria-pressed', String(pick === i)); x.classList.toggle('slv-on', pick === i); x.disabled = end; });
    hint.textContent = end ? T.over(p) : (msg || T.hint);
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'slv-board';
    var w = stage.clientWidth || 400, cw = Math.max(8, Math.floor((w - 4) / L));
    row.style.width = (cw * L) + 'px';
    b.forEach(function (v, i) {
      var c = document.createElement('button'); c.type = 'button'; c.className = 'slv-cell' + (v ? ' slv-used slv-c' + (v % 2) : '');
      c.style.width = cw + 'px'; c.textContent = v || '';
      c.setAttribute('aria-label', T.cell + (i + 1) + (v ? ' (' + v + ')' : ''));
      c.onclick = function () { if (end) return; if (fits(b, i, k)) { hist.push({ s: i, k: k }); pick = 0; msg = ''; } else msg = T.bad; render(); };
      row.appendChild(c);
    });
    stage.appendChild(row);
  }
  new ResizeObserver(render).observe(stage);
  render();
})();
