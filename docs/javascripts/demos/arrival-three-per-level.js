/* Demo: one labeling (even doors A1->C1, B1->A1, C1->B1), start A1.
   Path A1,C1,B1,A1,goal 1 checked by check.py (python) and by sim() below. */
(function () {
  var root = document.getElementById('arrival-three-per-level-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var D = { A: ['C', '1'], B: ['A', '0'], C: ['B', '1'] }; // index 0 = even door
  function sim(s) { var c = { A: 0, B: 0, C: 0 }, v = s, out = [{ v: v, c: Object.assign({}, c), door: null }];
    while (D[v]) { var d = c[v] % 2; var nx = D[v][d]; c[v]++; out.push({ v: nx, c: Object.assign({}, c), from: v, door: d }); v = nx; } return out; }
  var tr = sim('A');
  var J = [
    '1段に3部屋。太い矢印が偶数扉、点線が奇数扉です。玉はA1から出発します。札はすべて0。',
    'A1を出た回数は0（偶数）なので偶数扉からC1へ。A1の札が1になります。',
    'C1の札は0なので偶数扉からB1へ。C1の札が1になります。',
    'B1の札は0なので偶数扉からA1へ戻ります。玉は同じ部屋に何度も来ることがあります。',
    'A1の札は1（奇数）。今度は偶数扉ではなく奇数扉を通ります。行き先はゴール1。',
    'ゴールに着いたので止まります。これは札の付け方8通りのうちの1つにすぎません。',
    '各部屋の札の付け方を変えると行き先も変わりえます。ゴール1に着くのは何通りでしょうか。'
  ];
  var E = [
    'Three rooms on one level. Bold arrow = even door, dashed = odd door. The ball starts at A1. All counters are 0.',
    'A1 has been left 0 times (even), so the ball takes the even door to C1. A1\'s counter becomes 1.',
    'C1\'s counter is 0, so the even door leads to B1. C1\'s counter becomes 1.',
    'B1\'s counter is 0, so the even door leads back to A1. The ball may visit a room many times.',
    'A1\'s counter is 1 (odd). This time the ball takes the odd door, not the even one: goal 1.',
    'The ball stops at a goal. This is just one of the 8 labelings.',
    'Changing the labels can change the goal. How many labelings lead to goal 1?'
  ];
  var idx = [0, 1, 2, 3, 4, 4, 4];
  var frames = idx.map(function (k, i) { var s = tr[k]; return {
    caption: (en ? E : J)[i], v: s.v, c: s.c, from: i >= 1 && i <= 4 ? s.from : null, to: i >= 1 && i <= 4 ? s.v : null,
    stats: [[en ? 'Ball' : '玉の位置', D[s.v] ? s.v + '1' : (en ? 'goal ' : 'ゴール') + s.v], [en ? 'Moves' : '移動', String(k)]] }; });
  var stage = document.createElement('div'); stage.className = 'av3-stage dm-av3-stage'; stage.setAttribute('aria-hidden', 'true');
  var NS = 'http://www.w3.org/2000/svg';
  var P = { '1': [90, 50], '0': [310, 50], A: [70, 200], B: [200, 250], C: [330, 200] };
  function draw(f) {
    stage.innerHTML = ''; var svg = document.createElementNS(NS, 'svg'); stage.appendChild(svg); svg.setAttribute('viewBox', '0 0 400 300');
    function S(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
    var m = S('marker', { id: 'dm-av3-ar', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' }, S('defs', {}));
    S('path', { d: 'M0,0L10,5L0,10z', class: 'av3-head' }, m);
    Object.keys(D).forEach(function (r) { D[r].forEach(function (t, i) {
      var a = P[r], b = P[t], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, o = 8;
      var cls = (i === 0 ? 'av3-even' : 'av3-odd') + (f.from === r && f.to === t ? ' dm-av3-used' : '');
      S('line', { x1: a[0] + ux * 30 - uy * o, y1: a[1] + uy * 30 + ux * o, x2: b[0] - ux * 32 - uy * o, y2: b[1] - uy * 32 + ux * o, class: cls, 'marker-end': 'url(#dm-av3-ar)' });
    }); });
    ['1', '0'].forEach(function (g) {
      S('rect', { x: P[g][0] - 34, y: P[g][1] - 22, width: 68, height: 44, rx: 8, class: 'av3-goal' + (f.v === g ? ' av3-here' : '') });
      S('text', { x: P[g][0], y: P[g][1] + 6, class: 'av3-t' }).textContent = (en ? 'goal ' : 'ゴール') + g;
    });
    ['A', 'B', 'C'].forEach(function (r) {
      S('circle', { cx: P[r][0], cy: P[r][1], r: 28, class: 'av3-node' + (f.v === r ? ' av3-here' : '') });
      S('text', { x: P[r][0], y: P[r][1] - 2, class: 'av3-t' }).textContent = r + '1';
      S('text', { x: P[r][0], y: P[r][1] + 15, class: 'av3-c' }).textContent = f.c[r];
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
