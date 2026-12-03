// Demo: one small network of 2 splitters, stepped through.
// Verified (verify.py exact fractions, and splNet in viewer.js via test.js):
//  A->[B,exit], B->[exit,exit]: exits 1/2, 1/4, 1/4.
//  A->[B,exit], B->[A,exit]:   A carries 4/3, B 2/3, exits 2/3, 1/3.
//  A->[B,B],   B->[A,A]:       A would have 3 inlets (external + 2) -> not allowed.
(function () {
  var root = document.getElementById('splitter-even-share-demo');
  if (!root || !window.pzDemo) return;
  var EN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  function T(ja, en) { return EN ? en : ja; }
  var S = T('分配器', 'Splitters'), E = T('最終出口', 'Final exits'), R = T('状態', 'Status');
  var N1 = [1, -1, -1, -1], N2 = [1, -1, 0, -1], N3 = [1, 1, 0, 0];
  // lab: label per arc index (0..3) or exit; nodeLab: total flow through each splitter
  var frames = [
    { t: N1, lab: ['', '', '', ''], nl: ['', ''], inl: '1',
      caption: T('分配器A・Bと最終出口3個の例です。外からの量1はAに入ります。分配器は入ってきた合計を2つの出口へ半分ずつ送ります。',
        'An example with splitters A, B and 3 final exits. The outside flow of 1 enters A. A splitter sends half of its total inflow to each of its two outlets.'),
      stats: [[S, 2], [E, 3], [R, T('配線した', 'wired')]] },
    { t: N1, lab: ['', '', '', ''], nl: ['1', ''], inl: '1', hi: [0],
      caption: T('Aに入る流れの合計は1です。', 'The total flowing into A is 1.'),
      stats: [[S, 2], [E, 3], [R, T('Aに1', '1 into A')]] },
    { t: N1, lab: ['1/2', '1/2', '', ''], nl: ['1', '1/2'], inl: '1', hi: [0],
      caption: T('Aは1を半分ずつ送ります。1/2がBへ、1/2が最終出口1へ行きます。', 'A splits 1 in half: 1/2 goes to B and 1/2 goes to final exit 1.'),
      stats: [[S, 2], [E, 3], [R, T('Aが分けた', 'A split')]] },
    { t: N1, lab: ['1/2', '1/2', '1/4', '1/4'], nl: ['1', '1/2'], inl: '1', hi: [1],
      caption: T('Bに入った1/2も半分ずつに分かれ、最終出口2と3へ1/4ずつ届きます。', 'The 1/2 entering B is also halved: 1/4 reaches each of final exits 2 and 3.'),
      stats: [[S, 2], [E, 3], [R, T('Bが分けた', 'B split')]] },
    { t: N1, lab: ['1/2', '1/2', '1/4', '1/4'], nl: ['1', '1/2'], inl: '1', hi: [],
      caption: T('届いた量は 1/2, 1/4, 1/4 で、合計は1です。3個そろって1/3ではないので、この配線は目標を満たしません。',
        'The exits receive 1/2, 1/4, 1/4, totalling 1. They are not all 1/3, so this wiring does not meet the goal.'),
      stats: [[S, 2], [E, 3], [R, T('等しくない', 'not equal')]], ms: 4500 },
    { t: N2, lab: ['', '', '', ''], nl: ['', ''], inl: '1', hi: [1],
      caption: T('配線を一つ変えます。Bの出口の1本をAへ戻します。戻る輪は許されます。Aの入口は外からとBからの2本です。',
        'Change one pipe: send one of B\'s outlets back to A. Loops are allowed. A now has 2 inlets: from outside and from B.'),
      stats: [[S, 2], [E, 2], [R, T('輪あり', 'loop')]] },
    { t: N2, lab: ['2/3', '2/3', '1/3', '1/3'], nl: ['4/3', '2/3'], inl: '1', hi: [0, 1],
      caption: T('流れは輪を回り続け、落ち着くとAを通る合計は4/3、Bは2/3です。最終出口には2/3と1/3が届きます。',
        'Flow keeps circling; when it settles, A carries 4/3 in total and B carries 2/3. The final exits get 2/3 and 1/3.'),
      stats: [[S, 2], [E, 2], [R, T('等しくない', 'not equal')]], ms: 4500 },
    { t: N3, lab: ['', '', '', ''], nl: ['', ''], inl: '1', bad: [0],
      caption: T('この配線は許されません。Aに外から・Bから2本の計3本が入りますが、入口は最大2本です。',
        'This wiring is not allowed: A would get 3 inlets (outside plus 2 from B), but a splitter has at most 2.'),
      stats: [[S, 2], [E, 0], [R, T('入口3本', '3 inlets')]] },
    { t: N1, lab: ['', '', '', ''], nl: ['', ''], inl: '1', hi: [],
      caption: T('分配器2個のどんな配線なら、最終出口3個に1/3ずつ届くでしょうか。そして n 個の出口には何個要るでしょうか。',
        'With 2 splitters, can some wiring give 1/3 to each of 3 final exits? And how many splitters do n exits need?'),
      stats: [[S, 2], [E, 3], [R, '?']], ms: 4500 }
  ];

  var stage = document.createElement('div');
  stage.className = 'spl-stage dm-spl-stage';
  stage.setAttribute('aria-hidden', 'true');
  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs, parent) { var e = document.createElementNS(SVGNS, tag); for (var a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; }

  function draw(fr) {
    var W = Math.max(300, stage.clientWidth || 560), H = 250, k = 2, t = fr.t;
    stage.innerHTML = '';
    var svg = sv('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H });
    var mk = sv('marker', { id: 'dm-spl-arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, sv('defs', {}, svg));
    sv('path', { d: 'M0,0 L10,5 L0,10 z', 'class': 'spl-arrhead' }, mk);
    var Rr = 18, Y = 105, X = [W / 3, 2 * W / 3];
    function lab(x, y, s, cls) { if (!s) return; var g = sv('text', { x: x, y: y, 'class': cls || 'spl-flow', 'text-anchor': 'middle' }, svg); g.textContent = s; }
    sv('path', { d: 'M' + X[0] + ',14 L' + X[0] + ',' + (Y - Rr - 2), 'class': 'spl-edge spl-inlet', 'marker-end': 'url(#dm-spl-arr)' }, svg);
    lab(X[0] + 14, 14, fr.inl);
    var exitNo = 0;
    for (var s = 0; s < k; s++) for (var j = 0; j < 2; j++) {
      var x = t[2 * s + j], d, lx, ly, L = fr.lab[2 * s + j];
      if (x < 0) {
        var ex = X[s] + (j ? 26 : -26), ey = 205;
        sv('path', { d: 'M' + (X[s] + (j ? 8 : -8)) + ',' + (Y + Rr - 3) + ' L' + ex + ',' + (ey - 13), 'class': 'spl-edge', 'marker-end': 'url(#dm-spl-arr)' }, svg);
        sv('rect', { x: ex - 12, y: ey - 12, width: 24, height: 24, rx: 3, 'class': 'spl-exit' }, svg);
        exitNo++; lab(ex, ey + 4, String(exitNo), 'spl-exitno');
        lab(ex, ey + 30, L);
        continue;
      }
      var dir = x > s ? 1 : -1, par = t[2 * s + 1 - j] === x ? (j ? 1.7 : 1) : 1, h = 48 * par;
      var x1 = X[s] + dir * Rr * 0.7, x2 = X[x] - dir * Rr * 0.7, y1 = Y - dir * Rr * 0.7, cy = Y - dir * h;
      d = 'M' + x1 + ',' + y1 + ' Q' + ((x1 + x2) / 2) + ',' + cy + ' ' + x2 + ',' + y1;
      sv('path', { d: d, 'class': 'spl-edge', 'marker-end': 'url(#dm-spl-arr)' }, svg);
      lx = (x1 + x2) / 2; ly = (2 * y1 + 2 * cy) / 4 + (dir > 0 ? -4 : 14);
      lab(lx, ly, L);
    }
    for (s = 0; s < k; s++) {
      var on = (fr.hi || []).indexOf(s) >= 0, bad = (fr.bad || []).indexOf(s) >= 0;
      var g = sv('g', { 'class': 'spl-node dm-spl-node' + (on ? ' spl-on' : '') + (bad ? ' spl-bad' : '') }, svg);
      sv('circle', { cx: X[s], cy: Y, r: Rr }, g);
      var tx = sv('text', { x: X[s], y: Y + 5, 'text-anchor': 'middle' }, g); tx.textContent = 'AB'[s];
      if (fr.nl[s]) lab(X[s] + Rr + 18, Y + 5, '(' + fr.nl[s] + ')', 'spl-flow dm-spl-total');
    }
    stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
