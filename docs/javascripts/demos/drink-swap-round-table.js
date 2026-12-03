// Demo: 4 seats, orders A,A,B,B, delivery B,B,A,A.
// Checked (pure functions below + verify.py BFS): swapping seats 1-2 leaves B,B,A,A (4 wrong);
// then swapping seats 4-1 gives A,B,A,B, wrong = 2.
// Number of deliveries of 2 A + 2 B = 6 (verify.py). The minimum for B,B,A,A is never shown.
(function () {
  var root = document.getElementById('drink-swap-round-table-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var ORDER = ['A', 'A', 'B', 'B'];
  var COL = { A: '#d9822b', B: '#3a7bd5' };
  function swap(s, i, j) { var a = s.slice(), t = a[i]; a[i] = a[j]; a[j] = t; return a; }
  function wrong(s) { var c = 0; for (var i = 0; i < 4; i++) if (s[i] !== ORDER[i]) c++; return c; }
  var d0 = ['B', 'B', 'A', 'A'];
  var d1 = swap(d0, 0, 1);
  var d2 = swap(d1, 3, 0);
  var L = en ? ['Swaps', 'Wrong drinks'] : ['交換', '違う人'];
  var raw = [
    { s: d0, k: 0, hl: [], bad: null,
      ja: '4人が円卓に座り、注文は席1〜4の順に A,A,B,B。外の文字が注文、内の円が配られた飲み物です。',
      en: 'Four people at a round table ordered A,A,B,B (seats 1-4). Outer letter = order, inner disc = delivered drink.' },
    { s: d0, k: 0, hl: [], bad: null,
      ja: '配られ方は B,B,A,A。A 2杯・B 2杯の数は注文と同じですが、全員が違う飲み物を持っています。',
      en: 'The delivery is B,B,A,A. There are still two A and two B, but everyone holds the wrong drink.' },
    { s: d0, k: 0, hl: [0, 1, 3], bad: null,
      ja: '交換できるのは隣どうしだけ。輪なので、席1の隣は席2と席4です。',
      en: 'Only neighbours may swap. Since it is a ring, seat 1 is next to seats 2 and 4.' },
    { s: d0, k: 0, hl: [], bad: [0, 2],
      ja: '席1と席3は隣ではないので、この2人は直接交換できません。',
      en: 'Seats 1 and 3 are not neighbours, so they cannot swap directly.' },
    { s: d1, k: 1, hl: [0, 1], bad: null,
      ja: '席1と席2を交換。どちらも B なので並びは変わらず、回数だけが1増えます。',
      en: 'Swap seats 1 and 2. Both hold B, so nothing changes; only the count goes up by one.' },
    { s: d2, k: 2, hl: [3, 0], bad: null,
      ja: '席4と席1を交換。席1が A を受け取り、並びは A,B,A,B に。違う人は2人になりました。',
      en: 'Swap seats 4 and 1. Seat 1 gets A and the drinks become A,B,A,B. Now two people are wrong.' },
    { s: d0, k: 0, hl: [], bad: null, ms: 5000,
      ja: 'これは手順の一例にすぎません。B,B,A,A から全員そろえるには最少で何回の交換が要るでしょうか。',
      en: 'This is just one sequence. Starting from B,B,A,A, how few swaps can make everyone correct?' }
  ];
  var frames = raw.map(function (f) {
    var o = { s: f.s, hl: f.hl, bad: f.bad, caption: en ? f.en : f.ja, stats: [[L[0], String(f.k)], [L[1], String(wrong(f.s))]] };
    if (f.ms) o.ms = f.ms; return o;
  });
  var stage = document.createElement('div');
  stage.className = 'dsw-stage dm-dsw-stage';
  stage.setAttribute('aria-hidden', 'true');
  var ns = 'http://www.w3.org/2000/svg';
  function draw(f) {
    var w = stage.clientWidth || 320, h = stage.clientHeight || 280;
    var cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 40;
    stage.innerHTML = '';
    var svg = document.createElementNS(ns, 'svg'); svg.setAttribute('width', '100%'); svg.setAttribute('height', h); stage.appendChild(svg);
    function mk(t, a, txt) { var e = document.createElementNS(ns, t); for (var k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; svg.appendChild(e); return e; }
    function pos(i, r) { var a = -Math.PI / 2 + Math.PI * i / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    mk('circle', { cx: cx, cy: cy, r: Math.max(R - 26, 10), 'class': 'dsw-table' });
    if (f.bad) { var p = pos(f.bad[0], R), q = pos(f.bad[1], R);
      mk('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], 'class': 'dm-dsw-bad' });
      mk('text', { x: cx + 14, y: cy + 6, 'class': 'dm-dsw-x' }, '✕'); }
    for (var i = 0; i < 4; i++) {
      var p1 = pos(i, R), po = pos(i, R + 26);
      mk('text', { x: po[0], y: po[1] + 5, 'class': 'dsw-order', 'text-anchor': 'middle' }, ORDER[i]);
      if (f.hl.indexOf(i) >= 0) mk('circle', { cx: p1[0], cy: p1[1], r: 22, 'class': 'dm-dsw-hl' });
      mk('circle', { cx: p1[0], cy: p1[1], r: 16, fill: COL[f.s[i]], 'class': 'dsw-drink' + (f.s[i] === ORDER[i] ? '' : ' dsw-wrong') });
      mk('text', { x: p1[0], y: p1[1] + 5, 'class': 'dsw-dl', 'text-anchor': 'middle' }, f.s[i]);
      var ps = pos(i, Math.max(R - 32, 8));
      mk('text', { x: ps[0], y: ps[1] + 4, 'class': 'dm-dsw-seat', 'text-anchor': 'middle' }, (en ? '' : '席') + (i + 1));
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
