// Demo on (3,1,2). Checked with v.py: step(3,1,2)=(1,3,2), step(1,3,2)=(2,1,3), step(2,1,3)=(1,2,3).
(function () {
  var root = document.getElementById('magazine-shelf-rounds-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  function marks(p) { var m = []; for (var i = 1; i < p.length; i++) if (p[i] < p[i - 1]) m.push(i); return m; }
  function step(p) { var mi = marks(p), out = p.filter(function (x, i) { return mi.indexOf(i) < 0; }); mi.forEach(function (i) { out.unshift(p[i]); }); return out; }
  var p0 = [3, 1, 2], p1 = step(p0), p2 = step(p1), p3 = step(p2);
  var J = [
    [p0, false, 0, 'n=3 の並び (3,1,2) から始めます。すぐ左の雑誌より番号が小さい雑誌に印を付け、印の付いた雑誌を左端へ移します。'],
    [p0, true, 0, 'ラウンド1：1 は左の 3 より小さいので印。2 は左の 1 より大きいので印は付きません。'],
    [p1, false, 1, '印の付いた 1 を左端へ差し込み (1,3,2) になりました。まだ 1,2,3 の順ではありません。'],
    [p1, true, 1, 'ラウンド2：印は付け直します。2 は左の 3 より小さいので印。3 は左の 1 より大きいので付きません。'],
    [p2, false, 2, '2 を左端へ移し (2,1,3) になりました。'],
    [p2, true, 2, 'ラウンド3：1 は左の 2 より小さいので印。3 は印なし。'],
    [p3, false, 3, '1 を左端へ移し 1,2,3 の順になったので終了です。この並びは3ラウンドかかりました。'],
    [p3, false, 3, '6通りの並びそれぞれで何ラウンドかかるか、その数ごとに何通りあるかを数えるのが問いです。']
  ];
  var E = [
    'Start from (3,1,2), n=3. Mark each magazine smaller than its left neighbour, then move the marked ones to the left end.',
    'Round 1: 1 is smaller than 3 on its left, so it is marked. 2 is larger than 1 on its left, so it is not.',
    'Marked 1 goes to the left end: (1,3,2). Not yet 1,2,3.',
    'Round 2: marks are redone. 2 is smaller than 3, so it is marked; 3 is larger than 1, so it is not.',
    '2 moves to the left end: (2,1,3).',
    'Round 3: 1 is smaller than 2, so it is marked. 3 is not.',
    '1 moves to the left end and the shelf reads 1,2,3: done. This order took 3 rounds.',
    'The question: for each of the 6 orders, count the rounds, and record how many orders need each number of rounds.'
  ];
  var frames = J.map(function (f, k) {
    return { p: f[0], mk: f[1], caption: en ? E[k] : f[3],
      stats: [[en ? 'Rounds' : 'ラウンド', String(f[2])], [en ? 'Marked' : '印', f[1] ? String(marks(f[0]).length) : '–']] };
  });
  var stage = document.createElement('div');
  stage.className = 'mgv-stage dm-mgv-stage'; stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    stage.innerHTML = '';
    var shelf = document.createElement('div'); shelf.className = 'mgv-shelf';
    var mi = fr.mk ? marks(fr.p) : [];
    fr.p.forEach(function (x, i) {
      var d = document.createElement('div');
      d.className = 'mgv-mag dm-mgv-mag' + (mi.indexOf(i) >= 0 ? ' mgv-marked' : '');
      d.style.width = '50px'; d.style.height = Math.round(60 + 70 * x / 3) + 'px'; d.textContent = x;
      shelf.appendChild(d);
    });
    stage.appendChild(shelf);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
