// 列の両端から取るカナッペ — ビューワー
// 中核の関数 legalEnds / take は純粋関数。verify.py（全探索）とは別に、
// 合法手の数を node で数えて照らした（[1,5,2]+[0,1] 両端: 4手, 手前のみ: 2手）。
(function () {
  var root = document.getElementById('canape-two-ends-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var T = ja ? {
    turn: '手番', a: 'A の合計', b: 'B の合計', diff: 'A−B', end: '終了',
    hint: '光っている端のカナッペを押すと取れます。数字はおいしさです。',
    both: '両端から', front: '手前のみ', undo: '1手戻す', reset: '最初から', rnd: 'ランダム',
    preset: '例', take: '取る', row: '列', front_l: '手前', back_l: '奥'
  } : {
    turn: 'Turn', a: 'A total', b: 'B total', diff: 'A−B', end: 'Over',
    hint: 'Press a glowing end canapé to take it. Numbers show tastiness.',
    both: 'Both ends', front: 'Front only', undo: 'Undo', reset: 'Restart', rnd: 'Random',
    preset: 'Ex', take: 'Take', row: 'row', front_l: 'front', back_l: 'back'
  };
  var PRESETS = [[[1, 3]], [[1, 3], [2, 4]], [[0, 1], [0, 1]], [[0, 1, 0], [1, 0, 1]], [[3, 1, 1, 3]], [[1, 5, 2]]];
  var MAXLEN = 6, MAXROWS = 3;

  function legalEnds(rows, both) {
    var out = [];
    rows.forEach(function (r, i) {
      if (!r.length) return;
      out.push([i, 0]);
      if (both && r.length > 1) out.push([i, r.length - 1]);
    });
    return out;
  }
  function take(rows, i, j) {
    var nr = rows.map(function (r) { return r.slice(); });
    var v = nr[i][j];
    nr[i] = j === 0 ? nr[i].slice(1) : nr[i].slice(0, -1);
    return { rows: nr, value: v };
  }

  var init = PRESETS[1], both = true, hist = [];
  function cur() { return hist.length ? hist[hist.length - 1] : { rows: init, a: 0, b: 0, mv: 0 }; }

  root.className = 'cte-root';
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage cte-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  ctr.appendChild(r1); ctr.appendChild(r2);
  [stats, stage, hint, ctr].forEach(function (x) { root.appendChild(x); });

  var modeBtn = btn('', function () { both = !both; hist = []; render(); });
  modeBtn.classList.add('vw-swap');
  modeBtn.innerHTML = '<span>' + T.both + '</span><span>' + T.front + '</span>';
  r1.appendChild(modeBtn);
  r1.appendChild(btn(T.undo, function () { hist.pop(); render(); }));
  r1.appendChild(btn(T.reset, function () { hist = []; render(); }));
  r1.appendChild(btn(T.rnd, function () {
    var k = 1 + Math.floor(Math.random() * MAXROWS), rows = [];
    for (var i = 0; i < k; i++) {
      var L = 1 + Math.floor(Math.random() * 4), r = [];
      for (var j = 0; j < L; j++) r.push(Math.floor(Math.random() * 10));
      rows.push(r);
    }
    init = rows; hist = []; render();
  }));
  PRESETS.forEach(function (p, idx) {
    var b = btn(T.preset + (idx + 1), function () { init = p; hist = []; render(); });
    b.setAttribute('aria-label', T.preset + (idx + 1) + ': ' + JSON.stringify(p));
    r2.appendChild(b);
  });

  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function btn(txt, f) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = txt; b.addEventListener('click', f); return b; }

  function render() {
    var s = cur();
    modeBtn.setAttribute('data-on', both ? '0' : '1');
    modeBtn.setAttribute('aria-label', both ? T.both : T.front);
    var left = s.rows.reduce(function (t, r) { return t + r.length; }, 0);
    var who = left ? (s.mv % 2 ? 'B' : 'A') : T.end;
    stats.textContent = T.turn + ': ' + who + ' ・ ' + T.a + ': ' + s.a + ' ・ ' + T.b + ': ' + s.b + ' ・ ' + T.diff + ': ' + (s.a - s.b);
    stage.innerHTML = '';
    var w = stage.clientWidth || 400, h = stage.clientHeight || 260;
    var cell = Math.max(28, Math.min(60, Math.floor((w - 70) / MAXLEN) - 6, Math.floor((h - 10) / MAXROWS) - 14));
    var legal = legalEnds(s.rows, both);
    s.rows.forEach(function (r, i) {
      var line = el('div', 'cte-line');
      var lab = el('span', 'cte-lab'); lab.textContent = T.row + (i + 1); line.appendChild(lab);
      var tr = el('div', 'cte-track'); tr.style.width = (MAXLEN * (cell + 6)) + 'px';
      r.forEach(function (v, j) {
        var ok = legal.some(function (m) { return m[0] === i && m[1] === j; });
        var c = el(ok ? 'button' : 'span', 'cte-cell' + (ok ? ' cte-ok' : ''));
        c.style.width = c.style.height = cell + 'px';
        c.style.fontSize = Math.round(cell * 0.42) + 'px';
        c.textContent = v;
        if (ok) {
          c.type = 'button';
          c.setAttribute('aria-label', T.take + ' ' + T.row + (i + 1) + ' ' + (j === 0 ? T.front_l : T.back_l) + ' ' + v);
          c.addEventListener('click', function () {
            var res = take(s.rows, i, j), A = s.mv % 2 === 0;
            hist.push({ rows: res.rows, a: s.a + (A ? res.value : 0), b: s.b + (A ? 0 : res.value), mv: s.mv + 1 });
            render();
          });
        }
        tr.appendChild(c);
      });
      line.appendChild(tr);
      stage.appendChild(line);
    });
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
