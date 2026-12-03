// Viewer for "random-hoop-ball-cards". Pure core: judge(stack, n) — checked against verify.py's swish rule.
(function () {
  var root = document.getElementById('random-hoop-ball-cards-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    n: 'positions n', m: 'cards m', hand: 'hand', st: 'stacked', ok: 'match', yes: 'yes', no: 'no', none: '—',
    hint: 'Click a card: not taken → in hand → stacked → not taken. "Draw" takes m random cards.',
    draw: 'Draw m cards', clear: 'Clear', nm: 'n −', np: 'n +', mm: 'm −', mp: 'm +',
    card: function (a, b, s) { return 'card hoop ' + a + ' ball ' + b + ', ' + s; },
    s0: 'not taken', s1: 'in hand', s2: 'stacked'
  } : {
    n: '位置 n', m: '枚数 m', hand: '手元', st: '重ねた', ok: 'そろい', yes: 'はい', no: 'いいえ', none: '—',
    hint: 'カードを押すと「取らない→手元→重ねる→取らない」と変わります。「引く」で m 枚を無作為に取ります。',
    draw: 'm 枚引く', clear: '消す', nm: 'n を減らす', np: 'n を増やす', mm: 'm を減らす', mp: 'm を増やす',
    card: function (a, b, s) { return 'カード 輪' + a + ' 玉' + b + '、' + s; },
    s0: '取らない', s1: '手元', s2: '重ねた'
  };
  // pure: is the stacked set a "match"? (nonempty; each position none, or exactly 1 hoop & 1 ball)
  function judge(cards, n) {
    if (!cards.length) return null;
    var h = [], b = [];
    for (var i = 0; i <= n; i++) { h[i] = 0; b[i] = 0; }
    cards.forEach(function (c) { h[c[0]]++; b[c[1]]++; });
    for (i = 1; i <= n; i++) if (!((h[i] === 0 && b[i] === 0) || (h[i] === 1 && b[i] === 1))) return false;
    return true;
  }
  var n = 4, m = 3, state = {};
  function cards() { var r = []; for (var a = 1; a <= n; a++) for (var b = 1; b <= n; b++) if (a !== b) r.push([a, b]); return r; }
  function key(c) { return c[0] + ',' + c[1]; }
  root.className += ' vw rhb';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage rhb-stage"><div class="rhb-deck"></div><div class="rhb-sum"></div></div>' +
    '<div class="vw-hint"></div><div class="vw-controls"><div class="vw-row r1"></div><div class="vw-row r2"></div></div>';
  var stats = root.querySelector('.vw-stats'), deck = root.querySelector('.rhb-deck'), sum = root.querySelector('.rhb-sum');
  root.querySelector('.vw-hint').textContent = T.hint;
  function btn(row, label, aria, f) { var e = document.createElement('button'); e.className = 'vw-btn'; e.textContent = label; e.setAttribute('aria-label', aria); e.onclick = f; root.querySelector(row).appendChild(e); }
  btn('.r1', '−', T.nm, function () { if (n > 3) { n--; state = {}; m = Math.min(m, n * (n - 1)); render(); } });
  btn('.r1', '+', T.np, function () { if (n < 5) { n++; state = {}; render(); } });
  btn('.r1', '−', T.mm, function () { if (m > 1) { m--; render(); } });
  btn('.r1', '+', T.mp, function () { if (m < n * (n - 1)) { m++; render(); } });
  btn('.r2', T.draw, T.draw, function () {
    var cs = cards(); state = {};
    for (var i = cs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = cs[i]; cs[i] = cs[j]; cs[j] = t; }
    cs.slice(0, m).forEach(function (c) { state[key(c)] = 1; }); render();
  });
  btn('.r2', T.clear, T.clear, function () { state = {}; render(); });
  function cardEl(c, s) {
    var e = document.createElement('button');
    e.className = 'rhb-card rhb-s' + s;
    e.setAttribute('aria-label', T.card(c[0], c[1], [T.s0, T.s1, T.s2][s]));
    for (var p = 1; p <= n; p++) {
      var d = document.createElement('span'); d.className = 'rhb-cell';
      d.textContent = p === c[0] ? '○' : p === c[1] ? '●' : '';
      e.appendChild(d);
    }
    return e;
  }
  function render() {
    deck.innerHTML = '';
    var stack = [], hand = 0;
    cards().forEach(function (c) {
      var s = state[key(c)] || 0; if (s) hand++; if (s === 2) stack.push(c);
      var e = cardEl(c, s);
      e.onclick = function () { state[key(c)] = (s + 1) % 3; render(); var f = deck.querySelector('[data-k="' + key(c) + '"]'); if (f) f.focus(); };
      e.setAttribute('data-k', key(c));
      deck.appendChild(e);
    });
    // overlay summary per position
    sum.innerHTML = '';
    for (var p = 1; p <= n; p++) {
      var h = 0, b = 0; stack.forEach(function (c) { if (c[0] === p) h++; if (c[1] === p) b++; });
      var d = document.createElement('span');
      d.className = 'rhb-pos' + ((h === b && h <= 1) ? '' : ' rhb-bad');
      d.textContent = p + ': ' + '○'.repeat(h) + '●'.repeat(b);
      sum.appendChild(d);
    }
    var j = judge(stack, n);
    stats.textContent = T.n + ' ' + n + ' / ' + T.m + ' ' + m + ' / ' + T.hand + ' ' + hand + ' / ' + T.st + ' ' + stack.length + ' / ' + T.ok + ' ' + (j === null ? T.none : j ? T.yes : T.no);
    fit();
  }
  function fit() { var w = deck.clientWidth || 400; var cw = Math.max(14, Math.min(26, Math.floor((w / 5 - 12) / n))); root.style.setProperty('--rhb-cw', cw + 'px'); }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(root);
  render();
})();
