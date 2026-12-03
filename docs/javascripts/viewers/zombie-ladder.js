(function () {
  var ID = 'zombie-ladder';
  var root = document.getElementById(ID + '-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    n: 'Columns n', k: 'Zombies', round: 'Round', dist: 'Distances', reset: 'Reset', stay: 'Stay',
    phZ: 'Click a dot to place zombie ', phS: 'Click a dot to place the survivor.',
    mvZ: 'Zombie turn: move zombie ', mvZ2: ' to a highlighted dot (distance −1).',
    mvS: 'Survivor turn: click a neighbouring dot, or press Stay.',
    caught: 'Caught! The zombies win in round ', status: 'Status', cell: 'dot'
  } : {
    n: '横の列数 n', k: 'ゾンビの数', round: 'ラウンド', dist: '距離', reset: 'やり直す', stay: 'とどまる',
    phZ: '点を押してゾンビを置く：', phS: '点を押して生存者を置く。',
    mvZ: 'ゾンビの手番：ゾンビ', mvZ2: 'を光った点へ動かす（距離が1減る点）。',
    mvS: '生存者の手番：隣の点を押すか「とどまる」を押す。',
    caught: '捕まった！ゾンビ側の勝ち。ラウンド ', status: '状態', cell: '点'
  };
  // 純粋な関数
  function dist(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }
  function nbrs(p, n) {
    var r = [];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var q = [p[0] + d[0], p[1] + d[1]];
      if (q[0] >= 0 && q[0] < 2 && q[1] >= 0 && q[1] < n) r.push(q);
    });
    return r;
  }
  function zOpts(z, s, n) { return nbrs(z, n).filter(function (q) { return dist(q, s) === dist(z, s) - 1; }); }
  function eq(a, b) { return a && b && a[0] === b[0] && a[1] === b[1]; }

  var st = { n: 4, k: 1 };
  function reset() { st.z = []; st.s = null; st.phase = 'placeZ'; st.zi = 0; st.round = 0; st.over = false; render(); }

  root.className = 'zl-viewer';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage"></div><div class="vw-hint"></div>' +
    '<div class="vw-controls"><div class="vw-row zl-r1"></div><div class="vw-row zl-r2"></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), hint = root.querySelector('.vw-hint');
  var r1 = root.querySelector('.zl-r1'), r2 = root.querySelector('.zl-r2');
  function btn(label, f, aria) { var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label; b.setAttribute('aria-label', aria || label); b.onclick = f; return b; }
  var nLab = document.createElement('span'); nLab.className = 'zl-lab';
  r1.appendChild(btn('−', function () { if (st.n > 2) { st.n--; reset(); } }, T.n + ' −'));
  r1.appendChild(nLab);
  r1.appendChild(btn('+', function () { if (st.n < 8) { st.n++; reset(); } }, T.n + ' +'));
  var kLab = document.createElement('span'); kLab.className = 'zl-lab';
  r1.appendChild(btn('−', function () { if (st.k > 1) { st.k--; reset(); } }, T.k + ' −'));
  r1.appendChild(kLab);
  r1.appendChild(btn('+', function () { if (st.k < 2) { st.k++; reset(); } }, T.k + ' +'));
  var stayB = btn(T.stay, function () { survMove(st.s); });
  r2.appendChild(stayB);
  r2.appendChild(btn(T.reset, reset));

  function survMove(q) {
    st.s = q;
    if (st.z.some(function (z) { return eq(z, q); })) { st.over = true; }
    else { st.phase = 'moveZ'; st.zi = 0; st.moved = []; }
    render();
  }
  function click(q) {
    if (st.over) return;
    if (st.phase === 'placeZ') { st.z.push(q); if (st.z.length === st.k) st.phase = 'placeS'; }
    else if (st.phase === 'placeS') { if (st.z.some(function (z) { return eq(z, q); })) return; st.s = q; st.phase = 'moveZ'; st.zi = 0; }
    else if (st.phase === 'moveZ') {
      var ok = zOpts(st.z[st.zi], st.s, st.n).some(function (o) { return eq(o, q); });
      if (!ok) return;
      if (st.zi === 0) st.newZ = [];
      st.newZ.push(q); st.zi++;
      if (st.zi === st.k) {
        st.z = st.newZ; st.round++;
        if (st.z.some(function (z) { return eq(z, st.s); })) st.over = true; else st.phase = 'moveS';
      }
    } else if (st.phase === 'moveS') {
      var ok2 = nbrs(st.s, st.n).some(function (o) { return eq(o, q); });
      if (ok2) survMove(q); return;
    }
    render();
  }
  function curZ() {
    if (st.phase === 'moveZ' && st.zi > 0) return st.newZ.concat(st.z.slice(st.zi));
    return st.z;
  }
  function render() {
    nLab.textContent = T.n + ' ' + st.n; kLab.textContent = T.k + ' ' + st.k;
    var zs = curZ();
    var ds = st.s ? zs.map(function (z) { return dist(z, st.s); }).join(', ') : '–';
    stats.textContent = T.round + ': ' + st.round + '　' + T.dist + ': ' + ds;
    stayB.disabled = st.phase !== 'moveS' || st.over;
    if (st.over) hint.textContent = T.caught + st.round;
    else if (st.phase === 'placeZ') hint.textContent = T.phZ + (st.z.length + 1);
    else if (st.phase === 'placeS') hint.textContent = T.phS;
    else if (st.phase === 'moveZ') hint.textContent = T.mvZ + (st.zi + 1) + T.mvZ2;
    else hint.textContent = T.mvS;
    draw();
  }
  function draw() {
    var W = stage.clientWidth || 400, n = st.n;
    var gap = Math.min(64, (W - 40) / Math.max(n - 1, 1));
    var H = 2 * 40 + gap;
    var ox = (W - gap * (n - 1)) / 2, oy = 40;
    var P = function (p) { return [ox + p[1] * gap, oy + p[0] * gap]; };
    var s = '<svg class="zl-svg" width="' + W + '" height="' + H + '" role="group">';
    for (var i = 0; i < 2; i++) for (var j = 0; j < n; j++) nbrs([i, j], n).forEach(function (q) {
      var a = P([i, j]), b = P(q); s += '<line class="zl-edge" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>';
    });
    var hl = [];
    if (!st.over && st.phase === 'moveZ') hl = zOpts(st.z[st.zi], st.s, n);
    if (!st.over && st.phase === 'moveS') hl = nbrs(st.s, n);
    var zs = curZ();
    for (i = 0; i < 2; i++) for (j = 0; j < n; j++) {
      var p = [i, j], c = P(p), h = hl.some(function (q) { return eq(q, p); });
      s += '<g class="zl-node' + (h ? ' zl-hl' : '') + '" tabindex="0" data-i="' + i + '" data-j="' + j + '" aria-label="' + T.cell + ' ' + (i + 1) + ',' + (j + 1) + '">' +
        '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="13"/></g>';
      var zc = zs.filter(function (z) { return eq(z, p); }).length;
      if (zc) s += '<text class="zl-z" x="' + c[0] + '" y="' + (c[1] + 5) + '">Z' + (zc > 1 ? '²' : '') + '</text>';
      if (eq(st.s, p)) s += '<text class="zl-s" x="' + c[0] + '" y="' + (c[1] + (zc ? 30 : 5)) + '">S</text>';
    }
    s += '</svg>';
    stage.innerHTML = s;
    stage.querySelectorAll('.zl-node').forEach(function (g) {
      var q = [+g.dataset.i, +g.dataset.j];
      g.onclick = function () { click(q); };
      g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); click(q); } };
    });
  }
  if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(stage);
  reset();
})();
