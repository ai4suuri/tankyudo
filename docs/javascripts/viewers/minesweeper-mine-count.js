(function () {
  // 盤は R=4 行 C=6 列で固定。cell: -1=伏せ, 0..8=開いた数
  var R = 4, C = 6;
  function badClues(board, mines) {
    var bad = [];
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
      var v = board[r * C + c];
      if (v < 0) continue;
      var k = 0;
      for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
        var rr = r + dr, cc = c + dc;
        if ((dr || dc) && rr >= 0 && rr < R && cc >= 0 && cc < C && board[rr * C + cc] < 0 && mines[rr * C + cc]) k++;
      }
      if (k !== v) bad.push(r * C + c);
    }
    return bad;
  }
  if (typeof module !== 'undefined') { module.exports = { badClues: badClues, R: R, C: C }; return; }
  var root = document.getElementById('minesweeper-mine-count-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en ? {
    bad: 'Wrong numbers', ok: 'All correct', found: 'Placements recorded',
    yes: 'yes', no: 'no',
    hintEdit: 'Edit: click a cell to cycle covered → 0 → … → 8 → covered.',
    hintMine: 'Mines: click a covered cell to place or remove a mine. Red numbers are wrong.',
    edit: 'Edit board', mine: 'Place mines', rec: 'Record placement', clear: 'Remove mines',
    reset: 'Example 1,1,1', blank: 'Clear board', cell: 'row %r column %c', covered: 'covered', mineL: 'mine'
  } : {
    bad: '合わない数', ok: 'すべて正しい', found: '記録した置き方',
    yes: 'はい', no: 'いいえ',
    hintEdit: '盤を作る：マスを押すと 伏せ → 0 → … → 8 → 伏せ と変わります。',
    hintMine: '地雷を置く：伏せたマスを押すと地雷を置く・外す。赤い数は合っていません。',
    edit: '盤を作る', mine: '地雷を置く', rec: '置き方を記録', clear: '地雷を外す',
    reset: '例 1,1,1', blank: '盤を消す', cell: '%r行%c列', covered: '伏せ', mineL: '地雷'
  };
  var board, mines, found, mode = 'mine';
  function example() {
    board = []; for (var i = 0; i < R * C; i++) board.push(-1);
    board[0] = 1; board[1] = 1; board[2] = 1;
    mines = board.map(function () { return 0; }); found = {};
  }
  example();
  function el(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage msc-stage');
  var hint = el('div', 'vw-hint');
  var controls = el('div', 'vw-controls');
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(controls);
  var grid = el('div', 'msc-grid'); stage.appendChild(grid);
  var cells = [];
  for (var i = 0; i < R * C; i++) (function (i) {
    var b = el('button', 'msc-cell'); b.type = 'button';
    b.addEventListener('click', function () { press(i); });
    grid.appendChild(b); cells.push(b);
  })(i);
  function btn(label, f) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.addEventListener('click', f); return b; }
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  var bEdit = btn(T.edit, function () { mode = 'edit'; render(); });
  var bMine = btn(T.mine, function () { mode = 'mine'; render(); });
  row1.appendChild(bEdit); row1.appendChild(bMine);
  row1.appendChild(btn(T.rec, function () {
    if (badClues(board, mines).length) return;
    var key = board.map(function (v, j) { return v < 0 && mines[j] ? 1 : 0; }).join('');
    found[key] = 1; render();
  }));
  row2.appendChild(btn(T.clear, function () { mines = mines.map(function () { return 0; }); render(); }));
  row2.appendChild(btn(T.reset, function () { example(); render(); }));
  row2.appendChild(btn(T.blank, function () { example(); board = board.map(function () { return -1; }); render(); }));
  controls.appendChild(row1); controls.appendChild(row2);
  function press(i) {
    if (mode === 'edit') {
      board[i] = board[i] >= 8 ? -1 : board[i] + 1;
      mines[i] = 0; found = {};
    } else {
      if (board[i] >= 0) return;
      mines[i] = mines[i] ? 0 : 1;
    }
    render();
  }
  function render() {
    var bad = badClues(board, mines);
    stats.textContent = T.bad + ': ' + bad.length + '　' + T.ok + ': ' + (bad.length ? T.no : T.yes) + '　' + T.found + ': ' + Object.keys(found).length;
    hint.textContent = mode === 'edit' ? T.hintEdit : T.hintMine;
    bEdit.setAttribute('aria-pressed', mode === 'edit'); bMine.setAttribute('aria-pressed', mode === 'mine');
    for (var i = 0; i < R * C; i++) {
      var b = cells[i], v = board[i];
      b.className = 'msc-cell' + (v < 0 ? ' msc-cov' : ' msc-open') + (v < 0 && mines[i] ? ' msc-mine' : '') + (bad.indexOf(i) >= 0 ? ' msc-bad' : '');
      b.textContent = v < 0 ? (mines[i] ? '●' : '') : String(v);
      b.setAttribute('aria-label', T.cell.replace('%r', Math.floor(i / C) + 1).replace('%c', i % C + 1) + ' ' + (v < 0 ? (mines[i] ? T.mineL : T.covered) : v));
    }
  }
  function fit() {
    var w = stage.clientWidth, s = Math.max(28, Math.min(56, Math.floor((w - 20) / C)));
    grid.style.setProperty('--msc-s', s + 'px');
  }
  new ResizeObserver(fit).observe(stage);
  fit(); render();
})();
