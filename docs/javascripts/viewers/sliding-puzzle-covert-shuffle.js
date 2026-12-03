/* Viewer: build a sequence of cyclic shuffles on 5 face-down tiles (2x3 board).
   Convention: g moves the tile at position i to position g(i); start row is 1..5.
   Core functions (parseCycles, orderOf, distribution, isEven) are pure.
   Checked against verify.py: g=(1,2,3,4,5) alone gives 5 arrangements, all even;
   g=(1,2) gives an odd arrangement. */
(function () {
  var root = document.getElementById('sliding-puzzle-covert-shuffle-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    shuffles: 'シャッフル', kinds: '出うる並べ方', solv: '全部解ける', unif: '等確率',
    yes: 'はい', no: 'いいえ', none: '—',
    hint: 'g を (1,2,3)(4,5) の形で書いて追加します。i 番目の札は g(i) 番目へ動きます。',
    add: '追加', undo: '1つ戻す', clear: '全部消す', draw: '1回引く', input: '並べ替え g',
    bad: '書き方が正しくありません', row: '列', board: '盤', cell: 'マス', empty: '空き'
  } : {
    shuffles: 'Shuffles', kinds: 'Possible', solv: 'All solvable', unif: 'Uniform',
    yes: 'yes', no: 'no', none: '—',
    hint: 'Type g like (1,2,3)(4,5) and add it. The tile at position i moves to g(i).',
    add: 'Add', undo: 'Undo', clear: 'Clear', draw: 'Draw once', input: 'Rearrangement g',
    bad: 'Invalid notation', row: 'Row', board: 'Board', cell: 'Cell', empty: 'empty'
  };
  var N = 5;

  function parseCycles(s) {
    var g = [0, 1, 2, 3, 4], used = {};
    var t = s.replace(/\s+/g, ' ').trim();
    if (t === '' || t === '()') return g;
    var m = t.match(/\(([^()]*)\)/g);
    if (!m || m.join('').replace(/\s/g, '') !== t.replace(/\s/g, '')) return null;
    for (var c = 0; c < m.length; c++) {
      var nums = m[c].slice(1, -1).split(/[ ,]+/).filter(function (x) { return x !== ''; }).map(Number);
      for (var j = 0; j < nums.length; j++) {
        var v = nums[j];
        if (!(v >= 1 && v <= N && v === Math.floor(v)) || used[v]) return null;
        used[v] = 1;
      }
      for (j = 0; j < nums.length; j++) g[nums[j] - 1] = nums[(j + 1) % nums.length] - 1;
    }
    return g;
  }
  function orderOf(g) {
    var x = g.slice(), k = 1;
    while (x.some(function (v, i) { return v !== i; })) { x = x.map(function (v) { return g[v]; }); k++; }
    return k;
  }
  function apply(a, g) { var b = []; for (var i = 0; i < N; i++) b[g[i]] = a[i]; return b; }
  function distribution(list) {
    var d = {}; d['1,2,3,4,5'] = 1;
    list.forEach(function (g) {
      var k = orderOf(g), nd = {};
      Object.keys(d).forEach(function (key) {
        var a = key.split(',').map(Number);
        for (var r = 0; r < k; r++) { var s = a.join(','); nd[s] = (nd[s] || 0) + d[key]; a = apply(a, g); }
      });
      d = nd;
    });
    return d;
  }
  function isEven(a) { var p = 0; for (var i = 0; i < a.length; i++) for (var j = 0; j < i; j++) if (a[j] > a[i]) p++; return p % 2 === 0; }
  function cycleText(g) {
    var seen = [], out = '';
    for (var i = 0; i < N; i++) {
      if (seen[i] || g[i] === i) continue;
      var c = [], x = i;
      while (!seen[x]) { seen[x] = 1; c.push(x + 1); x = g[x]; }
      out += '(' + c.join(',') + ')';
    }
    return out || '()';
  }

  var list = [], sample = [1, 2, 3, 4, 5];
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  root.innerHTML = '';
  root.classList.add('scs-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage scs-stage');
  var chips = el('div', 'scs-chips');
  var board = el('div', 'scs-board'); board.setAttribute('role', 'group'); board.setAttribute('aria-label', T.board);
  stage.appendChild(chips); stage.appendChild(board);
  var hint = el('div', 'vw-hint', T.hint);
  var controls = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  var input = el('input', 'scs-input'); input.type = 'text'; input.value = '(1,2,3,4,5)'; input.setAttribute('aria-label', T.input);
  function btn(label, fn) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }
  row1.appendChild(input);
  row1.appendChild(btn(T.add, function () {
    var g = parseCycles(input.value);
    if (!g) { hint.textContent = T.bad; return; }
    hint.textContent = T.hint;
    if (list.length < 8) list.push(g);
    sample = [1, 2, 3, 4, 5]; render();
  }));
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') row1.children[1].click(); });
  row2.appendChild(btn(T.undo, function () { list.pop(); sample = [1, 2, 3, 4, 5]; render(); }));
  row2.appendChild(btn(T.clear, function () { list = []; sample = [1, 2, 3, 4, 5]; render(); }));
  row2.appendChild(btn(T.draw, function () {
    var a = [1, 2, 3, 4, 5];
    list.forEach(function (g) { var r = Math.floor(Math.random() * orderOf(g)); for (var i = 0; i < r; i++) a = apply(a, g); });
    sample = a; render();
  }));
  controls.appendChild(row1); controls.appendChild(row2);
  [stats, stage, hint, controls].forEach(function (x) { root.appendChild(x); });

  function render() {
    var d = distribution(list), keys = Object.keys(d);
    var allSolv = keys.every(function (k) { return isEven(k.split(',').map(Number)); });
    var c0 = d[keys[0]], uni = keys.every(function (k) { return d[k] === c0; });
    stats.textContent = T.shuffles + ' ' + list.length + ' · ' + T.kinds + ' ' + keys.length +
      ' · ' + T.solv + ' ' + (allSolv ? T.yes : T.no) + ' · ' + T.unif + ' ' + (uni ? T.yes : T.no);
    chips.innerHTML = '';
    if (!list.length) chips.appendChild(el('span', 'scs-chip scs-muted', T.none));
    list.forEach(function (g, i) { chips.appendChild(el('span', 'scs-chip', (i + 1) + ': ' + cycleText(g) + ' k=' + orderOf(g))); });
    board.innerHTML = '';
    for (var i = 0; i < 6; i++) {
      var v = i < 5 ? sample[i] : null;
      var c = el('div', 'scs-cell' + (v ? '' : ' scs-empty'), v ? String(v) : '');
      c.setAttribute('aria-label', T.cell + ' ' + (i + 1) + ': ' + (v || T.empty));
      board.appendChild(c);
    }
    board.classList.toggle('scs-odd', !isEven(sample));
  }
  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight - chips.offsetHeight - 16;
    var s = Math.max(30, Math.min(80, Math.floor(Math.min((w - 20) / 3, h / 2) - 6)));
    board.style.setProperty('--scs-cell', s + 'px');
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  render(); resize();
})();
