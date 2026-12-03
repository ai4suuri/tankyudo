// Viewer: card hopping, erasing exactly one shared symbol per move.
(function () {
  var root = document.getElementById('tiles-one-at-a-time-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    moves: 'Moves', warps: 'Warps', left: 'Symbols left',
    pick: 'Click a card to start there.', go: 'Click another card to move.',
    choose: 'Shared symbols: choose exactly one to erase.',
    warp: 'No shared symbol: warped.', done: 'All symbols erased!',
    erased: 'Erased ', reset: 'Reset', undo: 'Undo', preset: 'Set:', rand: 'Random',
    card: 'Card ', cur: ' (current)', erase: 'Erase '
  } : {
    moves: '手数', warps: 'ワープ', left: '残りの図柄',
    pick: 'カードを押して、そこから始めます。', go: '別のカードを押して移ります。',
    choose: '共通の図柄があります。消す図柄をちょうど一つ選びます。',
    warp: '共通の図柄が無いのでワープしました。', done: 'すべての図柄を消せました。',
    erased: '消した図柄：', reset: '最初から', undo: '一手戻す', preset: '組：', rand: 'ランダム',
    card: 'カード ', cur: '（いまいる）', erase: '消す：'
  };
  var PRESETS = [['ab', 'a', 'b'], ['ab', 'ab'], ['abc', 'ab', 'c'], ['abc', 'abc', 'a', 'a']];

  // pure core
  function common(a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }
  function move(state, j, sym) {
    var cards = state.cards.map(function (c) { return c.slice(); });
    var c = state.cur, warp = false;
    if (sym) { cards[c] = cards[c].filter(function (x) { return x !== sym; }); cards[j] = cards[j].filter(function (x) { return x !== sym; }); }
    else warp = true;
    return { cards: cards, cur: j, moves: state.moves + 1, warps: state.warps + (warp ? 1 : 0) };
  }
  function left(state) { return state.cards.reduce(function (s, c) { return s + c.length; }, 0); }

  var init, state, hist, pending, msg;
  function load(p) { init = p.map(function (s) { return s.split(''); }); state = { cards: init.map(function (c) { return c.slice(); }), cur: -1, moves: 0, warps: 0 }; hist = []; pending = -1; msg = T.pick; render(); }

  root.innerHTML = '';
  root.className = 'tz-root';
  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  var stats = el('div', 'vw-stats', root); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage tz-stage', root);
  var hint = el('div', 'vw-hint', root);
  var ctr = el('div', 'vw-controls', root);
  var row1 = el('div', 'vw-row', ctr), row2 = el('div', 'vw-row', ctr), row3 = el('div', 'vw-row', ctr);
  function btn(label, parent, fn) { var b = el('button', 'vw-btn', parent); b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = fn; return b; }
  var symRow = el('span', 'tz-syms', row1);
  btn(T.undo, row2, function () { if (hist.length) { state = hist.pop(); pending = -1; msg = state.cur < 0 ? T.pick : T.go; render(); } });
  btn(T.reset, row2, function () { load(init.map(function (c) { return c.join(''); })); });
  el('span', 'tz-lbl', row3).textContent = T.preset;
  PRESETS.forEach(function (p) { btn(p.join(' '), row3, function () { load(p); }); });
  btn(T.rand, row3, function () {
    var n = 2 + Math.floor(Math.random() * 3), p = [];
    for (var i = 0; i < n; i++) { var s = ''; while (!s) { s = ''; 'abc'.split('').forEach(function (x) { if (Math.random() < 0.5) s += x; }); } p.push(s); }
    load(p);
  });

  function click(j) {
    if (state.cur < 0) { state = { cards: state.cards, cur: j, moves: 0, warps: 0 }; msg = T.go; render(); return; }
    if (j === state.cur) return;
    var com = common(state.cards[state.cur], state.cards[j]);
    if (com.length === 0) { hist.push(state); state = move(state, j, null); msg = T.warp; pending = -1; }
    else if (com.length === 1) { hist.push(state); state = move(state, j, com[0]); msg = T.erased + com[0]; pending = -1; }
    else { pending = j; msg = T.choose; }
    if (left(state) === 0) msg = T.done;
    render();
  }
  function choose(sym) { hist.push(state); state = move(state, pending, sym); pending = -1; msg = left(state) === 0 ? T.done : T.erased + sym; render(); }

  function render() {
    stats.textContent = T.moves + ' ' + state.moves + ' / ' + T.warps + ' ' + state.warps + ' / ' + T.left + ' ' + left(state);
    hint.textContent = msg;
    stage.innerHTML = '';
    var w = stage.clientWidth || 400, n = state.cards.length;
    var cw = Math.max(56, Math.min(110, Math.floor((w - 16) / n) - 10));
    state.cards.forEach(function (c, j) {
      var b = el('button', 'tz-card', stage); b.type = 'button';
      b.style.width = cw + 'px';
      if (j === state.cur) b.className += ' tz-cur';
      if (j === pending) b.className += ' tz-pend';
      init[j].forEach(function (s) { var sp = el('span', 'tz-sym' + (c.indexOf(s) < 0 ? ' tz-gone' : ''), b); sp.textContent = s; });
      b.setAttribute('aria-label', T.card + (j + 1) + ': ' + (c.join(' ') || '-') + (j === state.cur ? T.cur : ''));
      b.onclick = function () { click(j); };
    });
    symRow.innerHTML = '';
    if (pending >= 0) common(state.cards[state.cur], state.cards[pending]).forEach(function (s) { btn(T.erase + s, symRow, function () { choose(s); }); });
    else { var ph = el('span', 'tz-ph', symRow); ph.textContent = ' '; }
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  load(PRESETS[2]);
})();
