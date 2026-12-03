(function () {
  var root = document.getElementById('tree-gap-notebook-viewer');
  if (!root) return;
  var M = 9;
  // ---- pure functions ----
  function enc(d) { var o = []; while (d > M) { o.push(M); d -= M; } o.push(d); return o; }
  function encs(L) { var o = []; L.forEach(function (d) { o = o.concat(enc(d)); }); return o; }
  // joins[i] true: cell i and i+1 belong to the same distance
  function reading(N, joins) {
    var L = [], cur = N[0], starts = [0];
    for (var i = 0; i < N.length - 1; i++) {
      if (joins[i]) cur += N[i + 1]; else { L.push(cur); cur = N[i + 1]; starts.push(i + 1); }
    }
    L.push(cur); return { L: L, starts: starts };
  }
  function same(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
  function findAll(N, Q) {
    var r = [];
    for (var s = 0; s + Q.length <= N.length; s++) if (same(N.slice(s, s + Q.length), Q)) r.push(s);
    return r;
  }
  function isReal(rd, P, s) {
    var k = rd.starts.indexOf(s); if (k < 0) return false;
    return same(rd.L.slice(k, k + P.length), P);
  }
  window.__tgnTest = { enc: enc, encs: encs, reading: reading, findAll: findAll, isReal: isReal };

  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    read: '読み', ok: '規則に合う', yes: 'はい', no: 'いいえ', found: '見つかった場所',
    hint: 'マスの間の線を押すと「区切る／つなぐ」が切り替わります。印のついた場所が、探す並びが記録帳で見つかった所です。',
    nb: '次の記録帳', pat: '次の探す並び', reset: '全部区切る', pl: '探す並び',
    cut: '区切り', join: 'つなぎ', real: '本当', fake: '本当でない'
  } : {
    read: 'Reading', ok: 'Fits rule', yes: 'yes', no: 'no', found: 'Found',
    hint: 'Press the line between cells to switch split/join. Marked spans are where the search sequence appears in the notebook.',
    nb: 'Next notebook', pat: 'Next pattern', reset: 'Split all', pl: 'Pattern',
    cut: 'split', join: 'joined', real: 'real', fake: 'not real'
  };
  var NBS = [[9, 9, 1], [3, 9, 3, 4, 7, 3, 9, 3, 4], [9, 9, 9, 2], [5, 9, 9, 4, 9, 1]];
  var PATS = [[3, 12, 4], [9, 3], [12], [18, 1]];
  var ni = 0, pi = 0, joins;
  function resetJ() { joins = NBS[ni].slice(1).map(function () { return false; }); }
  resetJ();

  root.innerHTML = '';
  var stats = el('div', 'vw-stats tgn-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage tgn-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  var bNb = btn(T.nb, function () { ni = (ni + 1) % NBS.length; resetJ(); draw(); });
  var bPat = btn(T.pat, function () { pi = (pi + 1) % PATS.length; draw(); });
  var bRe = btn(T.reset, function () { resetJ(); draw(); });
  var patLbl = el('span', 'tgn-pat');
  row1.append(bNb, bRe); row2.append(bPat, patLbl);
  ctr.append(row1, row2);
  root.append(stats, stage, hint, ctr);
  root.classList.add('tgn-root');

  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function btn(txt, f) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', txt); b.onclick = f; return b; }

  function draw() {
    var N = NBS[ni], P = PATS[pi], Q = encs(P);
    var rd = reading(N, joins), ok = same(encs(rd.L), N);
    var hits = findAll(N, Q);
    stats.textContent = T.read + ': ⟨' + rd.L.join(', ') + '⟩ ・ ' + T.ok + ': ' + (ok ? T.yes : T.no) + ' ・ ' + T.found + ': ' + hits.length;
    patLbl.textContent = T.pl + ': ' + P.join(', ') + ' → ⟨' + Q.join(', ') + '⟩';
    stage.innerHTML = '';
    var w = stage.clientWidth || 440;
    var cw = Math.max(26, Math.min(44, Math.floor((w - 20) / (N.length * 1.45))));
    var row = el('div', 'tgn-row');
    N.forEach(function (x, i) {
      var c = el('div', 'tgn-cell'); c.textContent = x;
      c.style.width = c.style.height = cw + 'px';
      hits.forEach(function (s) { if (i >= s && i < s + Q.length) c.classList.add('tgn-hit'); });
      row.appendChild(c);
      if (i < N.length - 1) {
        var g = el('button', 'tgn-gap' + (joins[i] ? ' tgn-joined' : ''));
        g.type = 'button'; g.style.height = cw + 'px'; g.style.width = Math.round(cw * 0.45) + 'px';
        g.setAttribute('aria-label', (i + 1) + '-' + (i + 2) + ': ' + (joins[i] ? T.join : T.cut));
        g.onclick = (function (k) { return function () { joins[k] = !joins[k]; draw(); var n = stage.querySelectorAll('.tgn-gap')[k]; if (n) n.focus(); }; })(i);
        row.appendChild(g);
      }
    });
    stage.appendChild(row);
    var lab = el('div', 'tgn-labels');
    hits.forEach(function (s) {
      var t = el('div', 'tgn-lab');
      t.textContent = (ja ? (s + 1) + 'マス目から: ' : 'from cell ' + (s + 1) + ': ') + (ok ? (isReal(rd, P, s) ? T.real : T.fake) : '—');
      lab.appendChild(t);
    });
    stage.appendChild(lab);
  }
  new ResizeObserver(function () { draw(); }).observe(stage);
  draw();
})();
