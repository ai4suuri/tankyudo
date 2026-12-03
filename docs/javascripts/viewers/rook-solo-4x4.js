(function () {
  var root = document.getElementById('rook-solo-4x4-viewer');
  if (!root) return;
  var N = 4, B0 = 2;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    pieces: 'Pieces', moves: 'Moves', status: 'State',
    edit: 'Placing', play: 'Playing', stuck: 'no move', done: 'one piece!', go: 'in play',
    hEdit: 'Click squares to place or remove rooks. Then press "Play".',
    hPlay: 'Click a rook with captures left, then a highlighted rook to capture.',
    toPlay: 'Play', toEdit: 'Edit', undo: 'Undo', reset: 'Restart', clear: 'Clear',
    rand: 'Random', cell: function (r, c, b) { return 'row ' + (r + 1) + ' column ' + (c + 1) + (b < 0 ? ' empty' : ' rook, ' + b + ' captures left'); }
  } : {
    pieces: '駒', moves: '手数', status: '状態',
    edit: '配置中', play: '対局中', stuck: '動けない', done: '1個にできた', go: '進行中',
    hEdit: 'マスを押して飛車を置く・外す。置けたら「始める」を押す。',
    hPlay: '取り回数が残る飛車を押し、光った飛車を押して取る。',
    toPlay: '始める', toEdit: '配置へ', undo: '1手戻す', reset: '最初から', clear: '空にする',
    rand: '無作為', cell: function (r, c, b) { return (r + 1) + '行' + (c + 1) + '列' + (b < 0 ? ' 空き' : ' 飛車 残り' + b + '回'); }
  };

  // pure: squares rook at i may capture in state s (array, -1 empty, else budget)
  function targets(s, i) {
    var out = [], r = Math.floor(i / N), c = i % N, d = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var k = 0; k < 4; k++) {
      var rr = r + d[k][0], cc = c + d[k][1];
      while (rr >= 0 && rr < N && cc >= 0 && cc < N) {
        var j = rr * N + cc;
        if (s[j] >= 0) { out.push(j); break; }
        rr += d[k][0]; cc += d[k][1];
      }
    }
    return out;
  }
  function capture(s, i, j) { var t = s.slice(); t[j] = s[i] - 1; t[i] = -1; return t; }
  function count(s) { return s.filter(function (x) { return x >= 0; }).length; }
  function anyMove(s) { for (var i = 0; i < s.length; i++) if (s[i] >= 1 && targets(s, i).length) return true; return false; }

  var start = [], s = [], hist = [], mode = 'edit', sel = -1, kRand = 5;
  for (var i = 0; i < N * N; i++) start.push(-1);
  s = start.slice();

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('rk-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage rk-stage');
  var board = el('div', 'rk-board'); stage.appendChild(board);
  var hint = el('div', 'vw-hint');
  var ctr = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  ctr.appendChild(row1); ctr.appendChild(row2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);

  function btn(row, label, fn, swap) {
    var b = el('button', 'vw-btn' + (swap ? ' vw-swap' : ''));
    b.type = 'button';
    if (swap) { swap.forEach(function (t) { b.appendChild(el('span', null, t)); }); }
    else b.textContent = label;
    b.addEventListener('click', fn); row.appendChild(b); return b;
  }
  var bMode = btn(row1, null, function () {
    if (mode === 'edit') { if (count(s) < 1) return; start = s.slice(); mode = 'play'; hist = []; }
    else { mode = 'edit'; s = start.slice(); hist = []; }
    sel = -1; render();
  }, [T.toPlay, T.toEdit]);
  var bUndo = btn(row1, T.undo, function () { if (hist.length) { s = hist.pop(); sel = -1; render(); } });
  btn(row1, T.reset, function () { s = start.slice(); hist = []; sel = -1; if (mode === 'edit') s = start.slice(); render(); });
  btn(row2, T.clear, function () { mode = 'edit'; for (var i = 0; i < 16; i++) start[i] = -1; s = start.slice(); hist = []; sel = -1; render(); });
  btn(row2, '−', function () { if (kRand > 2) { kRand--; render(); } }).setAttribute('aria-label', 'k −1');
  var kLab = el('span', 'rk-k'); row2.appendChild(kLab);
  btn(row2, '+', function () { if (kRand < 16) { kRand++; render(); } }).setAttribute('aria-label', 'k +1');
  btn(row2, T.rand, function () {
    var idx = []; for (var i = 0; i < 16; i++) idx.push(i);
    for (i = 15; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    for (i = 0; i < 16; i++) start[i] = -1;
    for (i = 0; i < kRand; i++) start[idx[i]] = B0;
    s = start.slice(); hist = []; sel = -1; mode = 'play'; render();
  });

  var cells = [];
  for (var q = 0; q < 16; q++) {
    (function (q) {
      var c = el('button', 'rk-cell'); c.type = 'button';
      if ((Math.floor(q / N) + q) % 2) c.classList.add('rk-dark');
      c.addEventListener('click', function () { clickCell(q); });
      board.appendChild(c); cells.push(c);
    })(q);
  }
  function clickCell(q) {
    if (mode === 'edit') { s[q] = s[q] >= 0 ? -1 : B0; start = s.slice(); render(); return; }
    if (sel >= 0 && targets(s, sel).indexOf(q) >= 0) { hist.push(s); s = capture(s, sel, q); sel = -1; render(); return; }
    sel = (s[q] >= 1 && sel !== q) ? q : -1; render();
  }
  function render() {
    var tg = sel >= 0 ? targets(s, sel) : [];
    for (var q = 0; q < 16; q++) {
      var c = cells[q]; c.innerHTML = '';
      c.classList.toggle('rk-sel', q === sel);
      c.classList.toggle('rk-tgt', tg.indexOf(q) >= 0);
      if (s[q] >= 0) {
        var p = el('span', 'rk-piece' + (s[q] === 0 ? ' rk-spent' : ''), '♜');
        p.appendChild(el('span', 'rk-bud', String(s[q])));
        c.appendChild(p);
      }
      c.setAttribute('aria-label', T.cell(Math.floor(q / N), q % N, s[q]));
    }
    var n = count(s), st;
    if (mode === 'edit') st = T.edit;
    else st = n === 1 ? T.done : (anyMove(s) ? T.go : T.stuck);
    stats.textContent = T.pieces + ' ' + n + '　' + T.moves + ' ' + hist.length + '　' + T.status + ': ' + st;
    hint.textContent = mode === 'edit' ? T.hEdit : T.hPlay;
    bMode.classList.toggle('rk-alt', mode === 'play');
    bUndo.disabled = mode === 'edit' || !hist.length;
    kLab.textContent = 'k = ' + kRand;
  }
  function size() {
    var w = stage.clientWidth, h = stage.clientHeight || 300;
    var side = Math.max(160, Math.min(w - 8, h - 8, 320));
    board.style.width = board.style.height = side + 'px';
    board.style.fontSize = (side / 4 * 0.5) + 'px';
  }
  if (window.ResizeObserver) new ResizeObserver(size).observe(stage);
  size(); render();
  window.__rkTargets = targets;
})();
