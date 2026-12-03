/* Swish viewer: 36 card types on a 4x3 grid. Pick cards and check whether they contain a swish.
   Core functions (makeCards, hasSwish) were checked against check.py:
   36 types, 14 swish pairs out of 630, 578 swish triples out of 7140. */
(function () {
  var root = document.getElementById('swish-random-hand-viewer');
  if (!root) return;
  var H = 4, W = 3;
  function syms(r, c) { return [[r, c], [r, W - 1 - c], [H - 1 - r, c], [H - 1 - r, W - 1 - c]]; }
  function makeCards() {
    var seen = {}, cards = [];
    for (var p = 0; p < 12; p++) for (var q = 0; q < 12; q++) {
      if (p === q) continue;
      var P = syms(Math.floor(p / W), p % W), Q = syms(Math.floor(q / W), q % W), ors = [];
      for (var i = 0; i < 4; i++) ors.push((P[i][0] * W + P[i][1]) + '-' + (Q[i][0] * W + Q[i][1]));
      var key = ors.slice().sort().join(',');
      if (seen[key]) continue;
      seen[key] = 1;
      cards.push({ p: p, c: q, ors: ors.filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (s) { return s.split('-').map(Number); }) });
    }
    return cards;
  }
  function hasSwish(cards, sel) {
    var out = {};
    sel.forEach(function (k) { cards[k].ors.forEach(function (e) { (out[e[0]] = out[e[0]] || []).push([e[1], k]); }); });
    function dfs(s, v, vis, used) {
      var L = out[v] || [];
      for (var i = 0; i < L.length; i++) {
        var b = L[i][0], k = L[i][1];
        if (used[k]) continue;
        if (b === s) return true;
        if (vis[b] || b < s) continue;
        vis[b] = 1; used[k] = 1;
        if (dfs(s, b, vis, used)) return true;
        vis[b] = 0; used[k] = 0;
      }
      return false;
    }
    for (var s = 0; s < 12; s++) { var vis = {}; vis[s] = 1; if (dfs(s, s, vis, {})) return true; }
    return false;
  }
  var CARDS = makeCards();
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    n: '選んだ枚数', sw: 'スウィッシュ', yes: 'あり', no: 'なし',
    hint: 'カードを押して選ぶ・外す。選んだ中から2枚以上で重ね方が作れるかを判定します。',
    draw: '無作為に k 枚', clear: '全部外す', minus: 'k を減らす', plus: 'k を増やす',
    card: function (i) { return 'カード ' + (i + 1); }
  } : {
    n: 'Selected', sw: 'Swish', yes: 'yes', no: 'no',
    hint: 'Click cards to pick or drop them. The viewer checks whether 2 or more picked cards form a swish.',
    draw: 'Draw k at random', clear: 'Clear', minus: 'decrease k', plus: 'increase k',
    card: function (i) { return 'Card ' + (i + 1); }
  };
  var sel = {}, k = 6;
  root.innerHTML = '';
  root.classList.add('sw-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage sw-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var controls = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  var bm = btn('−', T.minus, function () { if (k > 2) k--; upd(); });
  var kv = el('span', 'sw-k');
  var bp = btn('+', T.plus, function () { if (k < 36) k++; upd(); });
  var bd = btn(T.draw, T.draw, function () {
    sel = {}; var a = []; for (var i = 0; i < 36; i++) a.push(i);
    for (var j = 0; j < k; j++) { var r = j + Math.floor(Math.random() * (36 - j)); var t = a[j]; a[j] = a[r]; a[r] = t; sel[a[j]] = 1; }
    upd();
  });
  var bc = btn(T.clear, T.clear, function () { sel = {}; upd(); });
  row1.append(bm, kv, bp, bd); row2.append(bc);
  controls.append(row1, row2);
  root.append(stats, stage, hint, controls);
  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function btn(txt, lab, f) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', lab); b.onclick = f; return b; }
  var cardEls = [];
  function build() {
    stage.innerHTML = ''; cardEls = [];
    CARDS.forEach(function (cd, i) {
      var b = el('button', 'sw-card'); b.type = 'button';
      for (var x = 0; x < 12; x++) {
        var c = el('span', 'sw-cell');
        if (x === cd.p) c.classList.add('sw-pt');
        if (x === cd.c) c.classList.add('sw-ci');
        b.appendChild(c);
      }
      b.onclick = function () { if (sel[i]) delete sel[i]; else sel[i] = 1; upd(); };
      stage.appendChild(b); cardEls.push(b);
    });
    upd();
  }
  function upd() {
    var list = Object.keys(sel).map(Number);
    cardEls.forEach(function (b, i) {
      b.classList.toggle('sw-on', !!sel[i]);
      b.setAttribute('aria-pressed', sel[i] ? 'true' : 'false');
      b.setAttribute('aria-label', T.card(i));
    });
    kv.textContent = 'k = ' + k;
    stats.textContent = T.n + ': ' + list.length + '　' + T.sw + ': ' + (hasSwish(CARDS, list) ? T.yes : T.no);
  }
  build();
  var lastW = 0;
  new ResizeObserver(function () { var w = stage.clientWidth; if (w !== lastW) { lastW = w; upd(); } }).observe(stage);
})();
