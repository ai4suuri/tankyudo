// Demo: a=2 (X1>X2), b=3 (Y1>Y2>Y3), t=3, hidden order Y1>X1>Y2>X2>Y3.
// Checked by fixedPrefix() (enumerates all 10 merges, separate from verify.py):
// after Y1>X1: fixed prefix = [Y1]; after also X1>Y2: fixed prefix = [Y1, X1];
// 3rd place still open between Y2 and X2. The demo never shows a finished top 3.
(function () {
  var root = document.getElementById('two-club-top-ranking-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var A = 2, B = 3;
  function merges() {
    var out = [];
    (function rec(i, j, o) {
      if (i === A && j === B) { out.push(o.slice()); return; }
      if (i < A) { o.push('X' + (i + 1)); rec(i + 1, j, o); o.pop(); }
      if (j < B) { o.push('Y' + (j + 1)); rec(i, j + 1, o); o.pop(); }
    })(0, 0, []);
    return out;
  }
  function fixedPrefix(res) {
    var ms = merges().filter(function (m) { return res.every(function (r) { return m.indexOf(r[0]) < m.indexOf(r[1]); }); });
    var L = 0; while (L < 5 && ms.every(function (m) { return m[L] === ms[0][L]; })) L++;
    return ms[0].slice(0, L);
  }
  var R1 = [['Y1', 'X1']], R2 = [['Y1', 'X1'], ['X1', 'Y2']];
  var J = [
    ['クラブ X は X1>X2、クラブ Y は Y1>Y2>Y3 と順位が分かっています。全体の 1〜3 位を順位つきで決めます。', 'Club X is known as X1>X2, club Y as Y1>Y2>Y3. We want places 1 to 3 of everyone, in order.', [], [], []],
    ['1 位になれるのは X1 か Y1 だけです。ほかの人は自分のクラブの上の人に負けるからです。', 'Only X1 or Y1 can be first: everyone else is below a teammate.', [], [], ['X1', 'Y1']],
    ['試合 X1 対 Y1。Y1 が勝ちました。これで 1 位は Y1 に決まります。', 'Match X1 vs Y1: Y1 wins. So Y1 is first for sure.', R1, [], ['X1', 'Y1']],
    ['Y1 対 X2 の試合は要りません。Y1>X1>X2 なので結果はもう分かっています。', 'No need for Y1 vs X2: Y1>X1>X2 already tells the result.', R1, [['Y1', 'X2']], []],
    ['2 位の候補は X1 と Y2 です。', 'Candidates for second place: X1 and Y2.', R1, [], ['X1', 'Y2']],
    ['試合 X1 対 Y2。X1 が勝ち、2 位は X1 に決まります。', 'Match X1 vs Y2: X1 wins, so X1 is second.', R2, [], ['X1', 'Y2']],
    ['3 位の候補は Y2 と X2 です。まだどちらとも言えません。', 'Candidates for third: Y2 and X2. Not decided yet.', R2, [], ['Y2', 'X2']],
    ['これは結果の出方の一例にすぎません。どんな結果が出ても 1〜3 位を確実に決めるには、何試合あれば足りるでしょうか。', 'This is just one way results can go. How many matches always suffice to fix places 1 to 3, whatever the results?', R2, [], []]
  ];
  var frames = J.map(function (f) {
    var fx = fixedPrefix(f[2]);
    return {
      caption: en ? f[1] : f[0], res: f[2], skip: f[3], hl: f[4], fixed: fx,
      stats: [[en ? 'Matches' : '試合数', String(f[2].length)], [en ? 'Ranks fixed' : '確定した順位', fx.length + ' / 3']]
    };
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage tc-stage dm-tc-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    var W = stage.clientWidth || 400, H = 220, NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', '100%'); svg.setAttribute('height', H);
    var xc = W * 0.28, yc = W * 0.72, top = 50, step = 70;
    function P(n) { return [n[0] === 'X' ? xc : yc, top + (+n[1] - 1) * step]; }
    function add(t, at, cls, txt) { var e = document.createElementNS(NS, t); for (var k in at) e.setAttribute(k, at[k]); if (cls) e.setAttribute('class', cls); if (txt) e.textContent = txt; svg.appendChild(e); return e; }
    add('text', { x: xc, y: 18, 'text-anchor': 'middle' }, 'tc-head', en ? 'Club X' : 'クラブ X');
    add('text', { x: yc, y: 18, 'text-anchor': 'middle' }, 'tc-head', en ? 'Club Y' : 'クラブ Y');
    [['X1', 'X2'], ['Y1', 'Y2'], ['Y2', 'Y3']].forEach(function (e) { var p = P(e[0]), q = P(e[1]); add('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, 'tc-chain'); });
    fr.res.forEach(function (e) { var p = P(e[0]), q = P(e[1]); add('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, 'tc-match'); });
    fr.skip.forEach(function (e) { var p = P(e[0]), q = P(e[1]); add('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, 'dm-tc-skip'); });
    ['X1', 'X2', 'Y1', 'Y2', 'Y3'].forEach(function (n) {
      var q = P(n), rk = fr.fixed.indexOf(n);
      var cls = 'tc-node' + (fr.hl.indexOf(n) >= 0 ? ' tc-sel' : '') + (rk >= 0 ? ' tc-fixed' : '');
      var g = add('g', {}, cls);
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); c.setAttribute('r', 17); g.appendChild(c);
      var t = document.createElementNS(NS, 'text'); t.setAttribute('x', q[0]); t.setAttribute('y', q[1] + 5); t.setAttribute('text-anchor', 'middle'); t.textContent = n; g.appendChild(t);
      if (rk >= 0) { var r = document.createElementNS(NS, 'text'); r.setAttribute('x', q[0] + (n[0] === 'X' ? -36 : 36)); r.setAttribute('y', q[1] + 5); r.setAttribute('text-anchor', 'middle'); r.setAttribute('class', 'tc-rank'); r.textContent = (rk + 1) + (en ? '' : '位'); g.appendChild(r); }
    });
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
