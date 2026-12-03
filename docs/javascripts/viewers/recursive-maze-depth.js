// 入れ子の迷路ビューワー（迷路M、同時に入れる箱の数 d を選べる）
// 中核の計算 moves() は verify.py の search() と同じ規則。check.js で d=1..4 の到達可否を照合した。
(function () {
  var root = document.getElementById('recursive-maze-depth-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en ? {
    moves: 'Moves', depth: 'Boxes entered', path: 'Inside', out: 'outer room',
    hint: 'Click a box pin X.i to enter, or an outer pin i to leave the last box entered.',
    reset: 'Reset', d: 'Limit d', inf: 'none', undo: 'Undo',
    won: 'Escaped!', full: 'Limit reached: cannot enter another box.', start: 'start'
  } : {
    moves: '手数', depth: '入っている箱', path: '位置', out: '一番外の部屋',
    hint: '箱の出入口 X.i を押すと入り、外枠の出入口 i を押すと最後に入った箱から出ます。',
    reset: '最初から', d: '上限 d', inf: 'なし', undo: '1手戻す',
    won: '脱出しました！', full: '上限に達しているので、これ以上は箱に入れません。', start: 'start'
  };
  var WIRES = [['start', 'A.4'], ['4', 'B.1'], ['1', '2', 'C.3', 'D.1'], ['3', '5', 'A.2', 'C.5'], ['D.3', 'B.2']];
  function wireOf(p) { for (var k = 0; k < WIRES.length; k++) if (WIRES[k].indexOf(p) >= 0) return k; return p; }
  function ptsOf(w) { return typeof w === 'number' ? WIRES[w] : [w]; }
  function outerHere(w) { return ptsOf(w).some(function (q) { return q !== 'start' && q.indexOf('.') < 0; }); }
  // 純粋関数：点 p を押したときの次の状態（不可なら null）
  function step(state, p, d) {
    if (ptsOf(state.w).indexOf(p) < 0) return null;
    if (p === 'start') return null;
    if (p.indexOf('.') > 0) {
      if (d > 0 && state.s.length >= d) return { blocked: true };
      return { w: wireOf(p.split('.')[1]), s: state.s.concat([p[0]]) };
    }
    if (state.s.length === 0) return { w: state.w, s: [], won: true };
    var X = state.s[state.s.length - 1];
    return { w: wireOf(X + '.' + p), s: state.s.slice(0, -1) };
  }
  window.__rmStep = step; window.__rmWireOf = wireOf;
  var state, hist, d = 0, msg = '';
  function reset() { state = { w: 0, s: [] }; hist = []; msg = ''; }
  reset();
  root.className += ' rm-root';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage rm-stage"></div>' +
    '<div class="vw-hint"></div><div class="vw-controls"><div class="vw-row rm-drow"></div>' +
    '<div class="vw-row"><button class="vw-btn rm-undo"></button><button class="vw-btn rm-reset"></button></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), hint = root.querySelector('.vw-hint');
  var drow = root.querySelector('.rm-drow');
  [1, 2, 3, 4, 0].forEach(function (v) {
    var b = document.createElement('button'); b.className = 'vw-btn rm-d';
    b.textContent = v ? String(v) : T.inf; b.setAttribute('aria-label', T.d + ' ' + b.textContent);
    b.onclick = function () { d = v; reset(); render(); }; b.dataset.v = v; drow.appendChild(b);
  });
  var lab = document.createElement('span'); lab.className = 'rm-dlab'; lab.textContent = T.d; drow.insertBefore(lab, drow.firstChild);
  root.querySelector('.rm-reset').textContent = T.reset;
  root.querySelector('.rm-reset').onclick = function () { reset(); render(); };
  root.querySelector('.rm-undo').textContent = T.undo;
  root.querySelector('.rm-undo').onclick = function () { if (hist.length) { state = hist.pop(); msg = ''; render(); } };
  function press(p) {
    if (state.won) return;
    var n = step(state, p, d);
    if (!n) return;
    if (n.blocked) { msg = T.full; render(); return; }
    if (n.won) { state = { w: state.w, s: [], won: true }; msg = T.won; render(); return; }
    hist.push(state); state = n; msg = ''; render();
  }
  function render() {
    var where = [T.out].concat(state.s).join(' › ');
    stats.textContent = T.moves + ' ' + hist.length + ' ・ ' + T.depth + ' ' + state.s.length + (d ? '/' + d : '') + ' ・ ' + T.path + ': ' + where;
    hint.textContent = msg || T.hint;
    Array.prototype.forEach.call(drow.querySelectorAll('.rm-d'), function (b) { b.classList.toggle('rm-on', +b.dataset.v === d); });
    stage.innerHTML = '';
    var rows = WIRES.slice(); if (typeof state.w !== 'number') rows.push([state.w]);
    rows.forEach(function (ws, k) {
      var row = document.createElement('div'); row.className = 'rm-wire' + ((k === state.w || (typeof state.w !== 'number' && k === WIRES.length)) ? ' rm-cur' : '');
      ws.forEach(function (p) {
        var cur = k === state.w || (typeof state.w !== 'number' && k === WIRES.length);
        var c = document.createElement(cur && p !== 'start' && !state.won ? 'button' : 'span');
        c.className = 'rm-pt' + (p.indexOf('.') > 0 ? ' rm-box' : p === 'start' ? ' rm-start' : ' rm-outer');
        c.textContent = p;
        if (c.tagName === 'BUTTON') { c.setAttribute('aria-label', p); c.onclick = function () { press(p); }; }
        row.appendChild(c);
      });
      stage.appendChild(row);
    });
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
