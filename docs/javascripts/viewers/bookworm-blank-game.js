// Viewer: bookworm-blank-game. Players A/B fill ■ cells left to right; at the end the
// number of □ fillings (0 / 1 / 2+) is counted and the winner of THIS play is shown.
// countSolutions was cross-checked against verify.py (python) on the three example layouts.
(function () {
  var root = document.getElementById('bookworm-blank-game-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    turn: '手番', filled: '■', ways: '□の入れ方', none: '—',
    hint0: '数字ボタンで、光っている■に数字を入れます。A・Bの両方をあなたが操作します。',
    hintEnd: function (n) { return n === 1 ? '□の入れ方はちょうど一通り：この手順ではAの勝ち。' : (n === 0 ? '□の入れ方はなし：この手順ではBの勝ち。' : '□の入れ方は二通り以上：この手順ではBの勝ち。'); },
    undo: '一手戻す', reset: 'はじめから', layout: '配置', digit: '数字', two: '2以上'
  } : {
    turn: 'Turn', filled: '■', ways: '□ fillings', none: '—',
    hint0: 'Use the digit buttons to fill the highlighted ■. You play both A and B.',
    hintEnd: function (n) { return n === 1 ? 'Exactly one □ filling: A wins this play.' : (n === 0 ? 'No □ filling: B wins this play.' : 'Two or more □ fillings: B wins this play.'); },
    undo: 'Undo', reset: 'Restart', layout: 'Layout', digit: 'Digit', two: '2+'
  };
  var LAYOUTS = ['■□+□■=1□■', '□■+■□=□□', '■□+3□=□■', '□■+□■=■□', '■■+□□=1□□'];

  // pure: parse and count (capped at 2)
  function parse(s) {
    var p = s.split('='), terms = p[0].split('+'), cells = [];
    var sizes = terms.map(function (t) { return t.length; });
    (p[0].replace(/\+/g, '') + p[1]).split('').forEach(function (c) { cells.push(c); });
    return { terms: sizes, rhs: p[1].length, cells: cells };
  }
  function countSolutions(lay, cells) {
    var q = [], i; for (i = 0; i < cells.length; i++) if (cells[i] === '□') q.push(i);
    var cs = cells.slice(), n = 0, total = Math.pow(10, q.length);
    for (var k = 0; k < total && n < 2; k++) {
      var x = k; for (i = 0; i < q.length; i++) { cs[q[i]] = String(x % 10); x = Math.floor(x / 10); }
      var pos = 0, sum = 0;
      lay.terms.forEach(function (len) { sum += parseInt(cs.slice(pos, pos + len).join(''), 10); pos += len; });
      if (sum === parseInt(cs.slice(pos).join(''), 10)) n++;
    }
    return n;
  }

  var li = 0, lay, moves;
  function blanks() { var r = []; lay.cells.forEach(function (c, i) { if (c === '■') r.push(i); }); return r; }

  root.innerHTML = '';
  root.classList.add('bwg-root');
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage bwg-stage');
  var hint = el('div', 'vw-hint');
  var controls = el('div', 'vw-controls');
  var rowL = el('div', 'vw-row'), rowD = el('div', 'vw-row'), rowC = el('div', 'vw-row');
  controls.appendChild(rowL); controls.appendChild(rowD); controls.appendChild(rowC);
  [stats, stage, hint, controls].forEach(function (e) { root.appendChild(e); });

  var layBtns = LAYOUTS.map(function (s, i) {
    var b = el('button', 'vw-btn bwg-lay', String(i + 1));
    b.setAttribute('aria-label', T.layout + ' ' + (i + 1) + ': ' + s);
    b.onclick = function () { li = i; start(); }; rowL.appendChild(b); return b;
  });
  var digBtns = [];
  for (var d = 0; d < 10; d++) (function (d) {
    var b = el('button', 'vw-btn bwg-dig', String(d));
    b.setAttribute('aria-label', T.digit + ' ' + d);
    b.onclick = function () { var bl = blanks(); if (moves.length < bl.length) { moves.push(d); render(); } };
    rowD.appendChild(b); digBtns.push(b);
  })(d);
  var undo = el('button', 'vw-btn', T.undo); undo.setAttribute('aria-label', T.undo);
  undo.onclick = function () { moves.pop(); render(); };
  var reset = el('button', 'vw-btn', T.reset); reset.setAttribute('aria-label', T.reset);
  reset.onclick = function () { moves = []; render(); };
  rowC.appendChild(undo); rowC.appendChild(reset);

  function start() { lay = parse(LAYOUTS[li]); moves = []; render(); }
  function render() {
    var bl = blanks(), cells = lay.cells.slice();
    bl.forEach(function (ci, k) { if (k < moves.length) cells[ci] = String(moves[k]); });
    var done = moves.length === bl.length, n = done ? countSolutions(lay, cells) : -1;
    var who = done ? T.none : (moves.length % 2 === 0 ? 'A' : 'B');
    stats.textContent = T.turn + ': ' + who + '　' + T.filled + ' ' + moves.length + '/' + bl.length + '　' + T.ways + ': ' + (done ? (n >= 2 ? T.two : n) : T.none);
    hint.textContent = done ? T.hintEnd(n) : T.hint0;
    layBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === li ? 'true' : 'false'); b.classList.toggle('bwg-on', i === li); });
    digBtns.forEach(function (b) { b.disabled = done; });
    undo.disabled = moves.length === 0;
    // stage
    stage.innerHTML = '';
    var line = el('div', 'bwg-line'); var pos = 0;
    function cell(i) {
      var orig = lay.cells[i], c = el('span', 'bwg-cell');
      var k = bl.indexOf(i);
      if (orig === '□') { c.classList.add('bwg-hole'); c.textContent = ''; }
      else if (orig === '■') {
        c.classList.add('bwg-black');
        if (k < moves.length) { c.textContent = String(moves[k]); c.classList.add(k % 2 === 0 ? 'bwg-a' : 'bwg-b'); }
        else if (k === moves.length) c.classList.add('bwg-cur');
      } else c.textContent = orig;
      return c;
    }
    lay.terms.forEach(function (len, t) {
      if (t > 0) line.appendChild(el('span', 'bwg-op', '+'));
      for (var j = 0; j < len; j++) line.appendChild(cell(pos + j));
      pos += len;
    });
    line.appendChild(el('span', 'bwg-op', '='));
    for (var j = pos; j < lay.cells.length; j++) line.appendChild(cell(j));
    stage.appendChild(line);
    fit();
  }
  function fit() {
    var w = stage.clientWidth || 400;
    stage.style.setProperty('--bwg-s', Math.max(26, Math.min(52, Math.floor(w / 13))) + 'px');
  }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
  start();
})();
