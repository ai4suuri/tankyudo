(function () {
  var root = document.getElementById('consecutive-squares-box-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    n: 'タイル 1〜', box: '箱', placed: '置いた', gap: 'すき間', all: '全部入った',
    hint: 'マスを押すと、選んだタイルをそこを左上にして置きます。置いたタイルを押すと外します。',
    bad: 'そこには置けません（はみ出す・重なる・使用済み）。',
    tile: 'タイル', nMinus: 'n を減らす', nPlus: 'n を増やす', sMinus: '箱を小さく', sPlus: '箱を大きく',
    prev: '前のタイル', next: '次のタイル', reset: 'やり直す', cell: function (x, y) { return '列' + (x + 1) + ' 行' + (y + 1); }
  } : {
    n: 'tiles 1–', box: 'box', placed: 'placed', gap: 'empty', all: 'all in',
    hint: 'Press a cell to put the chosen tile with its top-left there. Press a placed tile to remove it.',
    bad: 'Cannot place there (outside, overlap, or already used).',
    tile: 'tile', nMinus: 'fewer tiles', nPlus: 'more tiles', sMinus: 'smaller box', sPlus: 'larger box',
    prev: 'previous tile', next: 'next tile', reset: 'reset', cell: function (x, y) { return 'column ' + (x + 1) + ' row ' + (y + 1); }
  };

  // 純粋な関数
  function covers(p, x, y) { return x >= p.x && x < p.x + p.k && y >= p.y && y < p.y + p.k; }
  function canPlace(placed, s, x, y, k) {
    if (x < 0 || y < 0 || x + k > s || y + k > s) return false;
    for (var i = 0; i < placed.length; i++) {
      var p = placed[i];
      if (p.k === k) return false;
      if (x < p.x + p.k && p.x < x + k && y < p.y + p.k && p.y < y + k) return false;
    }
    return true;
  }
  function area(placed) { var a = 0; placed.forEach(function (p) { a += p.k * p.k; }); return a; }
  if (typeof module !== 'undefined') module.exports = { canPlace: canPlace };

  var n = 3, s = 6, sel = 3, placed = [], msg = '';
  root.innerHTML = '';
  root.className = 'csb';
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage csb-stage');
  var board = el('div', 'csb-board'); stage.appendChild(board);
  var hint = el('div', 'vw-hint');
  var controls = el('div', 'vw-controls');
  function btn(label, aria, fn) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.setAttribute('aria-label', aria); b.addEventListener('click', fn); return b; }
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  var nLab = el('span', 'csb-lab'), sLab = el('span', 'csb-lab'), tLab = el('span', 'csb-lab');
  r1.appendChild(btn('−', T.nMinus, function () { if (n > 1) { n--; fix(); } }));
  r1.appendChild(nLab);
  r1.appendChild(btn('+', T.nPlus, function () { if (n < 12) { n++; fix(); } }));
  r1.appendChild(btn('−', T.sMinus, function () { if (s > 1) { s--; fix(); } }));
  r1.appendChild(sLab);
  r1.appendChild(btn('+', T.sPlus, function () { if (s < 25) { s++; fix(); } }));
  r2.appendChild(btn('◀', T.prev, function () { sel = sel > 1 ? sel - 1 : n; msg = ''; render(); }));
  r2.appendChild(tLab);
  r2.appendChild(btn('▶', T.next, function () { sel = sel < n ? sel + 1 : 1; msg = ''; render(); }));
  r2.appendChild(btn(T.reset, T.reset, function () { placed = []; msg = ''; render(); }));
  controls.appendChild(r1); controls.appendChild(r2);
  [stats, stage, hint, controls].forEach(function (e) { root.appendChild(e); });

  function fix() {
    placed = placed.filter(function (p) { return p.k <= n && p.x + p.k <= s && p.y + p.k <= s; });
    if (sel > n) sel = n; msg = ''; render();
  }
  function click(x, y) {
    for (var i = 0; i < placed.length; i++) if (covers(placed[i], x, y)) { placed.splice(i, 1); msg = ''; render(); return; }
    if (canPlace(placed, s, x, y, sel)) {
      placed.push({ x: x, y: y, k: sel }); msg = '';
      for (var j = 0; j < n; j++) { var c = ((sel - 1 - j - 1 + 2 * n) % n) + 1; if (!placed.some(function (p) { return p.k === c; })) { sel = c; break; } }
    } else msg = T.bad;
    render();
  }
  var focusKey = null;
  function render() {
    var done = placed.length === n;
    stats.textContent = T.n + n + ' ・ ' + T.box + ' ' + s + '×' + s + ' ・ ' + T.placed + ' ' + placed.length + '/' + n +
      ' ・ ' + T.gap + ' ' + (s * s - area(placed)) + (done ? ' ・ ' + T.all : '');
    nLab.textContent = 'n=' + n; sLab.textContent = s + '×' + s;
    var used = placed.some(function (p) { return p.k === sel; });
    tLab.textContent = T.tile + ' ' + sel + (used ? ' ✓' : '');
    hint.textContent = msg || T.hint;
    hint.classList.toggle('csb-warn', !!msg);
    var W = Math.min(stage.clientWidth || 300, 330);
    var c = W / s;
    board.style.width = board.style.height = (c * s) + 'px';
    board.innerHTML = '';
    for (var y = 0; y < s; y++) for (var x = 0; x < s; x++) {
      var b = el('button', 'csb-cell'); b.type = 'button';
      b.style.left = x * c + 'px'; b.style.top = y * c + 'px'; b.style.width = b.style.height = c + 'px';
      b.setAttribute('aria-label', T.cell(x, y));
      (function (x, y) { b.addEventListener('click', function () { focusKey = x + ',' + y; click(x, y); }); })(x, y);
      b.dataset.k = x + ',' + y;
      board.appendChild(b);
    }
    placed.forEach(function (p) {
      var t = el('div', 'csb-tile', p.k * c >= 14 ? String(p.k) : '');
      t.style.left = p.x * c + 'px'; t.style.top = p.y * c + 'px'; t.style.width = t.style.height = p.k * c + 'px';
      t.style.fontSize = Math.max(9, Math.min(18, p.k * c * 0.4)) + 'px';
      board.appendChild(t);
    });
    if (focusKey) { var f = board.querySelector('[data-k="' + focusKey + '"]'); if (f) f.focus(); focusKey = null; }
  }
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
