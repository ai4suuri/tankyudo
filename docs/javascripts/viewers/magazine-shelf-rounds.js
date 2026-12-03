// Magazine shelf viewer. Core: step(p) — pure; checked against v.py (same rule, independent code) for n<=7 distributions.
(function () {
  var ID = 'magazine-shelf-rounds';
  var root = document.getElementById(ID + '-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    n: 'Magazines', r: 'Rounds', m: 'Marked now', sorted: 'Sorted',
    hint0: 'Click two magazines to swap them and build a start order. Marked ones (smaller than the left neighbour) are highlighted.',
    hintDone: 'The shelf reads 1, 2, …, n. Rounds done: ',
    step: 'Do 1 round', back: 'Back to start', shuffle: 'Shuffle', less: 'n −', more: 'n +',
    mag: 'Magazine ', marked: ' (marked)'
  } : {
    n: '冊数', r: 'ラウンド', m: '今の印', sorted: '整列',
    hint0: '2冊を順にクリックすると入れ替わり、最初の並びを作れます。印が付く雑誌（すぐ左より小さい）は色付きです。',
    hintDone: '左から 1,2,…,n になりました。かかったラウンド数：',
    step: '1ラウンド進める', back: '最初の並びに戻す', shuffle: 'でたらめに並べる', less: '冊数 −', more: '冊数 +',
    mag: '雑誌 ', marked: '（印）'
  };
  function marks(p) { var m = []; for (var i = 1; i < p.length; i++) if (p[i] < p[i - 1]) m.push(i); return m; }
  function step(p) {
    var mi = marks(p), ms = mi.map(function (i) { return p[i]; });
    var rest = p.filter(function (x, i) { return mi.indexOf(i) < 0; });
    var out = rest.slice();
    ms.forEach(function (x) { out.unshift(x); });
    return out;
  }
  function isSorted(p) { for (var i = 0; i < p.length; i++) if (p[i] !== i + 1) return false; return true; }
  var n = 5, start, cur, rounds, sel = -1;
  function init(p) { start = p.slice(); cur = p.slice(); rounds = 0; sel = -1; }
  function iota(k) { var a = []; for (var i = 1; i <= k; i++) a.push(i); return a; }
  init([3, 1, 5, 2, 4]);

  root.classList.add('mgv-root');
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage mgv-stage"></div>' +
    '<div class="vw-hint"></div><div class="vw-controls"><div class="vw-row"></div><div class="vw-row"></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'),
    hint = root.querySelector('.vw-hint'), rows = root.querySelectorAll('.vw-row');
  function btn(row, label, fn) { var b = document.createElement('button'); b.className = 'vw-btn'; b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = fn; row.appendChild(b); return b; }
  var bStep = btn(rows[0], T.step, function () { if (!isSorted(cur)) { cur = step(cur); rounds++; sel = -1; render(); } });
  btn(rows[0], T.back, function () { cur = start.slice(); rounds = 0; sel = -1; render(); });
  btn(rows[1], T.shuffle, function () { var p = iota(n); for (var i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = p[i]; p[i] = p[j]; p[j] = t; } init(p); render(); });
  btn(rows[1], T.less, function () { if (n > 2) { n--; init(iota(n).reverse()); render(); } });
  btn(rows[1], T.more, function () { if (n < 8) { n++; init(iota(n).reverse()); render(); } });

  function render() {
    var mi = marks(cur);
    stats.textContent = T.n + ' ' + n + ' ・ ' + T.r + ' ' + rounds + ' ・ ' + T.m + ' ' + mi.length + (isSorted(cur) ? ' ・ ' + T.sorted + ' ✓' : '');
    hint.textContent = isSorted(cur) ? T.hintDone + rounds : T.hint0;
    bStep.disabled = isSorted(cur);
    stage.innerHTML = '';
    var shelf = document.createElement('div'); shelf.className = 'mgv-shelf';
    var w = stage.clientWidth || 400, cw = Math.max(30, Math.min(56, Math.floor((w - 20) / n) - 6));
    cur.forEach(function (x, i) {
      var b = document.createElement('button'); b.type = 'button';
      var mk = mi.indexOf(i) >= 0;
      b.className = 'mgv-mag' + (mk ? ' mgv-marked' : '') + (sel === i ? ' mgv-sel' : '');
      b.style.width = cw + 'px'; b.style.height = Math.round(60 + 70 * x / n) + 'px';
      b.textContent = x;
      b.setAttribute('aria-label', T.mag + x + (mk ? T.marked : ''));
      b.onclick = function () {
        if (rounds > 0) { start = cur.slice(); rounds = 0; }
        if (sel < 0) sel = i; else { if (sel !== i) { var t = cur[sel]; cur[sel] = cur[i]; cur[i] = t; } sel = -1; start = cur.slice(); }
        render();
      };
      shelf.appendChild(b);
    });
    stage.appendChild(shelf);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
