(function () {
  var root = document.getElementById('stamp-line-cover-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var S = en ? {
    copies: 'Copies', covered: 'Covered', state: 'State',
    ok: 'all covered', overlap: 'overlap!', notyet: 'not yet',
    hint: 'Click a cell to put a copy whose leftmost cell is there. Click a used cell to remove that copy.',
    shape: 'Template T:', apply: 'Set', len: 'Length L:', clear: 'Clear',
    cell: 'cell ', bad: 'Use 1–8 distinct integers from 0 to 12.'
  } : {
    copies: 'コピー', covered: '覆ったマス', state: '状態',
    ok: '全部覆えた', overlap: '重なりあり', notyet: 'まだ',
    hint: 'マスを押すと、型紙の左端がそこに来るコピーを置きます。使用中のマスを押すとそのコピーを外します。',
    shape: '型紙 T：', apply: '決定', len: '長さ L：', clear: '全部外す',
    cell: 'マス ', bad: '0〜12 の異なる整数を1〜8個入れてください。'
  };
  var LO = -8, HI = 23, N = HI - LO + 1;
  var T = [0, 1, 3], L = 4, copies = [];

  // pure core
  function analyse(T, L, copies) {
    var cnt = {}, owner = {};
    copies.forEach(function (s, k) {
      T.forEach(function (t) { var x = s + t; cnt[x] = (cnt[x] || 0) + 1; owner[x] = k; });
    });
    var cov = 0, ov = false;
    for (var i = 0; i < L; i++) if (cnt[i]) cov++;
    for (var x in cnt) if (cnt[x] > 1) ov = true;
    return { cnt: cnt, owner: owner, covered: cov, overlap: ov, full: cov === L && !ov };
  }
  root._analyse = analyse;

  root.classList.add('slc');
  root.innerHTML = '';
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage slc-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = S.hint;
  var ctr = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  var lab = el('span', 'slc-lab'); lab.textContent = S.shape;
  var inp = document.createElement('input'); inp.className = 'slc-in'; inp.value = T.join(',');
  inp.setAttribute('aria-label', S.shape);
  var ap = btn(S.apply, function () {
    var v = inp.value.split(/[ ,]+/).filter(Boolean).map(Number);
    var u = v.filter(function (a, i) { return v.indexOf(a) === i; });
    if (!u.length || u.length > 8 || u.length !== v.length || u.some(function (a) { return !(a >= 0 && a <= 12 && a % 1 === 0); })) { hint.textContent = S.bad; return; }
    var m = Math.min.apply(null, u);
    T = u.map(function (a) { return a - m; }).sort(function (a, b) { return a - b; });
    inp.value = T.join(','); copies = []; hint.textContent = S.hint; render();
  });
  r1.appendChild(lab); r1.appendChild(inp); r1.appendChild(ap);
  var lab2 = el('span', 'slc-lab'); lab2.textContent = S.len;
  var lv = el('span', 'slc-lv');
  r2.appendChild(lab2);
  r2.appendChild(btn('−', function () { if (L > 1) { L--; render(); } }, en ? 'decrease L' : 'L を減らす'));
  r2.appendChild(lv);
  r2.appendChild(btn('+', function () { if (L < 15) { L++; render(); } }, en ? 'increase L' : 'L を増やす'));
  r2.appendChild(btn(S.clear, function () { copies = []; render(); }));
  ctr.appendChild(r1); ctr.appendChild(r2);
  [stats, stage, hint, ctr].forEach(function (e) { root.appendChild(e); });

  var line = el('div', 'slc-line'); stage.appendChild(line);
  var cells = [];
  for (var i = 0; i < N; i++) (function (x) {
    var c = document.createElement('button'); c.className = 'slc-cell';
    c.addEventListener('click', function () { click(x); });
    line.appendChild(c); cells.push(c);
  })(LO + i);

  function click(x) {
    var a = analyse(T, L, copies);
    if (a.cnt[x]) {
      var k = -1;
      copies.forEach(function (s, j) { if (T.indexOf(x - s) >= 0) k = j; });
      copies.splice(k, 1);
    } else if (x + T[T.length - 1] <= HI) copies.push(x);
    render();
  }
  function render() {
    var a = analyse(T, L, copies);
    lv.textContent = L;
    stats.textContent = S.copies + ' ' + copies.length + ' ／ ' + S.covered + ' ' + a.covered + '/' + L + ' ／ ' + S.state + ': ' + (a.overlap ? S.overlap : a.full ? S.ok : S.notyet);
    cells.forEach(function (c, i) {
      var x = LO + i, n = a.cnt[x] || 0;
      c.className = 'slc-cell' + (x >= 0 && x < L ? ' slc-in-r' : '') + (n === 1 ? ' slc-c' + (a.owner[x] % 4) : '') + (n > 1 ? ' slc-bad' : '');
      c.textContent = x % 5 === 0 ? x : '';
      c.setAttribute('aria-label', S.cell + x + (n ? ' ●' : ''));
    });
  }
  function fit() {
    var w = stage.clientWidth;
    line.style.setProperty('--slc-w', Math.max(8, Math.floor((w - 4) / N)) + 'px');
  }
  new ResizeObserver(fit).observe(stage);
  fit(); render();

  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function btn(t, f, al) { var b = el('button', 'vw-btn'); b.textContent = t; b.addEventListener('click', f); if (al) b.setAttribute('aria-label', al); return b; }
})();
