// Round-table drink swap viewer. Core pure functions: swapAdj, mismatches.
(function () {
  var root = document.getElementById('drink-swap-round-table-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    swaps: 'Swaps', wrong: 'Wrong drinks', done: 'All correct!',
    hint: 'Outer letter = order, inner disc = drink. Click a button between two neighbours to swap.',
    order: 'Order', shuffle: 'New delivery', reset: 'Undo all', undo: 'Undo',
    swapLbl: function (i, j) { return 'Swap seats ' + (i + 1) + ' and ' + (j + 1); }
  } : {
    swaps: '交換', wrong: '違う人', done: '全員そろった',
    hint: '外の文字が注文、内の円が手元の飲み物。隣どうしの間のボタンで交換します。',
    order: '注文', shuffle: '配り直す', reset: '最初に戻す', undo: '1手戻す',
    swapLbl: function (i, j) { return '席' + (i + 1) + 'と席' + (j + 1) + 'を交換'; }
  };
  var PRESETS = ['AABB', 'ABAB', 'AAABBB', 'AABBCC', 'ABCABC', 'AABBCCDD'];
  var COL = { A: '#d9822b', B: '#3a7bd5', C: '#3aa564', D: '#a04ac8' };

  function swapAdj(s, i) { var n = s.length, j = (i + 1) % n, a = s.slice(); var t = a[i]; a[i] = a[j]; a[j] = t; return a; }
  function mismatches(order, s) { var c = 0; for (var i = 0; i < s.length; i++) if (order[i] !== s[i]) c++; return c; }
  function shuffled(order) {
    var a = order.split('');
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var order = PRESETS[0], start, cur, hist;
  function newDeal() { start = shuffled(order); cur = start.slice(); hist = []; }
  newDeal();

  root.className = 'dsw-viewer';
  root.innerHTML = '';
  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  var stats = el('div', 'vw-stats', root); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage dsw-stage', root);
  var hint = el('div', 'vw-hint', root); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls', root);
  var r1 = el('div', 'vw-row', ctr);
  var lab = el('label', 'dsw-label', r1); lab.textContent = T.order + ' ';
  var sel = el('select', 'dsw-select', lab);
  PRESETS.forEach(function (p) { var o = el('option', '', sel); o.value = p; o.textContent = p.split('').join(','); });
  var r2 = el('div', 'vw-row', ctr);
  function btn(txt, f) { var b = el('button', 'vw-btn', r2); b.type = 'button'; b.textContent = txt; b.addEventListener('click', f); return b; }
  btn(T.undo, function () { if (hist.length) { cur = hist.pop(); render(); } });
  btn(T.reset, function () { cur = start.slice(); hist = []; render(); });
  btn(T.shuffle, function () { newDeal(); render(); });
  sel.addEventListener('change', function () { order = sel.value; newDeal(); render(); });

  function render() {
    var n = cur.length, w = Math.min(stage.clientWidth || 320, 360), h = 300;
    var cx = (stage.clientWidth || w) / 2, cy = h / 2, R = Math.min(w, h) / 2 - 42;
    var m = mismatches(order, cur);
    stats.textContent = T.swaps + ': ' + hist.length + '　' + T.wrong + ': ' + m + (m === 0 ? '　' + T.done : '');
    var ns = 'http://www.w3.org/2000/svg';
    stage.innerHTML = '';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '100%'); svg.setAttribute('height', h);
    stage.appendChild(svg);
    function mk(t, attrs, txt) { var e = document.createElementNS(ns, t); for (var k in attrs) e.setAttribute(k, attrs[k]); if (txt != null) e.textContent = txt; svg.appendChild(e); return e; }
    mk('circle', { cx: cx, cy: cy, r: R - 26, 'class': 'dsw-table' });
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + 2 * Math.PI * i / n;
      var x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
      var ox = cx + (R + 26) * Math.cos(a), oy = cy + (R + 26) * Math.sin(a);
      mk('text', { x: ox, y: oy + 5, 'class': 'dsw-order', 'text-anchor': 'middle' }, order[i]);
      mk('circle', { cx: x, cy: y, r: 16, fill: COL[cur[i]], 'class': 'dsw-drink' + (cur[i] === order[i] ? '' : ' dsw-wrong') });
      mk('text', { x: x, y: y + 5, 'class': 'dsw-dl', 'text-anchor': 'middle' }, cur[i]);
      var b = -Math.PI / 2 + 2 * Math.PI * (i + 0.5) / n;
      var bx = cx + R * Math.cos(b), by = cy + R * Math.sin(b);
      (function (i) {
        var g = mk('g', { 'class': 'dsw-sw', tabindex: 0, role: 'button', 'aria-label': T.swapLbl(i, (i + 1) % n) });
        var c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', bx); c.setAttribute('cy', by); c.setAttribute('r', 10); g.appendChild(c);
        var t = document.createElementNS(ns, 'text'); t.setAttribute('x', bx); t.setAttribute('y', by + 4); t.setAttribute('text-anchor', 'middle'); t.textContent = '⇄'; g.appendChild(t);
        function go() { hist.push(cur); cur = swapAdj(cur, i); render(); var f = stage.querySelectorAll('.dsw-sw')[i]; if (f) f.focus(); }
        g.addEventListener('click', go);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      })(i);
    }
  }
  var lastW = 0;
  new ResizeObserver(function () { if (stage.clientWidth !== lastW) { lastW = stage.clientWidth; render(); } }).observe(stage);
  render();
})();
