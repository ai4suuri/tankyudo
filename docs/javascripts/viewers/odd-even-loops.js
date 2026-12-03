// Viewer for odd-even-loops. Core: step(x, rule), walk(start, rule, M) are pure.
// Checked against check.py (Python): loop of 7 under 3x-1 = [7,20,10,5,14]; 3x+1 from 7 reaches 1,4,2.
(function () {
  var root = document.getElementById('odd-even-loops-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').toLowerCase().indexOf('ja') === 0;
  var T = ja ? {
    start: '出発', steps: '手数', status: '状態', run: '進行中', loop: 'ループ（長さ ', cut: '打ち切り（M=10^7 超え）',
    hint: '奇数の規則と出発点を選び、1手ずつ進めます。前に出た数に戻ると、その輪を色で示します。',
    step: '1手進む', toEnd: '繰り返しまで', reset: '最初から', minus: '出発点を1減らす', plus: '出発点を1増やす', rule: '奇数のとき'
  } : {
    start: 'Start', steps: 'Steps', status: 'Status', run: 'running', loop: 'loop (length ', cut: 'cut off (above M=10^7)',
    hint: 'Pick the odd rule and a start, then step. When a number repeats, its loop is highlighted.',
    step: 'Step', toEnd: 'Until repeat', reset: 'Reset', minus: 'Decrease start', plus: 'Increase start', rule: 'If odd'
  };
  var RULES = [[3, -1, '3x−1'], [3, 1, '3x+1'], [5, 1, '5x+1']];
  var M = 1e7;
  function step(x, r) { return x % 2 === 0 ? x / 2 : r[0] * x + r[1]; }

  var rule = RULES[0], start = 7, seq = [], seen = {}, state = 'run', loopFrom = -1;
  function reset() { seq = [start]; seen = {}; seen[start] = 0; state = 'run'; loopFrom = -1; }
  function adv() {
    if (state !== 'run') return;
    var y = step(seq[seq.length - 1], rule);
    if (y > M) { state = 'cut'; return; }
    if (seen.hasOwnProperty(y)) { state = 'loop'; loopFrom = seen[y]; return; }
    seen[y] = seq.length; seq.push(y);
  }

  root.className += ' oel-root';
  function el(t, c, p) { var e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; }
  var stats = el('div', 'vw-stats oel-stats', root); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage oel-stage', root);
  var hint = el('div', 'vw-hint', root); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls', root);
  var r1 = el('div', 'vw-row', ctr), r2 = el('div', 'vw-row', ctr), r3 = el('div', 'vw-row', ctr);
  el('span', 'oel-lab', r1).textContent = T.rule;
  var ruleBtns = RULES.map(function (r) {
    var b = el('button', 'vw-btn', r1); b.textContent = r[2]; b.setAttribute('aria-label', T.rule + ' ' + r[2]);
    b.onclick = function () { rule = r; reset(); draw(); }; return b;
  });
  var mb = el('button', 'vw-btn', r2); mb.textContent = '−'; mb.setAttribute('aria-label', T.minus);
  var inp = el('input', 'oel-in', r2); inp.type = 'number'; inp.min = 1; inp.value = start; inp.setAttribute('aria-label', T.start);
  var pb = el('button', 'vw-btn', r2); pb.textContent = '+'; pb.setAttribute('aria-label', T.plus);
  function setStart(v) { v = Math.max(1, Math.min(999999, Math.floor(v) || 1)); start = v; inp.value = v; reset(); draw(); }
  mb.onclick = function () { setStart(start - 1); };
  pb.onclick = function () { setStart(start + 1); };
  inp.onchange = function () { setStart(+inp.value); };
  var sb = el('button', 'vw-btn', r3); sb.textContent = T.step; sb.setAttribute('aria-label', T.step);
  sb.onclick = function () { adv(); draw(); };
  var eb = el('button', 'vw-btn', r3); eb.textContent = T.toEnd; eb.setAttribute('aria-label', T.toEnd);
  eb.onclick = function () { var k = 0; while (state === 'run' && k++ < 100000) adv(); draw(); };
  var rb = el('button', 'vw-btn', r3); rb.textContent = T.reset; rb.setAttribute('aria-label', T.reset);
  rb.onclick = function () { reset(); draw(); };

  function draw() {
    ruleBtns.forEach(function (b, i) { b.classList.toggle('oel-on', RULES[i] === rule); b.setAttribute('aria-pressed', RULES[i] === rule); });
    var st = state === 'run' ? T.run : state === 'cut' ? T.cut : T.loop + (seq.length - loopFrom) + (ja ? '）' : ')');
    stats.textContent = T.start + ' ' + start + ' · ' + T.steps + ' ' + (seq.length - 1) + ' · ' + T.status + ': ' + st;
    var w = stage.clientWidth || 400, h = stage.clientHeight || 260;
    var cols = Math.max(3, Math.floor((w - 8) / 76)), rows = Math.max(2, Math.floor((h - 8) / 30));
    var cap = cols * rows, from = Math.max(0, seq.length - cap);
    stage.innerHTML = '';
    for (var i = from; i < seq.length; i++) {
      var c = el('span', 'oel-chip', stage); c.textContent = seq[i];
      if (state === 'loop' && i >= loopFrom) c.classList.add('oel-loop');
      if (i === seq.length - 1) c.classList.add('oel-last');
    }
    if (from > 0) stage.firstChild.textContent = '… ' + seq[from];
  }
  reset();
  new ResizeObserver(function () { draw(); }).observe(stage);
  draw();
})();
