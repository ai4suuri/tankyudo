// Domino drop game viewer. Core: legalMoves / apply (pure). Checked against check.py rules
// (vertical: h_i+2<=H; horizontal: h_i==h_{i+1}, h_i+1<=H).
(function () {
  var root = document.getElementById('domino-drop-game-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    turn: 'Turn', first: 'First', second: 'Second', moves: 'Legal moves', placed: 'Pieces',
    hint: 'Click a column to drop a piece. Horizontal pieces need two equal-height columns.',
    lost: function (p) { return 'No legal move: ' + p + ' player loses.'; },
    vert: 'Vertical', hor: 'Horizontal', undo: 'Undo', reset: 'Reset', w: 'Width w', h: 'Height h',
    col: 'Column ', bad: 'That placement is not allowed.'
  } : {
    turn: '手番', first: '先手', second: '後手', moves: '置ける手', placed: '置いた数',
    hint: '列をクリックしてブロックを落とします。横向きは高さの等しい2列にだけ置けます。',
    lost: function (p) { return '置ける場所がありません。' + p + 'の負けです。'; },
    vert: '縦向き', hor: '横向き', undo: '戻す', reset: 'はじめから', w: '幅 w', h: '高さ h',
    col: '列 ', bad: 'そこには置けません。'
  };
  function legal(hs, H) {
    var m = [];
    for (var i = 0; i < hs.length; i++) {
      if (hs[i] + 2 <= H) m.push(['v', i]);
      if (i + 1 < hs.length && hs[i] === hs[i + 1] && hs[i] + 1 <= H) m.push(['h', i]);
    }
    return m;
  }
  var W = 3, H = 4, mode = 'v', hist = [];
  function heights() { var hs = []; for (var i = 0; i < W; i++) hs.push(0); hist.forEach(function (p) { hs[p.c]+= p.t === 'v' ? 2 : 1; if (p.t === 'h') hs[p.c + 1]++; }); return hs; }
  root.className = 'dg-root';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage"><div class="dg-board"></div></div><div class="vw-hint"></div><div class="vw-controls"><div class="vw-row r1"></div><div class="vw-row r2"></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), board = root.querySelector('.dg-board'), hint = root.querySelector('.vw-hint');
  function btn(row, label, fn) { var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = fn; root.querySelector(row).appendChild(b); return b; }
  var sw = document.createElement('button'); sw.className = 'vw-btn vw-swap';
  sw.innerHTML = '<span>' + T.vert + '</span><span>' + T.hor + '</span>';
  sw.onclick = function () { mode = mode === 'v' ? 'h' : 'v'; render(); };
  root.querySelector('.r1').appendChild(sw);
  btn('.r1', T.undo, function () { hist.pop(); msg = ''; render(); });
  btn('.r1', T.reset, function () { hist = []; msg = ''; render(); });
  var wl = document.createElement('span'), hl = document.createElement('span');
  btn('.r2', T.w + ' −', function () { if (W > 2) { W--; hist = []; render(); } });
  root.querySelector('.r2').appendChild(wl);
  btn('.r2', '+', function () { if (W < 6) { W++; hist = []; render(); } });
  btn('.r2', T.h + ' −', function () { if (H > 1) { H--; hist = []; render(); } });
  root.querySelector('.r2').appendChild(hl);
  btn('.r2', '+', function () { if (H < 8) { H++; hist = []; render(); } });
  var msg = '';
  function place(c) {
    var hs = heights(), ok = legal(hs, H).some(function (m) { return m[0] === mode && m[1] === c; });
    if (!ok) { msg = T.bad; render(); return; }
    msg = ''; hist.push({ t: mode, c: c, p: hist.length % 2 }); render();
  }
  function render() {
    var hs = heights(), lm = legal(hs, H), who = hist.length % 2 ? T.second : T.first;
    stats.textContent = T.turn + ': ' + who + ' / ' + T.moves + ': ' + lm.length + ' / ' + T.placed + ': ' + hist.length;
    hint.textContent = lm.length === 0 ? T.lost(who) : (msg || T.hint);
    sw.dataset.mode = mode; wl.textContent = ' ' + W + ' '; hl.textContent = ' ' + H + ' ';
    var r = stage.getBoundingClientRect(), cs = Math.floor(Math.min((r.width - 8) / W, (r.height - 8) / H, 48));
    board.style.gridTemplateColumns = 'repeat(' + W + ',' + cs + 'px)';
    board.style.gridTemplateRows = 'repeat(' + H + ',' + cs + 'px)';
    var grid = []; for (var y = 0; y < H; y++) grid.push(new Array(W).fill(-1));
    var hh = []; for (var i = 0; i < W; i++) hh.push(0);
    hist.forEach(function (p) {
      if (p.t === 'v') { grid[hh[p.c]][p.c] = p.p; grid[hh[p.c] + 1][p.c] = p.p; hh[p.c] += 2; }
      else { grid[hh[p.c]][p.c] = p.p; grid[hh[p.c]][p.c + 1] = p.p; hh[p.c]++; hh[p.c + 1]++; }
    });
    board.innerHTML = '';
    for (var y2 = H - 1; y2 >= 0; y2--) for (var x = 0; x < W; x++) {
      var d = document.createElement('div'); d.className = 'dg-cell' + (grid[y2][x] < 0 ? '' : ' dg-p' + grid[y2][x]);
      if (y2 === H - 1) { d.tabIndex = 0; d.setAttribute('role', 'button'); d.setAttribute('aria-label', T.col + (x + 1)); }
      (function (c) { d.onclick = function () { place(c); }; d.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); place(c); } }; })(x);
      board.appendChild(d);
    }
  }
  new ResizeObserver(render).observe(stage);
  render();
})();
