(function () {
  var root = document.getElementById('coin-flip-bst-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    ins: 'Inserted', avg: 'Average depth', coin: 'Coin flips',
    inc: 'Increasing', con: 'Converging', pair: 'Pairs',
    next: 'Insert next', tail: 'Tail (go up)', head: 'Head (stop)',
    rand: 'Random coin', reset: 'Restart', n: 'n = ',
    h0: 'Press "Insert next" to add the next number of the order.',
    hCoin: 'Flip at the marked node: tail moves to its parent, head lifts it one level.',
    hDone: 'All numbers are in. Try other coin outcomes or another order.',
    hRoot: 'Reached the root, so nothing changes. Insert the next number.',
    hRot: 'The marked node was lifted one level. Insert the next number.',
    hFirst: 'The first number becomes the root; no coin is flipped.',
    stage: 'Binary search tree'
  } : {
    ins: '入れた数', avg: '深さの平均', coin: 'コインの回数',
    inc: '増加列', con: '収束列', pair: 'ペア列',
    next: '次を入れる', tail: '裏（親へ）', head: '表（止まる）',
    rand: 'コインを投げる', reset: '最初から', n: 'n = ',
    h0: '「次を入れる」で、順番の次の数を木に入れます。',
    hCoin: '印の節でコインを投げます。裏なら親へ、表ならその節を1段持ち上げます。',
    hDone: '全部入りました。別のコインの出方や別の順番も試せます。',
    hRoot: '根に着いたので何もしません。次の数を入れてください。',
    hRot: '印の節を1段持ち上げました。次の数を入れてください。',
    hFirst: '最初の数は根になり、コインは投げません。',
    stage: '二分探索木'
  };

  // ---- pure functions ----
  function seqOf(kind, n) {
    var s = [], i;
    for (i = 1; i <= n / 2; i++) {
      if (kind === 'inc') { s.push(2 * i - 1, 2 * i); }
      else if (kind === 'con') { s.push(i, n + 1 - i); }
      else { s.push(2 * i, 2 * i - 1); }
    }
    return s;
  }
  function clone(t) { return { p: Object.assign({}, t.p), l: Object.assign({}, t.l), r: Object.assign({}, t.r), root: t.root }; }
  function insert(t, x) {
    t = clone(t);
    if (t.root == null) { t.root = x; t.p[x] = null; return t; }
    var c = t.root;
    for (;;) {
      if (x < c) { if (t.l[c] == null) { t.l[c] = x; break; } c = t.l[c]; }
      else { if (t.r[c] == null) { t.r[c] = x; break; } c = t.r[c]; }
    }
    t.p[x] = c; return t;
  }
  function rotateUp(t, v) {
    t = clone(t);
    var u = t.p[v], g = t.p[u], b;
    if (t.l[u] === v) { b = t.r[v]; t.l[u] = b; t.r[v] = u; }
    else { b = t.l[v]; t.r[u] = b; t.l[v] = u; }
    if (b != null) t.p[b] = u;
    t.p[u] = v; t.p[v] = g;
    if (g == null) t.root = v; else if (t.l[g] === u) t.l[g] = v; else t.r[g] = v;
    return t;
  }
  function depth(t, x) { var d = 0; while (t.p[x] != null) { x = t.p[x]; d++; } return d; }
  function avgDepth(t) {
    var ks = Object.keys(t.p); if (!ks.length) return null;
    var s = 0; ks.forEach(function (k) { s += depth(t, +k); });
    return { s: s, n: ks.length };
  }
  window.__coinBst = { insert: insert, rotateUp: rotateUp, avgDepth: avgDepth, seqOf: seqOf, depth: depth };

  // ---- state ----
  var kind = 'inc', N = 6, seq, tree, k, cur, flips, hint;
  function reset() {
    seq = seqOf(kind, N); tree = { p: {}, l: {}, r: {}, root: null }; k = 0; cur = null; flips = 0; hint = T.h0; render();
  }

  // ---- DOM ----
  root.innerHTML = '';
  root.classList.add('cbv');
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage cbv-stage'); stage.setAttribute('role', 'img'); stage.setAttribute('aria-label', T.stage);
  var hintEl = el('div', 'vw-hint');
  var ctr = el('div', 'vw-controls');
  root.append(stats, stage, hintEl, ctr);
  function btn(label, fn) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row'), r3 = el('div', 'vw-row');
  ctr.append(r1, r2, r3);
  var kindBtns = {};
  [['inc', T.inc], ['con', T.con], ['pair', T.pair]].forEach(function (a) {
    var b = btn(a[1], function () { kind = a[0]; reset(); }); kindBtns[a[0]] = b; r1.appendChild(b);
  });
  var nBtn = btn(T.n + N, function () { N = N >= 8 ? 2 : N + 2; reset(); });
  r1.appendChild(nBtn);
  var bNext = btn(T.next, function () {
    if (cur != null || k >= seq.length) return;
    var x = seq[k++]; tree = insert(tree, x);
    if (tree.root === x) { hint = T.hFirst; cur = null; }
    else { cur = x; hint = T.hCoin; }
    if (k >= seq.length && cur == null) hint = T.hDone;
    render();
  });
  var bTail = btn(T.tail, function () { coin(true); });
  var bHead = btn(T.head, function () { coin(false); });
  r2.append(bNext, bTail, bHead);
  r3.append(btn(T.rand, function () { coin(Math.random() < 0.5); }), btn(T.reset, reset));
  function coin(tail) {
    if (cur == null) return;
    flips++;
    if (tail) {
      cur = tree.p[cur];
      if (tree.p[cur] == null) { cur = null; hint = T.hRoot; }
    } else {
      tree = rotateUp(tree, cur); hint = T.hRot; var c = cur; cur = null; lastRot = c;
    }
    if (cur == null && k >= seq.length) hint = T.hDone;
    render();
  }
  var lastRot = null;

  function layout(t) {
    var pos = {}, i = 0, maxD = 0;
    (function walk(x, d) {
      if (x == null) return;
      walk(t.l[x], d + 1); pos[x] = { i: i++, d: d }; if (d > maxD) maxD = d; walk(t.r[x], d + 1);
    })(t.root, 0);
    return { pos: pos, cnt: i, maxD: maxD };
  }
  var NS = 'http://www.w3.org/2000/svg';
  function draw() {
    var W = stage.clientWidth || 400, H = stage.clientHeight || 260;
    stage.innerHTML = '';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('aria-hidden', 'true');
    stage.appendChild(svg);
    if (tree.root == null) return;
    var L = layout(tree), cols = Math.max(N, 1), rows = Math.max(N - 1, 1);
    var dx = (W - 20) / cols, dy = Math.min(44, (H - 24) / rows), rad = Math.max(7, Math.min(14, dx / 2.6, dy / 2.4));
    function xy(v) { var q = L.pos[v]; return [10 + dx * (v - 0.5), 12 + rad + q.d * dy * ((H - 24 - 2 * rad) / (dy * rows))]; }
    Object.keys(tree.p).forEach(function (k2) {
      var v = +k2, pa = tree.p[v]; if (pa == null) return;
      var a = xy(v), b = xy(pa), ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', a[0]); ln.setAttribute('y1', a[1]); ln.setAttribute('x2', b[0]); ln.setAttribute('y2', b[1]);
      ln.setAttribute('class', 'cbv-edge'); svg.appendChild(ln);
    });
    Object.keys(tree.p).forEach(function (k2) {
      var v = +k2, a = xy(v), g = document.createElementNS(NS, 'g');
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', a[0]); c.setAttribute('cy', a[1]); c.setAttribute('r', rad);
      c.setAttribute('class', 'cbv-node' + (v === cur ? ' cbv-cur' : '') + (v === seq[k - 1] ? ' cbv-new' : ''));
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', a[0]); tx.setAttribute('y', a[1] + rad * 0.38); tx.setAttribute('class', 'cbv-label');
      tx.setAttribute('font-size', rad * 1.1); tx.textContent = v;
      g.append(c, tx); svg.appendChild(g);
    });
  }
  function render() {
    var a = avgDepth(tree);
    stats.textContent = T.ins + ' ' + k + '/' + N + ' ・ ' + T.avg + ' ' + (a ? a.s + '/' + a.n : '–') + ' ・ ' + T.coin + ' ' + flips;
    hintEl.textContent = hint;
    nBtn.textContent = T.n + N; nBtn.setAttribute('aria-label', T.n + N);
    Object.keys(kindBtns).forEach(function (q) { kindBtns[q].setAttribute('aria-pressed', q === kind ? 'true' : 'false'); });
    bNext.disabled = cur != null || k >= seq.length;
    bTail.disabled = bHead.disabled = cur == null;
    draw();
  }
  if (window.ResizeObserver) new ResizeObserver(draw).observe(stage);
  reset();
})();
