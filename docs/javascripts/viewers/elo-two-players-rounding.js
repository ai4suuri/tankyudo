(function () {
  var root = document.getElementById('elo-two-players-rounding-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    games: 'Games', a: 'A', b: 'B', ga: 'If A wins: +', gb: 'If B wins: +',
    hint: 'Choose the winner of each game. The winner takes 32÷(1+10^((winner−loser)/400)), rounded.',
    aw: 'A wins', bw: 'B wins', undo: 'Undo', reset: 'Reset'
  } : {
    games: '試合', a: 'A', b: 'B', ga: 'A勝ちで +', gb: 'B勝ちで +',
    hint: '各試合の勝者を選びます。勝者は 32÷(1+10^((勝者−敗者)/400)) を四捨五入した点をもらいます。',
    aw: 'A の勝ち', bw: 'B の勝ち', undo: '1つ戻す', reset: '最初から'
  };
  // pure core
  function gain(w, l) { return Math.floor(32 / (1 + Math.pow(10, (w - l) / 400)) + 0.5); }
  function play(s, aWins) {
    var g = aWins ? gain(s[0], s[1]) : gain(s[1], s[0]);
    return aWins ? [s[0] + g, s[1] - g] : [s[0] - g, s[1] + g];
  }
  var hist = [[0, 0]];
  root.innerHTML = '';
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage elv-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  ctr.appendChild(r1); ctr.appendChild(r2);
  [stats, stage, hint, ctr].forEach(function (x) { root.appendChild(x); });
  function btn(row, label, fn) {
    var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = label;
    b.setAttribute('aria-label', label); b.onclick = fn; row.appendChild(b); return b;
  }
  btn(r1, T.aw, function () { hist.push(play(cur(), true)); render(); });
  btn(r1, T.bw, function () { hist.push(play(cur(), false)); render(); });
  btn(r2, T.undo, function () { if (hist.length > 1) hist.pop(); render(); });
  btn(r2, T.reset, function () { hist = [[0, 0]]; render(); });
  function cur() { return hist[hist.length - 1]; }
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function render() {
    var s = cur();
    stats.textContent = T.games + ' ' + (hist.length - 1) + '　' + T.a + ' ' + s[0] + '　' + T.b + ' ' + s[1] +
      '　' + T.ga + gain(s[0], s[1]) + '　' + T.gb + gain(s[1], s[0]);
    draw();
  }
  function draw() {
    var s = cur(), W = stage.clientWidth || 400;
    var m = Math.max(40, Math.abs(s[0]), Math.abs(s[1]));
    var R = Math.pow(2, Math.ceil(Math.log2(m)));
    stage.innerHTML = '';
    var line = el('div', 'elv-line'); stage.appendChild(line);
    [-R, 0, R].forEach(function (v) {
      var t = el('div', 'elv-tick'); t.style.left = (20 + (v + R) / (2 * R) * (W - 40)) + 'px';
      t.textContent = v; stage.appendChild(t);
    });
    [['A', s[0], 'elv-a'], ['B', s[1], 'elv-b']].forEach(function (p) {
      var d = el('div', 'elv-dot ' + p[2]);
      d.style.left = (20 + (p[1] + R) / (2 * R) * (W - 40)) + 'px';
      d.textContent = p[0]; stage.appendChild(d);
    });
  }
  if (window.ResizeObserver) new ResizeObserver(draw).observe(stage);
  render();
})();
