// 環状線ビューワー：電車を ±1 / ±k 駅動かし、乗車回数を数える。最短距離は表示しない。
(function () {
  var root = document.getElementById('circle-train-hops-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    st: function (s) { return 'n=' + s.n + '　k=' + s.k + '　現在 ' + s.pos + ' 駅　目標 ' + s.goal + ' 駅　乗車 ' + s.rides + ' 回'; },
    hint: '駅を押すと目標を選べます。下のボタンで電車を動かし、何回で着けるか試しましょう。',
    done: '目標に着きました。もっと少ない回数で着けるでしょうか。',
    reset: '駅0に戻す', st0: '駅', goal: '目標に設定'
  } : {
    st: function (s) { return 'n=' + s.n + '  k=' + s.k + '  at ' + s.pos + '  goal ' + s.goal + '  rides ' + s.rides; },
    hint: 'Tap a station to pick the goal. Move the train with the buttons and count the rides.',
    done: 'Goal reached. Could fewer rides do it?',
    reset: 'Back to 0', st0: 'Station', goal: 'set as goal'
  };
  // 純粋関数：1回の乗車
  function ride(n, pos, step) { return ((pos + step) % n + n) % n; }
  var s = { n: 8, k: 2, pos: 0, goal: 4, rides: 0 };
  root.className = 'ctv';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage ctv-stage"></div><div class="vw-hint"></div><div class="vw-controls"><div class="vw-row r1"></div><div class="vw-row r2"></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), hint = root.querySelector('.vw-hint');
  function btn(row, label, aria, fn) {
    var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label;
    b.setAttribute('aria-label', aria); b.onclick = fn; root.querySelector(row).appendChild(b); return b;
  }
  function clampK() { if (s.k >= s.n / 2) s.k = Math.ceil(s.n / 2) - 1; if (s.k < 2) s.k = 2; }
  function newCfg() { clampK(); s.pos = 0; s.rides = 0; if (s.goal >= s.n) s.goal = s.n - 1; render(); }
  btn('.r1', 'n−', 'n − 1', function () { if (s.n > 5) { s.n--; newCfg(); } });
  btn('.r1', 'n+', 'n + 1', function () { if (s.n < 24) { s.n++; newCfg(); } });
  btn('.r1', 'k−', 'k − 1', function () { s.k--; newCfg(); });
  btn('.r1', 'k+', 'k + 1', function () { s.k++; newCfg(); });
  btn('.r1', T.reset, T.reset, function () { s.pos = 0; s.rides = 0; render(); });
  [[-1, '−k'], [-2, '−1'], [2, '+1'], [1, '+k']].forEach(function (p) {
    btn('.r2', p[1], p[1], function () { var st = Math.abs(p[0]) === 2 ? Math.sign(p[0]) : p[0] * s.k; s.pos = ride(s.n, s.pos, st); s.rides++; render(); });
  });
  function render() {
    stats.textContent = T.st(s);
    hint.textContent = s.pos === s.goal && s.rides > 0 ? T.done : T.hint;
    var w = stage.clientWidth || 300, h = stage.clientHeight || 300, z = Math.min(w, h), r = z / 2 - 22, cx = w / 2, cy = h / 2;
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    function P(i) { var a = 2 * Math.PI * i / s.n - Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    for (var i = 0; i < s.n; i++) [1, s.k].forEach(function (d, j) {
      var a = P(i), b = P((i + d) % s.n), l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]);
      l.setAttribute('class', j ? 'ctv-chord' : 'ctv-arc'); svg.appendChild(l);
    });
    for (i = 0; i < s.n; i++) (function (i) {
      var p = P(i), g = document.createElementNS(ns, 'g'), c = document.createElementNS(ns, 'circle'), t = document.createElementNS(ns, 'text');
      g.setAttribute('class', 'ctv-st' + (i === s.pos ? ' ctv-pos' : '') + (i === s.goal ? ' ctv-goal' : ''));
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      g.setAttribute('aria-label', T.st0 + ' ' + i + ' ' + T.goal);
      c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', 13);
      t.setAttribute('x', p[0]); t.setAttribute('y', p[1] + 4); t.textContent = i;
      g.appendChild(c); g.appendChild(t);
      function pick() { s.goal = i; s.pos = 0; s.rides = 0; render(); }
      g.addEventListener('click', pick);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      svg.appendChild(g);
    })(i);
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  new ResizeObserver(render).observe(stage);
  render();
})();
