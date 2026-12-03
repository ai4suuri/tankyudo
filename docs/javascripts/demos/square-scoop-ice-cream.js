// Demo: S={(4,4),(5,4),(4,5),(5,5),(7,7)}, a=2, k=2. Shows single scoops only (not the full result).
// Checked with node check.js: chip counts per scoop (closed square) = 0,4,1,2,1,2;
// eaten interior 0.5-grid points (union so far) = 9,9,18,18,23,23 (last two allowed scoops overlap). viewer.js remains() gives k=1:34/2, k=2:9/1, k=3:1/1 as v.py.
(function () {
  var S = [[4,4],[5,4],[4,5],[5,5],[7,7]], a = 2, k = 2, L = 10;
  function inSq(x, y, X, Y) { return x >= X && x <= X + a && y >= Y && y <= Y + a; }
  function count(X, Y) { return S.filter(function (p) { return inSq(p[0], p[1], X, Y); }).length; }
  function interior(X, Y) { var r = []; for (var i = 2 * X + 1; i < 2 * (X + a); i++) for (var j = 2 * Y + 1; j < 2 * (Y + a); j++) r.push(i + ',' + j); return r; }
  var scoops = [[0,0],[3,3],[6,6],[5,5],[5.5,5.5],[2.5,3]];
  var eaten = {}, frames = [];
  var ja = (typeof document !== 'undefined') && (document.documentElement.lang || '').indexOf('ja') === 0;
  var N = ja ? ['スコップ内', '食べてよいか', '食べた点'] : ['In scoop', 'Allowed', 'Eaten pts'];
  var Y = ja ? ['はい', 'いいえ'] : ['yes', 'no'];
  var cap = ja ? [
    'チップ5個、スコップは一辺 a=2 の正方形、k=2。周も含めてチップが2個未満なら、内部を食べてよい。',
    '左下 (0,0) に置く。チップは0個なので、内部の格子点を食べる（青）。',
    '左下 (3,3) に置くと、チップが4個入る。2個未満ではないので食べられない。',
    '左下 (6,6) に置く。チップ (7,7) が1個だけなので食べてよい。',
    '左下 (5,5) では周の上の (5,5) と (7,7) も数えて2個。食べられない。',
    '少しずらして左下 (5.5,5.5)。チップは (7,7) の1個で、食べてよい。',
    '左下 (2.5,3) ではチップ2個。食べられない。ここまでは置き方の一部にすぎない。',
    'あらゆる位置に置いた後、どの格子点が残り、いくつのかたまりになるだろうか。'
  ] : [
    'Five chips; the scoop is a square of side a=2; k=2. If it holds fewer than 2 chips (border included), its interior may be eaten.',
    'Corner at (0,0). No chips inside, so its interior grid points are eaten (blue).',
    'Corner at (3,3): 4 chips inside. Not fewer than 2, so this scoop is not allowed.',
    'Corner at (6,6): only the chip (7,7) is inside, so it may be eaten.',
    'Corner at (5,5): chips (5,5) and (7,7) on the border count too, making 2. Not allowed.',
    'Shift to corner (5.5,5.5): only (7,7) inside, so it may be eaten.',
    'Corner at (2.5,3): 2 chips. Not allowed. These are only a few of all placements.',
    'After trying every placement, which grid points remain, and into how many clusters do they split?'
  ];
  frames.push({ caption: cap[0], stats: [[N[0], '–'], [N[1], '–'], [N[2], 0]], sc: null, eat: [] });
  scoops.forEach(function (s, idx) {
    var c = count(s[0], s[1]), ok = c < k;
    if (ok) interior(s[0], s[1]).forEach(function (q) { eaten[q] = 1; });
    frames.push({ caption: cap[idx + 1], stats: [[N[0], c], [N[1], ok ? Y[0] : Y[1]], [N[2], Object.keys(eaten).length]], sc: s, ok: ok, eat: Object.keys(eaten) });
  });
  frames.push({ caption: cap[7], stats: [[N[0], '–'], [N[1], '–'], [N[2], Object.keys(eaten).length]], sc: null, eat: Object.keys(eaten), ms: 5000 });
  if (typeof module !== 'undefined') { module.exports = frames; return; }
  var root = document.getElementById('square-scoop-ice-cream-demo'); if (!root || !window.pzDemo) return;
  root.classList.add('dm-sq');
  var stage = document.createElement('div'); stage.className = 'vw-stage'; stage.setAttribute('aria-hidden', 'true');
  stage.style.display = 'flex'; stage.style.justifyContent = 'center';
  function draw(f) {
    var s = Math.max(120, Math.min(stage.clientWidth || 300, stage.clientHeight || 300, 320)), u = s / (L + 1), o = u / 2, h = '';
    var px = function (x) { return o + x * u; }, py = function (y) { return o + (L - y) * u; };
    for (var t = 0; t <= L; t++) h += '<line class="sq-grid" x1="' + px(t) + '" y1="' + py(0) + '" x2="' + px(t) + '" y2="' + py(L) + '"/><line class="sq-grid" x1="' + px(0) + '" y1="' + py(t) + '" x2="' + px(L) + '" y2="' + py(t) + '"/>';
    f.eat.forEach(function (q) { var p = q.split(','); h += '<circle class="dm-sq-eaten" cx="' + px(p[0] / 2) + '" cy="' + py(p[1] / 2) + '" r="' + u * 0.15 + '"/>'; });
    if (f.sc) h += '<rect class="dm-sq-scoop' + (f.ok ? '' : ' dm-sq-no') + '" x="' + px(f.sc[0]) + '" y="' + py(f.sc[1] + a) + '" width="' + a * u + '" height="' + a * u + '"/>';
    S.forEach(function (p) { h += '<circle class="sq-pt sq-chip" cx="' + px(p[0]) + '" cy="' + py(p[1]) + '" r="' + u * 0.3 + '"/>'; });
    stage.innerHTML = '<svg class="sq-svg" width="' + s + '" height="' + s + '">' + h + '</svg>';
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
