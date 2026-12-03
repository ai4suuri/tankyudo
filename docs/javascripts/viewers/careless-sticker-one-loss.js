// Viewer: one-loss sticker collector vs independent-loss collector.
// Core step function `step` is pure (given random numbers). Checked against verify.py
// (Monte Carlo of the same rules gave mean ≈ 8 for n=2 and ≈ 20 for n=3 at p=1/2).
(function () {
  var root = document.getElementById('careless-sticker-one-loss-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    round: 'ラウンド', held: '手元', state: '状態', done: '完成', notyet: '未完成',
    hint0: '「1ラウンド」で、もらう→なくす を1回ずつ行います。完成したら「最初から」で始め直せます。',
    step: '1ラウンド', reset: '最初から', auto: '自動', stop: '停止',
    one: '1枚だけなくす', ind: '各シールが独立', n: '種類 n', p: '確率 p',
    got: '{a} をもらった', dup: '{a} はもう持っている', lostOne: '{a} をなくした', lostMany: 'なくした：{a}', none: 'なくさなかった',
    mode: 'なくし方'
  } : {
    round: 'Round', held: 'Held', state: 'State', done: 'complete', notyet: 'not yet',
    hint0: '"Round" does one draw then one loss step. Press "Restart" to begin again after completion.',
    step: 'Round', reset: 'Restart', auto: 'Auto', stop: 'Stop',
    one: 'lose one only', ind: 'each independently', n: 'types n', p: 'prob. p',
    got: 'got {a}', dup: 'already had {a}', lostOne: 'lost {a}', lostMany: 'lost: {a}', none: 'nothing lost',
    mode: 'Loss rule'
  };
  var NAMES = 'ABCDEFGH';
  // pure step: S boolean array, mode 'one'|'ind', rand() provider
  function step(S, mode, p, rand) {
    var n = S.length, s = S.slice();
    var c = Math.floor(rand() * n); var dup = s[c]; s[c] = true;
    var lost = [];
    if (mode === 'one') {
      if (rand() < p) {
        var h = []; for (var i = 0; i < n; i++) if (s[i]) h.push(i);
        if (h.length) { var j = h[Math.floor(rand() * h.length)]; s[j] = false; lost.push(j); }
      }
    } else {
      for (var k = 0; k < n; k++) if (s[k] && rand() < p) { s[k] = false; lost.push(k); }
    }
    return { S: s, drawn: c, dup: dup, lost: lost, done: s.every(Boolean) };
  }
  var st = { n: 3, p: 0.5, mode: 'one', S: [], t: 0, last: null, done: false, timer: null };
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('ccl-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage ccl-stage');
  var hint = el('div', 'vw-hint');
  var ctr = el('div', 'vw-controls');
  root.append(stats, stage, hint, ctr);
  function btn(label, fn, aria) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.setAttribute('aria-label', aria || label); b.onclick = fn; return b; }
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row'), r3 = el('div', 'vw-row');
  var bStep = btn(T.step, doStep);
  var bAuto = el('button', 'vw-btn vw-swap'); bAuto.type = 'button';
  var sa = el('span', 'ccl-a', T.auto), sb = el('span', 'ccl-b', T.stop); bAuto.append(sa, sb);
  bAuto.setAttribute('aria-label', T.auto); bAuto.onclick = toggleAuto;
  r1.append(bStep, bAuto, btn(T.reset, reset));
  r2.append(el('span', 'ccl-lab', T.n));
  var nBtns = [];
  [2, 3, 4, 5, 6].forEach(function (v) { var b = btn(String(v), function () { st.n = v; reset(); }, T.n + ' ' + v); nBtns.push([v, b]); r2.appendChild(b); });
  r2.append(el('span', 'ccl-lab', T.p));
  var pBtns = [];
  [0.1, 0.25, 0.5, 0.75].forEach(function (v) { var b = btn(String(v), function () { st.p = v; reset(); }, T.p + ' ' + v); pBtns.push([v, b]); r2.appendChild(b); });
  r3.append(el('span', 'ccl-lab', T.mode));
  var mOne = btn(T.one, function () { st.mode = 'one'; reset(); });
  var mInd = btn(T.ind, function () { st.mode = 'ind'; reset(); });
  r3.append(mOne, mInd);
  ctr.append(r1, r2, r3);
  function reset() { st.S = []; for (var i = 0; i < st.n; i++) st.S.push(false); st.t = 0; st.last = null; st.done = false; render(); }
  function doStep() {
    if (st.done) return;
    var r = step(st.S, st.mode, st.p, Math.random);
    st.S = r.S; st.t++; st.last = r; st.done = r.done;
    if (st.done && st.timer) toggleAuto();
    render();
  }
  function toggleAuto() {
    if (st.timer) { clearInterval(st.timer); st.timer = null; }
    else if (!st.done) st.timer = setInterval(doStep, 350);
    bAuto.classList.toggle('ccl-on', !!st.timer);
    bAuto.setAttribute('aria-label', st.timer ? T.stop : T.auto);
  }
  function fmt(s, a) { return s.replace('{a}', a); }
  function render() {
    var h = st.S.filter(Boolean).length;
    stats.textContent = T.round + ' ' + st.t + '　' + T.held + ' ' + h + '/' + st.n + '　' + T.state + ': ' + (st.done ? T.done : T.notyet);
    nBtns.forEach(function (x) { x[1].setAttribute('aria-pressed', x[0] === st.n); });
    pBtns.forEach(function (x) { x[1].setAttribute('aria-pressed', x[0] === st.p); });
    mOne.setAttribute('aria-pressed', st.mode === 'one'); mInd.setAttribute('aria-pressed', st.mode === 'ind');
    stage.innerHTML = '';
    var row = el('div', 'ccl-cards');
    for (var i = 0; i < st.n; i++) {
      var c = el('div', 'ccl-card' + (st.S[i] ? ' ccl-held' : ''), NAMES[i]);
      if (st.last && st.last.drawn === i) c.classList.add('ccl-drawn');
      if (st.last && st.last.lost.indexOf(i) >= 0) c.classList.add('ccl-lost');
      row.appendChild(c);
    }
    stage.appendChild(row);
    var msg = '';
    if (st.last) {
      var L = st.last;
      msg = fmt(L.dup ? T.dup : T.got, NAMES[L.drawn]) + ' / ';
      msg += L.lost.length === 0 ? T.none : (L.lost.length === 1 ? fmt(T.lostOne, NAMES[L.lost[0]]) : fmt(T.lostMany, L.lost.map(function (k) { return NAMES[k]; }).join(',')));
    }
    stage.appendChild(el('div', 'ccl-msg', msg || ' '));
    hint.textContent = T.hint0;
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  reset();
})();
