(function () {
  var root = document.getElementById('shelf-three-in-a-row-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    turn: 'Turn', atk: 'Attacker', def: 'Defender', placed: 'Placed', res: 'Result',
    playing: 'playing', aw: 'Attacker made 3', dw: 'Full: Defender', hint: 'Click a column (or focus a slot and press Enter). A ball goes to the lowest empty slot.',
    undo: 'Undo', reset: 'Reset', w: 'Columns w', h: 'Rows h', col: 'Column', row: 'row', empty: 'empty'
  } : {
    turn: '手番', atk: '攻め', def: '守り', placed: '置いた数', res: '結果',
    playing: '対局中', aw: '攻めが3つ並べた', dw: '満杯：守りの勝ち', hint: '列をクリック（またはマスを選んで Enter）。玉はその列の一番下の空きに入ります。',
    undo: '1手戻す', reset: '最初から', w: '列 w', h: '段 h', col: '列', row: '段', empty: '空き'
  };

  // 純粋関数：3つ並びの判定
  function lines(w, h) {
    var L = [];
    for (var c = 0; c < w; c++) for (var r = 0; r < h; r++)
      [[1, 0], [0, 1], [1, 1], [1, -1]].forEach(function (d) {
        var cs = [0, 1, 2].map(function (i) { return [c + i * d[0], r + i * d[1]]; });
        if (cs.every(function (p) { return p[0] >= 0 && p[0] < w && p[1] >= 0 && p[1] < h; })) L.push(cs);
      });
    return L;
  }
  function attackerWins(grid, w, h) {
    return lines(w, h).some(function (l) { return l.every(function (p) { return grid[p[0]][p[1]] === 1; }); });
  }

  var W = 4, H = 3, moves = [];
  function grid() {
    var g = []; for (var c = 0; c < W; c++) { g.push([]); for (var r = 0; r < H; r++) g[c].push(0); }
    var hs = new Array(W).fill(0);
    moves.forEach(function (c, i) { g[c][hs[c]++] = i % 2 === 0 ? 1 : 2; });
    return { g: g, hs: hs };
  }

  root.innerHTML = '';
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage stv-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  var bU = btn(T.undo, function () { moves.pop(); render(); });
  var bR = btn(T.reset, function () { moves = []; render(); });
  r1.appendChild(bU); r1.appendChild(bR);
  var sW = sel(T.w, [3, 4, 5, 6, 7], W, function (v) { W = v; moves = []; render(); });
  var sH = sel(T.h, [1, 2, 3, 4, 5, 6], H, function (v) { H = v; moves = []; render(); });
  r2.appendChild(sW); r2.appendChild(sH);
  ctr.appendChild(r1); ctr.appendChild(r2);
  [stats, stage, hint, ctr].forEach(function (x) { root.appendChild(x); });
  root.classList.add('stv-root');

  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function btn(t, f) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-label', t); b.onclick = f; return b; }
  function sel(lab, opts, v, f) {
    var l = el('label', 'stv-sel'); l.appendChild(document.createTextNode(lab + ' '));
    var s = el('select'); s.setAttribute('aria-label', lab);
    opts.forEach(function (o) { var op = el('option'); op.value = o; op.textContent = o; if (o === v) op.selected = true; s.appendChild(op); });
    s.onchange = function () { f(+s.value); }; l.appendChild(s); return l;
  }

  function play(c) {
    var s = grid();
    if (attackerWins(s.g, W, H) || moves.length >= W * H || s.hs[c] >= H) return;
    moves.push(c); render(c);
  }

  function render(focusCol) {
    var s = grid(), won = attackerWins(s.g, W, H), full = moves.length >= W * H;
    var res = won ? T.aw : full ? T.dw : T.playing;
    stats.textContent = T.turn + ': ' + (won || full ? '—' : (moves.length % 2 ? T.def : T.atk)) +
      '　' + T.placed + ': ' + moves.length + '/' + W * H + '　' + T.res + ': ' + res;
    stage.innerHTML = '';
    var box = stage.getBoundingClientRect();
    var size = Math.max(18, Math.min(56, Math.floor(Math.min((box.width || 400) - 16, 1e9) / W), Math.floor(260 / H)));
    var board = el('div', 'stv-board');
    board.style.gridTemplateColumns = 'repeat(' + W + ',' + size + 'px)';
    for (var r = H - 1; r >= 0; r--) for (var c = 0; c < W; c++) {
      var v = s.g[c][r], cell = el('div', 'stv-cell');
      cell.style.width = cell.style.height = size + 'px';
      if (v) { var b = el('span', 'stv-ball ' + (v === 1 ? 'stv-a' : 'stv-d')); cell.appendChild(b); }
      else if (r === s.hs[c] && !won) cell.classList.add('stv-open');
      cell.tabIndex = r === 0 ? 0 : -1;
      cell.setAttribute('role', 'button');
      cell.setAttribute('aria-label', T.col + ' ' + (c + 1) + ' ' + T.row + ' ' + (r + 1) + ': ' + (v === 1 ? T.atk : v === 2 ? T.def : T.empty));
      (function (cc) {
        cell.onclick = function () { play(cc); };
        cell.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(cc); } };
      })(c);
      board.appendChild(cell);
    }
    stage.appendChild(board);
    if (focusCol !== undefined) { var f = board.children[(H - 1) * W + focusCol]; if (f) f.focus(); }
  }
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
