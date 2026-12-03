// Viewer: reachable points after exactly t seconds. Core: reach(a,b,t) (pure).
// Checked against check.py (python set iteration): (1,1),(2,1),(3,2),(1,2) for t=1..6 match.
(function () {
  var root = document.getElementById('kururin-reachable-points-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    a: 'a', b: 'b', t: 't（秒）', n: '点の数',
    hint: '黒い点が、ちょうど t 秒後に駒がいうる点です。中央の枠が原点です。',
    tm: '1秒戻す', tp: '1秒進める', reset: '0秒に戻す', am: 'a を減らす', ap: 'a を増やす', bm: 'b を減らす', bp: 'b を増やす'
  } : {
    a: 'a', b: 'b', t: 't (s)', n: 'points',
    hint: 'Dark dots are where the piece can be after exactly t seconds. The framed cell is the origin.',
    tm: 'Back 1 s', tp: 'Forward 1 s', reset: 'Reset to 0 s', am: 'Decrease a', ap: 'Increase a', bm: 'Decrease b', bp: 'Increase b'
  };
  var MAXT = 6, MAXS = 4, R = MAXS * MAXT;
  function reach(a, b, t) {
    var m = [[0,0],[a,0],[-a,0],[0,a],[0,-a],[b,b],[b,-b],[-b,b],[-b,-b]];
    var S = new Set(['0,0']);
    for (var i = 0; i < t; i++) {
      var N = new Set();
      S.forEach(function (k) { var p = k.split(',').map(Number);
        m.forEach(function (d) { N.add((p[0]+d[0]) + ',' + (p[1]+d[1])); }); });
      S = N;
    }
    return S;
  }
  var st = { a: 1, b: 1, t: 0 };
  root.classList.add('krp-root');
  root.innerHTML = '<div class="vw-stats krp-stats" aria-live="polite"></div>' +
    '<div class="vw-stage krp-stage"><canvas class="krp-canvas"></canvas></div>' +
    '<div class="vw-hint krp-hint"></div><div class="vw-controls krp-controls">' +
    '<div class="vw-row"><button class="vw-btn" data-k="am">a −</button><button class="vw-btn" data-k="ap">a +</button>' +
    '<button class="vw-btn" data-k="bm">b −</button><button class="vw-btn" data-k="bp">b +</button></div>' +
    '<div class="vw-row"><button class="vw-btn" data-k="tm">t −</button><button class="vw-btn" data-k="tp">t +</button>' +
    '<button class="vw-btn" data-k="reset"></button></div></div>';
  var stats = root.querySelector('.krp-stats'), stage = root.querySelector('.krp-stage'),
      cv = root.querySelector('canvas');
  root.querySelector('.krp-hint').textContent = T.hint;
  root.querySelectorAll('button').forEach(function (bt) {
    var k = bt.getAttribute('data-k'); bt.setAttribute('aria-label', T[k]);
    if (k === 'reset') bt.textContent = T.reset;
    bt.addEventListener('click', function () {
      if (k === 'am') st.a = Math.max(1, st.a - 1); if (k === 'ap') st.a = Math.min(MAXS, st.a + 1);
      if (k === 'bm') st.b = Math.max(1, st.b - 1); if (k === 'bp') st.b = Math.min(MAXS, st.b + 1);
      if (k === 'tm') st.t = Math.max(0, st.t - 1); if (k === 'tp') st.t = Math.min(MAXT, st.t + 1);
      if (k === 'reset') st.t = 0;
      draw();
    });
  });
  function col(n) { return getComputedStyle(root).getPropertyValue(n).trim() || '#888'; }
  function draw() {
    var S = reach(st.a, st.b, st.t);
    stats.textContent = 'a = ' + st.a + '　b = ' + st.b + '　' + T.t + ' = ' + st.t + '　' + T.n + ' = ' + S.size;
    var w = stage.clientWidth, h = stage.clientHeight, sz = Math.max(100, Math.min(w, h));
    var dpr = window.devicePixelRatio || 1;
    cv.width = sz * dpr; cv.height = sz * dpr; cv.style.width = sz + 'px'; cv.style.height = sz + 'px';
    var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = 2 * R + 1, cell = sz / n;
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, sz, sz);
    c.strokeStyle = '#ddd6c4'; c.lineWidth = 0.5;
    for (var i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i*cell,0); c.lineTo(i*cell,sz); c.stroke();
      c.beginPath(); c.moveTo(0,i*cell); c.lineTo(sz,i*cell); c.stroke(); }
    c.fillStyle = '#1d2a3a';
    S.forEach(function (k) { var p = k.split(',').map(Number);
      c.beginPath(); c.arc((p[0]+R+0.5)*cell, (R-p[1]+0.5)*cell, Math.max(1, cell*0.38), 0, 7); c.fill(); });
    c.strokeStyle = '#c0392b'; c.lineWidth = 1.5; c.strokeRect(R*cell, R*cell, cell, cell);
  }
  if (window.ResizeObserver) new ResizeObserver(draw).observe(stage);
  draw();
})();
