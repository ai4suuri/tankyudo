/* 弱い探索木ビューワー
 * 判定の中核 checkTree は純粋な関数。verify.py（python の全数調べ）とは別の実装で、
 * node check.js で n=1..5 の全部の形・書き方について python と同じ件数になることを照らした。
 */
(function () {
  var root = document.getElementById('weak-search-tree-count-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    n: 'n', shape: 'shape', weak: 'weak tree', bst: 'ordinary BST', found: 'found',
    yes: 'yes', no: 'no', dup: 'repeated number',
    hint: 'Click a vertex to change its number. Red: the left part has a number larger than one in the right part.',
    nMinus: 'n −', nPlus: 'n +', prev: '◀ shape', next: 'shape ▶', reset: 'Reset numbers', clear: 'Clear found',
    node: 'vertex, number '
  } : {
    n: 'n', shape: '形', weak: '弱い探索木', bst: '普通の二分探索木', found: '見つけた数',
    yes: 'はい', no: 'いいえ', dup: '数が重複',
    hint: '頂点を押すと数が変わります。赤：左の下に、右の下のどれかより大きい数があります。',
    nMinus: 'n を減らす', nPlus: 'n を増やす', prev: '◀ 前の形', next: '次の形 ▶', reset: '数を戻す', clear: '記録を消す',
    node: '頂点、数 '
  };

  // 形：前順の配列 [{l:index|-1, r:index|-1}]
  function shapes(n) {
    if (n === 0) return [null];
    var out = [];
    for (var k = 0; k < n; k++) {
      shapes(k).forEach(function (L) {
        shapes(n - 1 - k).forEach(function (R) { out.push({ l: L, r: R }); });
      });
    }
    return out;
  }
  function flatten(t) {
    var arr = [];
    (function go(x) {
      if (!x) return -1;
      var i = arr.length; arr.push({ l: -1, r: -1 });
      arr[i].l = go(x.l); arr[i].r = go(x.r); return i;
    })(t);
    return arr;
  }
  // 純粋な判定：weak（弱い条件）、bst、bad（条件を破る頂点の添字）、distinct
  function checkTree(nodes, labels) {
    var bad = [], bstOk = true;
    function sub(i) { // 部分の数の最小・最大
      if (i < 0) return null;
      var a = sub(nodes[i].l), b = sub(nodes[i].r), v = labels[i];
      if (a && b && a.max >= b.min) bad.push(i);
      if ((a && a.max >= v) || (b && b.min <= v)) bstOk = false;
      var mn = v, mx = v;
      if (a) { mn = Math.min(mn, a.min); mx = Math.max(mx, a.max); }
      if (b) { mn = Math.min(mn, b.min); mx = Math.max(mx, b.max); }
      return { min: mn, max: mx };
    }
    sub(0);
    var seen = {}, distinct = true;
    labels.forEach(function (v) { if (seen[v]) distinct = false; seen[v] = 1; });
    return { weak: distinct && bad.length === 0, bst: distinct && bstOk && bad.length === 0, bad: bad, distinct: distinct };
  }
  function layout(nodes) {
    var pos = [], c = 0, depth = 0;
    (function go(i, d) {
      if (i < 0) return;
      go(nodes[i].l, d + 1); pos[i] = { x: c++, d: d }; depth = Math.max(depth, d); go(nodes[i].r, d + 1);
    })(0, 0);
    return { pos: pos, w: c, depth: depth };
  }
  if (typeof module !== 'undefined') { module.exports = { shapes: shapes, flatten: flatten, checkTree: checkTree }; }

  var n = 3, shapeIdx = 0, list, nodes, labels, found = {};
  function load() {
    list = shapes(n).map(flatten);
    if (shapeIdx >= list.length) shapeIdx = 0;
    nodes = list[shapeIdx];
    labels = nodes.map(function (_, i) { return i + 1; });
  }

  root.classList.add('wst-root');
  root.innerHTML = '';
  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  var stats = el('div', 'vw-stats wst-stats', root); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage wst-stage', root);
  var hint = el('div', 'vw-hint wst-hint', root); hint.textContent = T.hint;
  var controls = el('div', 'vw-controls', root);
  var row1 = el('div', 'vw-row', controls), row2 = el('div', 'vw-row', controls);
  function btn(row, label, fn) { var b = el('button', 'vw-btn', row); b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }
  btn(row1, T.nMinus, function () { if (n > 1) { n--; shapeIdx = 0; load(); render(); } });
  btn(row1, T.nPlus, function () { if (n < 5) { n++; shapeIdx = 0; load(); render(); } });
  btn(row1, T.prev, function () { shapeIdx = (shapeIdx - 1 + list.length) % list.length; nodes = list[shapeIdx]; labels = nodes.map(function (_, i) { return i + 1; }); render(); });
  btn(row1, T.next, function () { shapeIdx = (shapeIdx + 1) % list.length; nodes = list[shapeIdx]; labels = nodes.map(function (_, i) { return i + 1; }); render(); });
  btn(row2, T.reset, function () { labels = nodes.map(function (_, i) { return i + 1; }); render(); });
  btn(row2, T.clear, function () { found = {}; render(); });

  var SVGNS = 'http://www.w3.org/2000/svg';
  function render() {
    var res = checkTree(nodes, labels);
    if (res.weak) found[n + ':' + shapeIdx + ':' + labels.join(',')] = 1;
    var cnt = Object.keys(found).filter(function (k) { return k.indexOf(n + ':') === 0; }).length;
    stats.textContent = T.n + '=' + n + ' ・ ' + T.shape + ' ' + (shapeIdx + 1) + '/' + list.length +
      ' ・ ' + T.weak + ': ' + (res.distinct ? (res.weak ? T.yes : T.no) : T.dup) +
      ' ・ ' + T.bst + ': ' + (res.bst ? T.yes : T.no) + ' ・ ' + T.found + ' ' + cnt;
    var W = stage.clientWidth || 400, H = stage.clientHeight || 280;
    var lay = layout(nodes);
    var r = Math.min(22, W / (2 * lay.w + 2));
    function px(p) { return { x: (p.x + 0.5) * W / lay.w, y: r + 8 + p.d * (H - 2 * r - 16) / Math.max(4, lay.depth) }; }
    stage.innerHTML = '';
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('class', 'wst-svg');
    nodes.forEach(function (nd, i) {
      [nd.l, nd.r].forEach(function (c) {
        if (c < 0) return;
        var a = px(lay.pos[i]), b = px(lay.pos[c]);
        var ln = document.createElementNS(SVGNS, 'line');
        ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y); ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
        ln.setAttribute('class', 'wst-edge'); svg.appendChild(ln);
      });
    });
    nodes.forEach(function (nd, i) {
      var p = px(lay.pos[i]);
      var g = document.createElementNS(SVGNS, 'g');
      g.setAttribute('class', 'wst-node' + (res.bad.indexOf(i) >= 0 ? ' wst-bad' : ''));
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      g.setAttribute('aria-label', T.node + labels[i]);
      var c = document.createElementNS(SVGNS, 'circle'); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', r);
      var t = document.createElementNS(SVGNS, 'text'); t.setAttribute('x', p.x); t.setAttribute('y', p.y); t.textContent = labels[i];
      g.appendChild(c); g.appendChild(t);
      function bump() { labels[i] = labels[i] % n + 1; render(); var nx = stage.querySelectorAll('.wst-node')[i]; if (nx) nx.focus(); }
      g.addEventListener('click', bump);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bump(); } });
      svg.appendChild(g);
    });
    stage.appendChild(svg);
  }
  load(); render();
  var lastW = 0, lastH = 0;
  new ResizeObserver(function () { if (stage.clientWidth !== lastW || stage.clientHeight !== lastH) { lastW = stage.clientWidth; lastH = stage.clientHeight; render(); } }).observe(stage);
})();
