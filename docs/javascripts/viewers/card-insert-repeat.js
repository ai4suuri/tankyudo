(function () {
  'use strict';
  var root = document.getElementById('card-insert-repeat-viewer');
  if (!root) return;

  // ---- pure core ----
  // card: {c:'R'|'B', n:number}; step(row, i) applies step i (1-based) and returns new row
  function step(row, i) {
    var s = row.slice();
    var c = s.pop();
    if (c.c === 'B') s.splice(i - 1, 0, c); else s.unshift(c);
    return s;
  }
  function round(row) { var s = row; for (var i = 1; i <= row.length; i++) s = step(s, i); return s; }
  function fmt(row) { return row.map(function (x) { return (x.c === 'R' ? 'R' : 'B') + x.n; }).join(' '); }
  // self-check vs. verify.py: RBRBR -> R1 R3 R5 B4 B2 ; BBB -> B3 B2 B1
  (function () {
    function lab(s) { return s.split('').map(function (c, i) { return { c: c, n: i + 1 }; }); }
    if (fmt(round(lab('RBRBR'))) !== 'R1 R3 R5 B4 B2' || fmt(round(lab('BBB'))) !== 'B3 B2 B1') console.warn('viewer core mismatch');
  })();

  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    m: '枚数 m', rnd: '巡目', st: '手', red: '赤', black: '黒',
    hint0: 'カードを押すと色が変わります（0巡目の最初だけ）。「1手」か「1巡」で進めます。',
    hint1: '右端のカードを抜き、黒なら左から i 番目へ、赤なら左端へ差し込みます。',
    one: '1手', all: '1巡', reset: '最初に戻す', minus: '枚数を減らす', plus: '枚数を増やす', hist: '過去の巡目'
  } : {
    m: 'cards m', rnd: 'round', st: 'step', red: 'red', black: 'black',
    hint0: 'Click a card to change its color (only before round 1). Advance with "Step" or "Round".',
    hint1: 'Take the rightmost card: black goes to position i from the left, red to the left end.',
    one: 'Step', all: 'Round', reset: 'Reset', minus: 'Fewer cards', plus: 'More cards', hist: 'Past rounds'
  };

  var m = 5, colors = ['R', 'B', 'R', 'B', 'R'];
  var row, r, i, hist, last;
  function init() {
    row = colors.slice(0, m).map(function (c, k) { return { c: c, n: k + 1 }; });
    r = 0; i = 1; hist = [fmtL(row)]; last = -1;
  }
  function fmtL(rw) { return rw.map(function (x) { return (x.c === 'R' ? T.red : T.black) + x.n; }).join(' '); }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('cir-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage cir-stage');
  var hint = el('div', 'vw-hint');
  var controls = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  function btn(txt, label, fn) { var b = el('button', 'vw-btn', txt); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }
  var bMinus = btn('−', T.minus, function () { if (m > 1) { m--; init(); draw(); } });
  var mLab = el('span', 'cir-mlab');
  var bPlus = btn('+', T.plus, function () { if (m < 9) { m++; while (colors.length < m) colors.push('R'); init(); draw(); } });
  row1.append(bMinus, mLab, bPlus);
  row2.append(
    btn(T.one, T.one, function () { doStep(); draw(); }),
    btn(T.all, T.all, function () { do { doStep(); } while (i !== 1); draw(); }),
    btn(T.reset, T.reset, function () { init(); draw(); })
  );
  controls.append(row1, row2);
  root.append(stats, stage, hint, controls);

  function doStep() {
    var moved = row[row.length - 1];
    row = step(row, i);
    last = row.indexOf(moved);
    i++;
    if (i > m) { i = 1; r++; hist.push(fmtL(row)); }
  }

  var cardsBox = el('div', 'cir-cards'), histBox = el('div', 'cir-hist');
  stage.append(cardsBox, histBox);

  function draw() {
    stats.textContent = T.m + ' = ' + m + '　' + T.rnd + ': ' + r + '　' + T.st + ': ' + (i - 1) + '/' + m;
    mLab.textContent = T.m + ' = ' + m;
    var editable = r === 0 && i === 1;
    hint.textContent = editable ? T.hint0 : T.hint1;
    cardsBox.innerHTML = '';
    var w = stage.clientWidth || 400;
    var cw = Math.max(28, Math.min(56, Math.floor((w - 20) / m) - 6));
    row.forEach(function (x, k) {
      var c = el('button', 'cir-card ' + (x.c === 'R' ? 'cir-red' : 'cir-black') + (k === last ? ' cir-last' : ''));
      c.type = 'button';
      c.style.width = cw + 'px'; c.style.height = Math.round(cw * 1.4) + 'px';
      c.innerHTML = '<span class="cir-n">' + x.n + '</span>';
      c.setAttribute('aria-label', (k + 1) + ': ' + (x.c === 'R' ? T.red : T.black) + ' ' + x.n);
      if (editable) {
        c.addEventListener('click', function () { colors[x.n - 1] = colors[x.n - 1] === 'R' ? 'B' : 'R'; init(); draw(); });
      } else c.disabled = true;
      cardsBox.appendChild(c);
    });
    histBox.innerHTML = '';
    histBox.appendChild(el('div', 'cir-hhead', T.hist));
    var start = Math.max(0, hist.length - 6);
    for (var k = start; k < hist.length; k++) histBox.appendChild(el('div', 'cir-hline', k + ': ' + hist[k]));
  }
  init(); draw();
  if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(stage);
})();
