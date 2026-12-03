/* デモ：図C（r–a, r–b, a–x1, b–x2, b–x3、出口 x1,x2,x3）で一つの対局を見せる。
   確かめたこと：各コマの残りの道の数（5,5,5,4,3,3,3）と、コマ6で a から出口へ
   行けないことを、下の純粋な関数 reach で計算し、solve.py の reach（別実装）とも一致させた。
   この図で両者が最善を尽くしたときの勝者は書かない（一つの進め方にすぎない）。 */
(function () {
  var root = document.getElementById('escape-two-cuts-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var P = { r: [.5, .12], a: [.25, .5], b: [.75, .5], x1: [.25, .88], x2: [.6, .88], x3: [.9, .88] };
  var X = ['x1', 'x2', 'x3'];
  var E = [['r', 'a'], ['r', 'b'], ['a', 'x1'], ['b', 'x2'], ['b', 'x3']];
  function reach(alive, pos) {
    var seen = {}, st = [pos]; seen[pos] = 1;
    while (st.length) { var v = st.pop(); if (X.indexOf(v) >= 0) return true;
      E.forEach(function (e, i) { if (!alive[i]) return; var w = e[0] === v ? e[1] : e[1] === v ? e[0] : null;
        if (w && !seen[w]) { seen[w] = 1; st.push(w); } }); }
    return false;
  }
  var all = [1, 1, 1, 1, 1];
  var raw = [
    { pos: 'r', alive: all, round: 0,
      ja: '黒い点 r が逃亡者、赤い点 x1・x2・x3 が出口です。毎ラウンド、逃亡者が1歩動き、そのあと妨害者が道を2本消します。',
      en: 'The black point r is the fugitive; red x1, x2, x3 are exits. Each round the fugitive moves one step, then the blocker deletes two roads.' },
    { pos: 'r', alive: all, round: 0, bad: 'x2',
      ja: '動けるのは道でつながった隣だけです。r から x2 へは道がないので行けません。その場にとどまることも許されません。',
      en: 'Only a neighbour along a road can be reached. There is no road r–x2, so that move is not allowed; staying put is not allowed either.' },
    { pos: 'a', alive: all, round: 1, from: 'r',
      ja: 'ラウンド1：逃亡者は r から a へ動きました。まだ出口には着いていません。',
      en: 'Round 1: the fugitive moves from r to a. No exit yet.' },
    { pos: 'a', alive: [1, 0, 1, 1, 1], round: 1, cutNow: 1,
      ja: '妨害者の1本目：r–b を消しました。消した道は二度と使えません。',
      en: 'Blocker, first deletion: road r–b. A deleted road can never be used again.' },
    { pos: 'a', alive: [1, 0, 0, 1, 1], round: 1, cutNow: 2,
      ja: '妨害者の2本目：a–x1 を消しました。道は図のどこのものでも消せます（残りが1本ならその1本だけ）。',
      en: 'Second deletion: road a–x1. Any road anywhere may be deleted (if only one is left, just that one).' },
    { pos: 'a', alive: [1, 0, 0, 1, 1], round: 1, check: true },
    { pos: 'a', alive: [1, 0, 0, 1, 1], round: 1, ms: 6000,
      ja: 'これは一つの進め方にすぎません。最初に b へ動いていたら？ 両者が最善を尽くすと、どちらが勝つでしょうか。',
      en: 'This is only one way the play can go. What if the fugitive had gone to b? With best play on both sides, who wins?' }
  ];
  var frames = raw.map(function (f) {
    var n = f.alive.filter(Boolean).length, cap;
    if (f.check) {
      var ok = reach(f.alive, f.pos);
      cap = ok ? (ja ? 'a から出口へまだ行けます。' : 'An exit can still be reached from a.')
        : (ja ? '判定：a から残った道（a–r だけ）をたどっても出口へ行けません。この対局は妨害者の勝ちです。'
              : 'Check: from a, the remaining roads (only a–r) lead to no exit. The blocker wins this play.');
    } else cap = ja ? f.ja : f.en;
    return { caption: cap, ms: f.ms, pos: f.pos, alive: f.alive, bad: f.bad, cutNow: f.cutNow,
      stats: [[ja ? 'ラウンド' : 'Round', String(f.round)], [ja ? '残りの道' : 'Roads left', String(n)]] };
  });
  var stage = document.createElement('div');
  stage.className = 'nm-stage dm-nm-stage'; stage.setAttribute('aria-hidden', 'true');
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function draw(f) {
    var W = stage.clientWidth || 400, H = stage.clientHeight || 260, R = Math.max(8, Math.min(14, W / 40));
    var svg = el('svg', { width: W, height: H, class: 'nm-svg' });
    function xy(v) { var c = P[v]; return [R + c[0] * (W - 2 * R), R + c[1] * (H - 2 * R)]; }
    E.forEach(function (e, i) {
      var a = xy(e[0]), b = xy(e[1]);
      var cl = 'nm-edge' + (f.alive[i] ? '' : ' nm-gone');
      if (f.cutNow && i === [1, 2][f.cutNow - 1]) cl += ' dm-nm-cut';
      svg.appendChild(el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: cl }));
    });
    if (f.bad) { var a = xy('r'), b = xy(f.bad);
      svg.appendChild(el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'dm-nm-bad' })); }
    Object.keys(P).forEach(function (v) {
      var c = xy(v), cl = 'nm-node' + (X.indexOf(v) >= 0 ? ' nm-exit' : '') + (v === f.pos ? ' nm-fug' : '');
      svg.appendChild(el('circle', { cx: c[0], cy: c[1], r: R, class: cl }));
      var t = el('text', { x: c[0] + R + 3, y: c[1] - R, class: 'dm-nm-lbl' }); t.textContent = v; svg.appendChild(t);
    });
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
