/* Demo: loop-order-shortest-table
   Example map (n=4): roads 2→4, 4→3, 3→1, each time 1.
   Table states are computed by running updates (i,j,k) in i→j→k order up to each step (pure fn tableAfter).
   Checked against python (verify step): in round 1 only (2,3,4): ∞→2 and (4,1,3): ∞→2 change the table;
   at (2,1,3) A[2][3]=∞ so nothing changes; at (2,1,4) A[4][1]=∞ so nothing changes. */
(function () {
  var INF = Infinity;
  var N = 4, EDGES = [[1, 3, 1], [3, 2, 1], [2, 0, 1]];
  function makeTable() {
    var A = [];
    for (var i = 0; i < N; i++) { A.push([]); for (var j = 0; j < N; j++) A[i].push(i === j ? 0 : INF); }
    EDGES.forEach(function (e) { A[e[0]][e[1]] = e[2]; });
    return A;
  }
  // table after performing all updates up to and including step (i,j,k) (1-based); null = none
  function tableAfter(step) {
    var A = makeTable(); if (!step) return A;
    var lim = ((step[0] - 1) * N + (step[1] - 1)) * N + (step[2] - 1);
    for (var t = 0; t <= lim; t++) {
      var i = Math.floor(t / (N * N)), j = Math.floor(t / N) % N, k = t % N;
      var s = A[i][k] + A[k][j]; if (s < A[i][j]) A[i][j] = s;
    }
    return A;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { tableAfter: tableAfter }; }
  if (typeof document === 'undefined') return;
  var root = document.getElementById('loop-order-shortest-table-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var L = en ? { step: 'update', ch: 'changes', none: '—' } : { step: '書き換え', ch: '変わった欄', none: '—' };

  var F = [
    { step: null, cell: null, ch: 0,
      ja: '4地点の地図。道は 2→4, 4→3, 3→1（時間はどれも1）。右が最初の表で、道のない欄は ∞。',
      en: 'A map with 4 places: roads 2→4, 4→3, 3→1 (each time 1). Right: the starting table; ∞ where there is no road.' },
    { step: [1, 4, 4], cell: [0, 3], ch: 0,
      ja: 'i=1 の行から始める。地点1から出る道がないので A[1][k] はどれも ∞ で、この行は何も変わらない。',
      en: 'Start with row i=1. No road leaves place 1, so every A[1][k] is ∞ and nothing in this row changes.' },
    { step: [2, 1, 3], cell: [1, 0], ch: 0, k: 2,
      ja: '書き換え (2,1,3)：A[2][3]+A[3][1] = ∞+1。いまの A[2][1]=∞ より小さくないので、書き換えない。',
      en: 'Update (2,1,3): A[2][3]+A[3][1] = ∞+1, which is not smaller than A[2][1]=∞, so nothing is replaced.' },
    { step: [2, 1, 4], cell: [1, 0], ch: 0, k: 3,
      ja: '書き換え (2,1,4)：A[2][4]+A[4][1] = 1+∞ = ∞。これも小さくないので、A[2][1] は ∞ のまま。',
      en: 'Update (2,1,4): A[2][4]+A[4][1] = 1+∞ = ∞. Not smaller either, so A[2][1] stays ∞.' },
    { step: [2, 3, 4], cell: [1, 2], ch: 1, k: 3,
      ja: '書き換え (2,3,4)：A[2][4]+A[4][3] = 1+1 = 2 は ∞ より小さいので、A[2][3] を 2 にする。',
      en: 'Update (2,3,4): A[2][4]+A[4][3] = 1+1 = 2 is smaller than ∞, so A[2][3] becomes 2.' },
    { step: [3, 4, 4], cell: [2, 3], ch: 1,
      ja: 'i=2 の残りと i=3 の行では、和がいまの値より小さくなる書き換えは起きない。',
      en: 'In the rest of row 2 and in row 3, no update finds a sum smaller than the current value.' },
    { step: [4, 1, 3], cell: [3, 0], ch: 2, k: 2,
      ja: '書き換え (4,1,3)：A[4][3]+A[3][1] = 1+1 = 2 なので、A[4][1] を 2 にする。',
      en: 'Update (4,1,3): A[4][3]+A[3][1] = 1+1 = 2, so A[4][1] becomes 2.' },
    { step: [4, 4, 4], cell: null, ch: 2,
      ja: 'これで1回が終わった。2回目は、この表から同じ順で書き換えを始める。',
      en: 'One round is finished. A second round would start from this table, in the same order.' },
    { step: [4, 4, 4], cell: null, ch: 2, ms: 5000,
      ja: 'この表は正しい表と同じだろうか。どんな4地点の地図でも正しくなるには、何回いるだろうか。',
      en: 'Is this the correct table? How many rounds are needed so that every map with 4 places gives it?' }
  ];
  var frames = F.map(function (f) {
    return { caption: en ? f.en : f.ja, ms: f.ms, step: f.step, cell: f.cell, k: f.k,
      stats: [[L.step, f.step ? '(' + f.step.join(',') + ')' : L.none], [L.ch, String(f.ch)]],
      table: tableAfter(f.step) };
  });

  var stage = document.createElement('div');
  stage.className = 'vw-stage lot-stage dm-lot-stage';
  stage.setAttribute('aria-hidden', 'true');
  var SVGNS = 'http://www.w3.org/2000/svg';
  function s(tag, a) { var e = document.createElementNS(SVGNS, tag); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function draw(fr) {
    stage.innerHTML = '';
    var W = stage.clientWidth || 560, wide = W >= 520;
    var gsize = wide ? Math.min(230, W / 2 - 10) : Math.min(200, W - 10);
    var svg = s('svg', { viewBox: '0 0 200 200', width: gsize, height: gsize, 'class': 'lot-graph' });
    var defs = s('defs', {}), mk = s('marker', { id: 'dm-lot-arrow', viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto' });
    mk.appendChild(s('path', { d: 'M0,0 L10,5 L0,10 z', 'class': 'lot-arrowhead' })); defs.appendChild(mk); svg.appendChild(defs);
    var pos = [];
    for (var v = 0; v < N; v++) { var t = -Math.PI / 2 + 2 * Math.PI * v / N; pos.push([100 + 75 * Math.cos(t), 100 + 75 * Math.sin(t)]); }
    EDGES.forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.sqrt(dx * dx + dy * dy), ux = dx / Ln, uy = dy / Ln;
      svg.appendChild(s('line', { x1: a[0] + ux * 14, y1: a[1] + uy * 14, x2: b[0] - ux * 14, y2: b[1] - uy * 14, 'class': 'lot-edge', 'marker-end': 'url(#dm-lot-arrow)' }));
    });
    var hi = {};
    if (fr.cell) { hi[fr.cell[0]] = 1; hi[fr.cell[1]] = 1; }
    if (fr.k != null) hi[fr.k] = 1;
    pos.forEach(function (p, v) {
      var g = s('g', { 'class': 'lot-node dm-lot-node' + (hi[v] ? ' lot-sel' : '') });
      g.appendChild(s('circle', { cx: p[0], cy: p[1], r: 12 }));
      var tx = s('text', { x: p[0], y: p[1] + 4 }); tx.textContent = v + 1; g.appendChild(tx);
      svg.appendChild(g);
    });
    var wrap = el('div', 'lot-wrap' + (wide ? ' lot-wide' : ''));
    wrap.appendChild(svg);
    var tb = el('table', 'lot-table'), hr = el('tr'); hr.appendChild(el('th', null, ''));
    for (var j = 0; j < N; j++) hr.appendChild(el('th', null, String(j + 1)));
    tb.appendChild(hr);
    for (var i = 0; i < N; i++) {
      var tr = el('tr'); tr.appendChild(el('th', null, String(i + 1)));
      for (var j2 = 0; j2 < N; j2++) {
        var x = fr.table[i][j2];
        var on = fr.cell && fr.cell[0] === i && fr.cell[1] === j2;
        var used = fr.k != null && fr.cell && ((i === fr.cell[0] && j2 === fr.k) || (i === fr.k && j2 === fr.cell[1]));
        tr.appendChild(el('td', on ? 'dm-lot-on' : (used ? 'dm-lot-used' : ''), x === INF ? '∞' : String(x)));
      }
      tb.appendChild(tr);
    }
    wrap.appendChild(tb);
    stage.appendChild(wrap);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
