// Square-scoop ice cream viewer. Core: remains(S,a,k) — checked against v.py (node check.js).
(function () {
  var L = 10;
  function remains(S, a, k) {
    var H = 2 * L, A = 2 * a, eaten = {}, X, Y, i, j, c, p;
    for (X = -A; X <= H; X++) for (Y = -A; Y <= H; Y++) {
      c = 0;
      for (p = 0; p < S.length; p++) { var u = 2 * S[p][0], v = 2 * S[p][1]; if (u >= X && u <= X + A && v >= Y && v <= Y + A) c++; }
      if (c < k) for (i = X + 1; i < X + A; i++) for (j = Y + 1; j < Y + A; j++) eaten[i + ',' + j] = 1;
    }
    var R = [], set = {};
    for (i = A; i <= H - A; i++) for (j = A; j <= H - A; j++) if (!eaten[i + ',' + j]) { R.push([i, j]); set[i + ',' + j] = 1; }
    var seen = {}, n = 0;
    R.forEach(function (r) {
      var key = r[0] + ',' + r[1]; if (seen[key]) return; n++; seen[key] = 1; var st = [r];
      while (st.length) { var q = st.pop(); [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) { var kk = (q[0]+d[0]) + ',' + (q[1]+d[1]); if (set[kk] && !seen[kk]) { seen[kk] = 1; st.push([q[0]+d[0], q[1]+d[1]]); } }); }
    });
    return { pts: R, count: R.length, comps: n };
  }
  if (typeof module !== 'undefined') { module.exports = remains; return; }
  var root = document.getElementById('square-scoop-ice-cream-viewer'); if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? { chips: 'チップ', rem: '残りの点', comp: 'かたまり', hint: '盤の交点を押すとチップを置く・取る。a と k を変え「食べる」で残りを見る。', eat: '食べる', back: '戻す', clear: '全部消す', ex: '例に戻す', cell: '点' }
             : { chips: 'Chips', rem: 'Remaining', comp: 'Clusters', hint: 'Click a crossing to add/remove a chip. Set a and k, then press Eat to see what remains.', eat: 'Eat', back: 'Undo eat', clear: 'Clear', ex: 'Example', cell: 'point' };
  var S = [[4,4],[5,4],[4,5],[5,5],[7,7]], a = 2, k = 3, shown = false, res = null;
  root.className = 'sq-vw';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage"><svg class="sq-svg"></svg></div><div class="vw-hint">' + T.hint + '</div>' +
    '<div class="vw-controls"><div class="vw-row"><span>a</span><button class="vw-btn" data-d="a-">−</button><b class="sq-a"></b><button class="vw-btn" data-d="a+">+</button>' +
    '<span>k</span><button class="vw-btn" data-d="k-">−</button><b class="sq-k"></b><button class="vw-btn" data-d="k+">+</button></div>' +
    '<div class="vw-row"><button class="vw-btn vw-swap sq-eat" data-d="eat"><span>' + T.eat + '</span><span>' + T.back + '</span></button><button class="vw-btn" data-d="ex">' + T.ex + '</button><button class="vw-btn" data-d="clr">' + T.clear + '</button></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), svg = root.querySelector('svg');
  function has(x, y) { for (var i = 0; i < S.length; i++) if (S[i][0] === x && S[i][1] === y) return i; return -1; }
  function update() { res = shown ? remains(S, a, k) : null; draw(); }
  function draw() {
    var w = stage.clientWidth, s = Math.min(w, 320), u = s / (L + 1), o = u / 2, h = '', ns = 'http://www.w3.org/2000/svg';
    svg.setAttribute('width', s); svg.setAttribute('height', s);
    for (var t = 0; t <= L; t++) h += '<line class="sq-grid" x1="' + (o + t * u) + '" y1="' + o + '" x2="' + (o + t * u) + '" y2="' + (o + L * u) + '"/><line class="sq-grid" y1="' + (o + t * u) + '" x1="' + o + '" y2="' + (o + t * u) + '" x2="' + (o + L * u) + '"/>';
    h += '<rect class="sq-area" x="' + (o + a * u) + '" y="' + (o + a * u) + '" width="' + ((L - 2 * a) * u) + '" height="' + ((L - 2 * a) * u) + '"/>';
    if (res) res.pts.forEach(function (p) { h += '<circle class="sq-rem" cx="' + (o + p[0] / 2 * u) + '" cy="' + (o + (L - p[1] / 2) * u) + '" r="' + (u * 0.18) + '"/>'; });
    for (var x = 0; x <= L; x++) for (var y = 0; y <= L; y++) {
      var on = has(x, y) >= 0;
      h += '<circle tabindex="0" role="button" aria-label="' + T.cell + ' (' + x + ',' + y + ')' + (on ? ' ●' : '') + '" data-x="' + x + '" data-y="' + y + '" class="sq-pt' + (on ? ' sq-chip' : '') + '" cx="' + (o + x * u) + '" cy="' + (o + (L - y) * u) + '" r="' + (on ? u * 0.3 : u * 0.2) + '"/>';
    }
    svg.innerHTML = h;
    root.querySelector('.sq-a').textContent = a; root.querySelector('.sq-k').textContent = k;
    root.querySelector('.sq-eat').classList.toggle('sq-on', shown);
    stats.textContent = T.chips + ' ' + S.length + ' · ' + T.rem + ' ' + (res ? res.count : '–') + ' · ' + T.comp + ' ' + (res ? res.comps : '–');
  }
  function tog(x, y) { var i = has(x, y); if (i >= 0) S.splice(i, 1); else S.push([x, y]); update(); var el = svg.querySelector('[data-x="' + x + '"][data-y="' + y + '"]'); if (el) el.focus(); }
  svg.addEventListener('click', function (e) { var t = e.target; if (t.dataset && t.dataset.x) tog(+t.dataset.x, +t.dataset.y); });
  svg.addEventListener('keydown', function (e) { var t = e.target; if ((e.key === 'Enter' || e.key === ' ') && t.dataset.x) { e.preventDefault(); tog(+t.dataset.x, +t.dataset.y); } });
  root.querySelector('.vw-controls').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset.d;
    if (d === 'a-' && a > 1) a--; if (d === 'a+' && a < 4) a++; if (d === 'k-' && k > 1) k--; if (d === 'k+' && k < 9) k++;
    if (d === 'eat') shown = !shown; if (d === 'ex') { S = [[4,4],[5,4],[4,5],[5,5],[7,7]]; a = 2; k = 3; } if (d === 'clr') S = [];
    update();
  });
  root.querySelectorAll('.vw-btn').forEach(function (b) { b.setAttribute('aria-label', b.textContent.replace('−', '-')); });
  new ResizeObserver(draw).observe(stage); update();
})();
