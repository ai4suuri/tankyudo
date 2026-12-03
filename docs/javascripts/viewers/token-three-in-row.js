(function () {
  var root = document.getElementById('token-three-in-row-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    turn: 'Turn', red: 'Red', blue: 'Blue', hand: 'in hand',
    hint0: 'Click an empty cell to place, or click your token then an empty cell to move it.',
    hintSel: 'Now click an empty cell to move the selected token there.',
    hintNoHand: 'No tokens left in hand: move a token or pass.',
    win: ' completed a line and wins.', draw: 'The same state appeared twice: draw.',
    pass: 'Pass', undo: 'Undo', reset: 'Reset', board: 'Board', tokens: 'Tokens t',
    cell: 'cell', empty: 'empty'
  } : {
    turn: '手番', red: '赤', blue: '青', hand: '手持ち',
    hint0: '空きマスを押すとコマを置きます。自分のコマを押してから空きマスを押すと置き直します。',
    hintSel: '置き直す先の空きマスを押してください。',
    hintNoHand: '手持ちがありません。コマを置き直すか、パスします。',
    win: 'がラインを埋めて勝ちです。', draw: '同じ状態が2回現れたので引き分けです。',
    pass: 'パス', undo: '戻す', reset: '最初から', board: '盤', tokens: 'コマ数 t',
    cell: 'マス', empty: '空き'
  };
  // pure core
  function lines(m, n) {
    var L = [], d = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < m; r++) for (var c = 0; c < n; c++) d.forEach(function (v) {
      var cs = [];
      for (var k = 0; k < 3; k++) { var a = r + k * v[0], b = c + k * v[1]; if (a < 0 || a >= m || b < 0 || b >= n) return; cs.push(a * n + b); }
      L.push(cs);
    });
    return L;
  }
  function hasLine(cells, L, p) { return L.some(function (l) { return l.every(function (i) { return cells[i] === p; }); }); }
  function key(cells, turn) { return cells.join('') + turn; }

  var sizes = [[3, 3], [3, 4], [4, 4]], m = 3, n = 3, t = 2, st, hist, seen, L;
  function reset() {
    L = lines(m, n);
    st = { cells: new Array(m * n).fill(0), turn: 1, sel: -1, over: 0 };
    hist = []; seen = {}; seen[key(st.cells, 1)] = 1; render();
  }
  function count(p) { return st.cells.filter(function (x) { return x === p; }).length; }
  function finish() {
    var mover = st.turn;
    if (hasLine(st.cells, L, mover)) { st.over = mover; render(); return; }
    st.turn = 3 - mover; st.sel = -1;
    var k = key(st.cells, st.turn);
    if (seen[k]) st.over = 3; else seen[k] = 1;
    render();
  }
  function push() { hist.push({ cells: st.cells.slice(), turn: st.turn, seen: Object.assign({}, seen) }); }
  function clickCell(i) {
    if (st.over) return;
    var p = st.turn, v = st.cells[i];
    if (v === p) { st.sel = (st.sel === i ? -1 : i); render(); return; }
    if (v !== 0) return;
    if (st.sel >= 0) { push(); st.cells[st.sel] = 0; st.cells[i] = p; finish(); return; }
    if (count(p) < t) { push(); st.cells[i] = p; finish(); }
  }
  function pass() { if (st.over) return; push(); finish(); }
  function undo() {
    var h = hist.pop(); if (!h) return;
    st.cells = h.cells; st.turn = h.turn; st.sel = -1; st.over = 0; seen = h.seen; render();
  }

  root.innerHTML = '';
  root.classList.add('ttg-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage ttg-stage');
  var hint = el('div', 'vw-hint');
  var ctr = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  ctr.appendChild(r1); ctr.appendChild(r2);
  [stats, stage, hint, ctr].forEach(function (x) { root.appendChild(x); });
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function btn(label, fn, row) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = fn; row.appendChild(b); return b; }
  var lb = el('span', 'ttg-lab'); lb.textContent = T.board + ':'; r1.appendChild(lb);
  var sizeBtns = sizes.map(function (s) { return btn(s[0] + '×' + s[1], function () { m = s[0]; n = s[1]; reset(); }, r1); });
  var lt = el('span', 'ttg-lab'); lt.textContent = T.tokens + ':'; r1.appendChild(lt);
  var tBtns = [2, 3, 4].map(function (k) { return btn(String(k), function () { t = k; reset(); }, r1); });
  btn(T.pass, pass, r2); btn(T.undo, undo, r2); btn(T.reset, reset, r2);

  function render() {
    sizeBtns.forEach(function (b, j) { b.classList.toggle('ttg-on', sizes[j][0] === m && sizes[j][1] === n); });
    tBtns.forEach(function (b, j) { b.classList.toggle('ttg-on', j + 2 === t); });
    var who = st.turn === 1 ? T.red : T.blue;
    stats.textContent = T.turn + ': ' + who + ' ｜ ' + T.red + ' ' + T.hand + ' ' + (t - count(1)) + ' ｜ ' + T.blue + ' ' + T.hand + ' ' + (t - count(2));
    if (st.over === 1 || st.over === 2) hint.textContent = (st.over === 1 ? T.red : T.blue) + (en ? ' ' : '') + T.win;
    else if (st.over === 3) hint.textContent = T.draw;
    else if (st.sel >= 0) hint.textContent = T.hintSel;
    else if (count(st.turn) >= t) hint.textContent = T.hintNoHand;
    else hint.textContent = T.hint0;
    draw();
  }
  function draw() {
    stage.innerHTML = '';
    var W = stage.clientWidth || 300, H = stage.clientHeight || 260;
    var cs = Math.floor(Math.min((W - 8) / 4, (H - 8) / 4));
    var g = el('div', 'ttg-board');
    g.style.gridTemplateColumns = 'repeat(' + n + ',' + cs + 'px)';
    g.style.gridTemplateRows = 'repeat(' + m + ',' + cs + 'px)';
    st.cells.forEach(function (v, i) {
      var c = el('button', 'ttg-cell'); c.type = 'button';
      var nm = v === 1 ? T.red : v === 2 ? T.blue : T.empty;
      c.setAttribute('aria-label', T.cell + ' ' + (Math.floor(i / n) + 1) + '-' + (i % n + 1) + ' ' + nm);
      if (v) { var tk = el('span', 'ttg-tok ' + (v === 1 ? 'ttg-red' : 'ttg-blue')); c.appendChild(tk); }
      if (i === st.sel) c.classList.add('ttg-sel');
      c.onclick = function () { clickCell(i); };
      g.appendChild(c);
    });
    stage.appendChild(g);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(stage);
  reset();
})();
