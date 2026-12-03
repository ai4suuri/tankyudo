// Two-club ranking viewer. Core: consistentMerges / knownPrefix (pure).
// Checked against verify.py's merge enumeration (same merge model, separate code).
(function () {
  var root = document.getElementById('two-club-top-ranking-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    games: 'Matches', fixed: 'Ranks fixed', hint0: 'Click a player of X, then one of Y, to play a match. Results follow a hidden random order.',
    same: 'Same club: their order is already known.', done: 'Places 1 to t are now fixed for sure.',
    known: 'That result already follows from earlier results.', newg: 'New game', undo: 'Undo',
    played: function (w, l) { return w + ' beat ' + l + '.'; }, pick: function (p) { return p + ' selected. Now pick a player of the other club.'; }
  } : {
    games: '試合数', fixed: '確定した順位', hint0: 'X の選手、Y の選手の順に押すと試合をします。結果は隠れた順位（ランダム）で決まります。',
    same: '同じクラブどうしの順位はもう分かっています。', done: '1 位から t 位までが確実に決まりました。',
    known: 'その結果はこれまでの結果からもう分かります。', newg: '新しく始める', undo: '1つ戻す',
    played: function (w, l) { return w + ' が ' + l + ' に勝ちました。'; }, pick: function (p) { return p + ' を選びました。もう一方のクラブの選手を選んでください。'; }
  };
  function name(p) { return (p[0] === 'x' ? 'X' : 'Y') + (p[1] + 1); }
  function merges(a, b) {
    var out = [];
    (function rec(i, j, o) {
      if (i === a && j === b) { out.push(o.slice()); return; }
      if (i < a) { o.push(['x', i]); rec(i + 1, j, o); o.pop(); }
      if (j < b) { o.push(['y', j]); rec(i, j + 1, o); o.pop(); }
    })(0, 0, []);
    return out;
  }
  function pos(m, p) { for (var k = 0; k < m.length; k++) if (m[k][0] === p[0] && m[k][1] === p[1]) return k; }
  function consistent(a, b, res) { // res: [{w:[..], l:[..]}]
    return merges(a, b).filter(function (m) { return res.every(function (r) { return pos(m, r.w) < pos(m, r.l); }); });
  }
  function knownPrefix(ms) {
    var L = 0, n = ms[0].length;
    while (L < n && ms.every(function (m) { return name(m[L]) === name(ms[0][L]); })) L++;
    return L;
  }
  var st = { a: 2, b: 3, t: 3, res: [], sel: null, hidden: null, msg: T.hint0 };
  function newGame() {
    var ms = merges(st.a, st.b);
    st.hidden = ms[Math.floor(Math.random() * ms.length)];
    st.res = []; st.sel = null; st.msg = T.hint0; render();
  }
  root.innerHTML = '';
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage tc-stage');
  var hint = el('div', 'vw-hint');
  var ctr = el('div', 'vw-controls');
  root.className += ' tc-root';
  [stats, stage, hint, ctr].forEach(function (e) { root.appendChild(e); });
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function btn(label, aria, fn) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', aria); b.onclick = fn; return b; }
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  ['a', 'b', 't'].forEach(function (k) {
    var lab = el('span', 'tc-lab');
    row1.appendChild(btn('−', k + ' −', function () { change(k, -1); }));
    row1.appendChild(lab); lab.dataset.k = k;
    row1.appendChild(btn('+', k + ' +', function () { change(k, 1); }));
  });
  row2.appendChild(btn(T.newg, T.newg, newGame));
  row2.appendChild(btn(T.undo, T.undo, function () { st.res.pop(); st.sel = null; st.msg = T.hint0; render(); }));
  ctr.appendChild(row1); ctr.appendChild(row2);
  function change(k, d) {
    var v = st[k] + d;
    if (k === 'a' && (v < 1 || v > st.b)) return;
    if (k === 'b' && (v < st.a || v > 5)) return;
    if (k === 't' && (v < 1 || v > st.a + st.b)) return;
    st[k] = v; if (st.t > st.a + st.b) st.t = st.a + st.b; newGame();
  }
  function click(p) {
    var ms = consistent(st.a, st.b, st.res);
    if (Math.min(knownPrefix(ms), st.t) >= st.t) return;
    if (!st.sel) { st.sel = p; st.msg = T.pick(name(p)); render(); return; }
    if (st.sel[0] === p[0]) { st.sel = st.sel[1] === p[1] ? null : p; st.msg = st.sel ? T.same : T.hint0; render(); return; }
    var x = st.sel, y = p, w, l;
    if (pos(st.hidden, x) < pos(st.hidden, y)) { w = x; l = y; } else { w = y; l = x; }
    var known = ms.every(function (m) { return pos(m, w) < pos(m, l); });
    st.res.push({ w: w, l: l }); st.sel = null;
    st.msg = T.played(name(w), name(l)) + (known ? ' ' + T.known : '');
    var ms2 = consistent(st.a, st.b, st.res);
    if (knownPrefix(ms2) >= st.t) st.msg = T.played(name(w), name(l)) + ' ' + T.done;
    render();
  }
  function render() {
    var ms = consistent(st.a, st.b, st.res), L = Math.min(knownPrefix(ms), st.t);
    stats.textContent = T.games + ': ' + st.res.length + '　' + T.fixed + ': ' + L + ' / ' + st.t +
      (L ? '（' + ms[0].slice(0, L).map(name).join(' > ') + '）' : '');
    hint.textContent = st.msg;
    row1.querySelectorAll('.tc-lab').forEach(function (s) { s.textContent = s.dataset.k + '=' + st[s.dataset.k]; });
    draw();
  }
  function draw() {
    var W = stage.clientWidth || 400, H = 260, NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', '100%'); svg.setAttribute('height', H);
    var xc = W * 0.28, yc = W * 0.72, top = 40, step = (H - 60) / 4;
    function P(p) { return [p[0] === 'x' ? xc : yc, top + p[1] * step]; }
    function add(t, at, cls) { var e = document.createElementNS(NS, t); for (var k in at) e.setAttribute(k, at[k]); if (cls) e.setAttribute('class', cls); svg.appendChild(e); return e; }
    var tx = add('text', { x: xc, y: 18, 'text-anchor': 'middle' }, 'tc-head'); tx.textContent = en ? 'Club X' : 'クラブ X';
    var ty = add('text', { x: yc, y: 18, 'text-anchor': 'middle' }, 'tc-head'); ty.textContent = en ? 'Club Y' : 'クラブ Y';
    [['x', st.a], ['y', st.b]].forEach(function (c) {
      for (var i = 0; i + 1 < c[1]; i++) { var p = P([c[0], i]), q = P([c[0], i + 1]); add('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, 'tc-chain'); }
    });
    st.res.forEach(function (r) { var p = P(r.w), q = P(r.l); add('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, 'tc-match'); });
    var ms = consistent(st.a, st.b, st.res), L = Math.min(knownPrefix(ms), st.t);
    var fixed = ms[0].slice(0, L).map(name);
    [['x', st.a], ['y', st.b]].forEach(function (c) {
      for (var i = 0; i < c[1]; i++) {
        var p = [c[0], i], q = P(p), nm = name(p), rk = fixed.indexOf(nm);
        var sel = st.sel && st.sel[0] === p[0] && st.sel[1] === i;
        var g = add('g', { tabindex: 0, role: 'button', 'aria-label': nm + (rk >= 0 ? ' #' + (rk + 1) : '') }, 'tc-node' + (sel ? ' tc-sel' : '') + (rk >= 0 ? ' tc-fixed' : ''));
        var cc = document.createElementNS(NS, 'circle'); cc.setAttribute('cx', q[0]); cc.setAttribute('cy', q[1]); cc.setAttribute('r', 17); g.appendChild(cc);
        var t = document.createElementNS(NS, 'text'); t.setAttribute('x', q[0]); t.setAttribute('y', q[1] + 5); t.setAttribute('text-anchor', 'middle'); t.textContent = nm; g.appendChild(t);
        if (rk >= 0) { var r = document.createElementNS(NS, 'text'); r.setAttribute('x', q[0] + (c[0] === 'x' ? -34 : 34)); r.setAttribute('y', q[1] + 5); r.setAttribute('text-anchor', 'middle'); r.setAttribute('class', 'tc-rank'); r.textContent = (rk + 1) + (en ? '' : '位'); g.appendChild(r); }
        (function (p) {
          g.addEventListener('click', function () { click(p); });
          g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); click(p); } });
        })(p);
      }
    });
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  new ResizeObserver(function () { draw(); }).observe(stage);
  newGame();
})();
