// Viewer: 8-card deck, draw 3, publish Y = x + Z, tally Y for x=0 and x=1.
// Core: drawZ(deck, k) is pure given a random source; checked against
// exact hypergeometric counts in check.py (empirical tallies converge).
(function () {
  var root = document.getElementById('card-leak-deck-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    h: 'hearts h', z: 'Z', y: 'Y', n: 'trials',
    hint: 'Set h and x, then draw. Bars tally Y for x=0 (left) and x=1 (right).',
    draw: 'Draw once', many: 'Draw 100', reset: 'Reset', x0: 'x = 0', x1: 'x = 1',
    hm: 'fewer hearts', hp: 'more hearts', pl: 'x=0 tally', ql: 'x=1 tally'
  } : {
    h: 'ハート h', z: 'Z', y: 'Y', n: '回数',
    hint: 'h と x を決めて引きます。棒は x=0（左）と x=1（右）の Y の回数です。',
    draw: '1回引く', many: '100回引く', reset: 'リセット', x0: 'x = 0', x1: 'x = 1',
    hm: 'ハートを減らす', hp: 'ハートを増やす', pl: 'x=0 の集計', ql: 'x=1 の集計'
  };
  var N = 8, K = 3, h = 4, x = 0, drawn = [], lastZ = null, cnt = [[0,0,0,0,0],[0,0,0,0,0]];
  function sample(n, k, rnd) { var a = [], i; for (i = 0; i < n; i++) a.push(i);
    for (i = 0; i < k; i++) { var j = i + Math.floor(rnd() * (n - i)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a.slice(0, k); }
  function zOf(idx, hh) { return idx.filter(function (i) { return i < hh; }).length; }

  root.classList.add('cld');
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage"><canvas></canvas></div>' +
    '<div class="vw-hint"></div><div class="vw-controls"><div class="vw-row">' +
    '<button class="vw-btn" data-a="hm" aria-label="' + T.hm + '">−</button><span class="cld-h"></span>' +
    '<button class="vw-btn" data-a="hp" aria-label="' + T.hp + '">+</button>' +
    '<button class="vw-btn vw-swap" data-a="x"><span>' + T.x0 + '</span><span>' + T.x1 + '</span></button></div>' +
    '<div class="vw-row"><button class="vw-btn" data-a="d">' + T.draw + '</button>' +
    '<button class="vw-btn" data-a="m">' + T.many + '</button><button class="vw-btn" data-a="r">' + T.reset + '</button></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'),
    cv = root.querySelector('canvas'), hl = root.querySelector('.cld-h'), sw = root.querySelector('.vw-swap');
  root.querySelector('.vw-hint').textContent = T.hint;
  function css(v) { return getComputedStyle(root).getPropertyValue(v).trim() || '#888'; }
  function one() { drawn = sample(N, K, Math.random); lastZ = zOf(drawn, h); cnt[x][x + lastZ]++; }
  function render() {
    var tot = cnt[0].concat(cnt[1]).reduce(function (a, b) { return a + b; }, 0);
    stats.textContent = T.h + ' ' + h + ' · ' + T.z + ' ' + (lastZ == null ? '–' : lastZ) + ' · ' + T.y + ' ' +
      (lastZ == null ? '–' : x + lastZ) + ' · ' + T.n + ' ' + tot;
    hl.textContent = 'h = ' + h;
    sw.setAttribute('aria-label', x ? T.x1 : T.x0); sw.dataset.on = x;
    var W = stage.clientWidth, H = stage.clientHeight, dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var fg = css('--md-default-fg-color'), ac = css('--md-accent-fg-color');
    var cw = Math.min(44, (W - 20) / N - 6), ch = cw * 1.4, x0 = (W - N * (cw + 6)) / 2;
    g.font = Math.round(cw * 0.6) + 'px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (var i = 0; i < N; i++) {
      var X = x0 + i * (cw + 6), Y = 10 + (drawn.indexOf(i) >= 0 ? 0 : 8);
      g.fillStyle = '#fff'; g.fillRect(X, Y, cw, ch);
      g.strokeStyle = drawn.indexOf(i) >= 0 ? ac : fg; g.lineWidth = drawn.indexOf(i) >= 0 ? 3 : 1; g.strokeRect(X, Y, cw, ch);
      g.fillStyle = i < h ? '#c62828' : '#222'; g.fillText(i < h ? '♥' : '♣', X + cw / 2, Y + ch / 2);
    }
    var top = 30 + ch, bh = H - top - 24, half = W / 2;
    for (var s = 0; s < 2; s++) {
      var mx = Math.max(1, Math.max.apply(null, cnt[s])), bw = (half - 40) / 5;
      for (var yv = 0; yv < 5; yv++) {
        var bx = s * half + 20 + yv * bw, v = cnt[s][yv], hh = bh * v / mx;
        g.fillStyle = s ? ac : fg; g.globalAlpha = 0.7; g.fillRect(bx + 3, top + bh - hh, bw - 6, hh); g.globalAlpha = 1;
        g.fillStyle = fg; g.font = '12px sans-serif'; g.fillText(String(yv), bx + bw / 2, top + bh + 10);
        if (v) g.fillText(String(v), bx + bw / 2, top + bh - hh - 8);
      }
      g.fillText(s ? T.ql : T.pl, s * half + half / 2, H - 4);
    }
  }
  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
    if (a === 'hm' && h > 0) { h--; cnt = [[0,0,0,0,0],[0,0,0,0,0]]; drawn = []; lastZ = null; }
    if (a === 'hp' && h < N) { h++; cnt = [[0,0,0,0,0],[0,0,0,0,0]]; drawn = []; lastZ = null; }
    if (a === 'x') x = 1 - x;
    if (a === 'd') one();
    if (a === 'm') for (var i = 0; i < 100; i++) one();
    if (a === 'r') { cnt = [[0,0,0,0,0],[0,0,0,0,0]]; drawn = []; lastZ = null; }
    render();
  });
  new ResizeObserver(render).observe(stage);
  render();
})();
