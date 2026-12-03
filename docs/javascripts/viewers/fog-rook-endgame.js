/* fog-rook-endgame viewer: king + rook vs hidden king on an m x n board.
   Core functions (frCore) are pure; checked against solve.py (same step rule). */
(function () {
  function core(m, n) {
    var N = m * n;
    function adj(s) {
      var r = Math.floor(s / n), c = s % n, out = [];
      for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        var rr = r + dr, cc = c + dc;
        if (rr >= 0 && rr < m && cc >= 0 && cc < n) out.push(rr * n + cc);
      }
      return out;
    }
    function isAdj(a, b) { return a !== b && Math.abs(Math.floor(a / n) - Math.floor(b / n)) <= 1 && Math.abs(a % n - b % n) <= 1; }
    function rookTargets(R, blocks) {
      var r = Math.floor(R / n), c = R % n, out = [];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var rr = r + d[0], cc = c + d[1];
        while (rr >= 0 && rr < m && cc >= 0 && cc < n) {
          var t = rr * n + cc;
          if (blocks.indexOf(t) >= 0) break;
          out.push(t); rr += d[0]; cc += d[1];
        }
      });
      return out;
    }
    // squares white sees (can move to)
    function seen(K, R) {
      var s = {};
      adj(K).forEach(function (t) { if (t !== R) s[t] = 1; });
      rookTargets(R, [K]).forEach(function (t) { s[t] = 1; });
      return s;
    }
    function attackedAt(K, R, b) { return isAdj(K, b) || rookTargets(R, [K]).indexOf(b) >= 0; }
    function whiteMoves(K, R) {
      var L = [];
      adj(K).forEach(function (t) { if (t !== R) L.push({ K: t, R: R }); });
      rookTargets(R, [K]).forEach(function (t) { L.push({ K: K, R: t }); });
      return L;
    }
    // after white has moved to (K,R) with possible black squares B (array):
    // returns {danger:[squares from which black takes a piece], next:[possible squares], stuck:[squares with no move]}
    function blackStep(K, R, B) {
      var danger = [], next = {}, stuck = [];
      B.forEach(function (b) {
        if (isAdj(K, b) || (isAdj(R, b) && !isAdj(K, R))) { danger.push(b); return; }
        var any = false;
        adj(b).forEach(function (t) {
          if (t === K || t === R) return;
          if (!attackedAt(K, R, t)) { next[t] = 1; any = true; }
        });
        if (!any) stuck.push(b);
      });
      return { danger: danger, next: Object.keys(next).map(Number).sort(function (a, b) { return a - b; }), stuck: stuck };
    }
    return { N: N, adj: adj, isAdj: isAdj, rookTargets: rookTargets, seen: seen, attackedAt: attackedAt, whiteMoves: whiteMoves, blackStep: blackStep };
  }
  window.frCore = core;
  if (typeof document === 'undefined') return;
  var root = document.getElementById('fog-rook-endgame-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    size: '盤', moves: '白の手数', poss: '黒がいうる場所',
    place: ['白キングを置くマスを押してください。', '白ルークを置くマスを押してください。', '黒キングの最初のマスを押してください。'],
    play: '白の駒を押し、動かす先を押します。白が動くと黒は見えないまま1歩動きます。',
    cap: '白が見えるマスに黒キングがいたので取りました。白の勝ちです。',
    win: '黒はどこにいても動けるマスがありません。白の勝ちです。',
    lost: '黒がいうる場所の中に、白の駒を取れる場所がありました。白は勝ちを保証できません。',
    sel: '動かす先を押してください（黄の点）。',
    reset: '置き直す', undo: '1手戻す', show: '黒の候補を表示', hide: '黒の候補を隠す',
    rows: '行', cols: '列', sq: 'マス', wk: '白キング', wr: '白ルーク', bk: '黒キング'
  } : {
    size: 'Board', moves: 'White moves', poss: 'Possible black squares',
    place: ['Click a square for the white king.', 'Click a square for the white rook.', 'Click the black king\'s starting square.'],
    play: 'Click a white piece, then its target. After each white move, black steps once, unseen.',
    cap: 'The black king stood on a square white sees, so white took it. White wins.',
    win: 'Wherever black is, it has no safe move. White wins.',
    lost: 'Some possible black square can take a white piece. White cannot guarantee a win.',
    sel: 'Click a target square (yellow dot).',
    reset: 'Re-place', undo: 'Undo', show: 'Show candidates', hide: 'Hide candidates',
    rows: 'rows', cols: 'cols', sq: 'square', wk: 'white king', wr: 'white rook', bk: 'black king'
  };
  var st = { m: 4, n: 4, K: -1, R: -1, B: [], phase: 0, hist: [], sel: null, show: true, end: '' };
  var C = core(st.m, st.n);
  root.classList.add('fr-root');
  root.innerHTML = '';
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage fr-stage');
  var hint = el('div', 'vw-hint fr-hint');
  var controls = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row'), row2 = el('div', 'vw-row');
  controls.appendChild(row1); controls.appendChild(row2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(controls);
  function mkSel(lbl, val, cb) {
    var w = el('label', 'fr-sel'); w.appendChild(document.createTextNode(lbl + ' '));
    var s = el('select'); for (var i = 3; i <= 6; i++) { var o = el('option', null, String(i)); o.value = i; if (i === val) o.selected = true; s.appendChild(o); }
    s.addEventListener('change', function () { cb(+s.value); }); w.appendChild(s); return w;
  }
  row1.appendChild(mkSel(T.rows, st.m, function (v) { st.m = v; reset(); }));
  row1.appendChild(mkSel(T.cols, st.n, function (v) { st.n = v; reset(); }));
  var bReset = el('button', 'vw-btn', T.reset); bReset.type = 'button'; bReset.addEventListener('click', reset); row1.appendChild(bReset);
  var bUndo = el('button', 'vw-btn', T.undo); bUndo.type = 'button'; bUndo.addEventListener('click', undo); row2.appendChild(bUndo);
  var bShow = el('button', 'vw-btn vw-swap'); bShow.type = 'button';
  var s1 = el('span', null, T.hide), s2 = el('span', null, T.show); bShow.appendChild(s1); bShow.appendChild(s2);
  bShow.addEventListener('click', function () { st.show = !st.show; render(); }); row2.appendChild(bShow);
  var board = el('div', 'fr-board'); stage.appendChild(board);
  function reset() { C = core(st.m, st.n); st.K = st.R = -1; st.B = []; st.phase = 0; st.hist = []; st.sel = null; st.end = ''; render(); }
  function undo() {
    if (st.phase < 3) { reset(); return; }
    var h = st.hist.pop(); if (!h) return;
    st.K = h.K; st.R = h.R; st.B = h.B; st.end = ''; st.sel = null; render();
  }
  function name(s) { return String.fromCharCode(97 + s % st.n) + (Math.floor(s / st.n) + 1); }
  function click(s) {
    if (st.end) return;
    if (st.phase === 0) { st.K = s; st.phase = 1; }
    else if (st.phase === 1) { if (s === st.K) return; st.R = s; st.phase = 2; }
    else if (st.phase === 2) {
      if (s === st.K || s === st.R) return;
      st.B = [s]; st.phase = 3;
      if (C.attackedAt(st.K, st.R, s)) st.end = 'cap';
    } else {
      if (s === st.K || s === st.R) { st.sel = st.sel === s ? null : s; render(); return; }
      if (st.sel == null) return;
      var mv = C.whiteMoves(st.K, st.R).filter(function (x) { return st.sel === st.K ? x.K === s && x.R === st.R : x.R === s && x.K === st.K; })[0];
      if (!mv) return;
      st.hist.push({ K: st.K, R: st.R, B: st.B });
      st.K = mv.K; st.R = mv.R; st.sel = null;
      var r = C.blackStep(st.K, st.R, st.B);
      if (r.danger.length) { st.end = 'lost'; st.B = r.danger; }
      else { st.B = r.next; if (!r.next.length) st.end = 'win'; }
    }
    render();
  }
  var cells = [];
  function build() {
    board.innerHTML = ''; cells = [];
    board.style.gridTemplateColumns = 'repeat(' + st.n + ',1fr)';
    for (var r = st.m - 1; r >= 0; r--) for (var c = 0; c < st.n; c++) {
      var s = r * st.n + c, b = el('button', 'fr-cell'); b.type = 'button';
      if ((r + c) % 2 === 0) b.classList.add('fr-dark');
      (function (s) { b.addEventListener('click', function () { click(s); }); })(s);
      board.appendChild(b); cells[s] = b;
    }
    board.dataset.m = st.m; board.dataset.n = st.n;
  }
  function fit() {
    var w = stage.clientWidth, h = stage.clientHeight || 300;
    var cs = Math.floor(Math.min(w / st.n, h / st.m));
    board.style.width = cs * st.n + 'px'; board.style.height = cs * st.m + 'px';
    board.style.fontSize = Math.floor(cs * 0.6) + 'px';
  }
  function render() {
    if (board.dataset.m != st.m || board.dataset.n != st.n) build();
    fit();
    var seen = st.phase >= 2 && st.K >= 0 && st.R >= 0 ? C.seen(st.K, st.R) : {};
    var targets = {};
    if (st.sel != null && !st.end) C.whiteMoves(st.K, st.R).forEach(function (x) { targets[st.sel === st.K ? (x.R === st.R ? x.K : -1) : (x.K === st.K ? x.R : -1)] = 1; });
    var Bs = {}; st.B.forEach(function (b) { Bs[b] = 1; });
    cells.forEach(function (b, s) {
      b.classList.remove('fr-seen', 'fr-poss', 'fr-sel', 'fr-tgt');
      var t = '', lab = name(s);
      if (s === st.K) { t = '♔'; lab += ' ' + T.wk; }
      else if (s === st.R) { t = '♖'; lab += ' ' + T.wr; }
      else if (st.phase === 3 && Bs[s] && (st.show || st.end)) { t = '♚'; b.classList.add('fr-poss'); lab += ' ' + T.bk + '?'; }
      if (seen[s] && st.phase === 3) b.classList.add('fr-seen');
      if (s === st.sel) b.classList.add('fr-sel');
      if (targets[s]) b.classList.add('fr-tgt');
      b.textContent = t; b.setAttribute('aria-label', lab);
    });
    s1.style.visibility = st.show ? 'visible' : 'hidden'; s2.style.visibility = st.show ? 'hidden' : 'visible';
    stats.textContent = T.size + ' ' + st.m + '×' + st.n + ' · ' + T.moves + ' ' + st.hist.length + ' · ' + T.poss + ' ' + (st.phase === 3 ? st.B.length : '-');
    hint.textContent = st.end ? T[st.end] : st.phase < 3 ? T.place[st.phase] : st.sel != null ? T.sel : T.play;
  }
  if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe(stage);
  reset();
})();
