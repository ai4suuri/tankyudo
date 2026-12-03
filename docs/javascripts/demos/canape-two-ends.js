// 列の両端から取るカナッペ — デモ
// 例：列1 [1,5,2]、列2 [0,1]、両端から取れる。一つの取り方（最善とは限らない）を見せる。
// 手順：A 2(列1奥) → B 1(列2奥) → A 5(列1奥) → B 1(列1) → A 0(列2)。
// 合計の推移 A:2,2,7,7,7 / B:0,1,1,2,2 は下の simulate() で計算し、手で足し算して照らした。
// 合法手の判定（端だけ）は viewer.js の legalEnds と同じ規則で、中央の 5 が最初は取れないことを確認。
(function () {
  var root = document.getElementById('canape-two-ends-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var ROWS = [[1, 5, 2], [0, 1]];
  var MOVES = [[0, 2], [1, 1], [0, 1], [0, 0], [1, 0]];
  function simulate(k) {
    var taken = {}, a = 0, b = 0;
    for (var t = 0; t < k; t++) {
      var m = MOVES[t], v = ROWS[m[0]][m[1]];
      taken[m[0] + ',' + m[1]] = 1;
      if (t % 2 === 0) a += v; else b += v;
    }
    return { taken: taken, a: a, b: b };
  }
  var C = ja ? [
    '列1は手前から 1,5,2、列2は 0,1。Aから交互に、どれかの列の手前か奥の端を1個ずつ取ります。',
    '最初に取れるのは光っている4個です。列1の真ん中の 5 は端ではないので、まだ取れません。',
    'Aが列1の奥の端 2 を取りました。これは一つの取り方の例で、最善とは限りません。',
    'Bが列2の奥の端 1 を取りました。列2には 0 が1個だけ残ります。',
    '列1の 5 が奥の端になったので、取れるようになりました。Aが 5 を取ります。',
    'Bが列1に残った 1 を取ります。列に1個だけなら、それが手前の端でも奥の端でもあります。',
    'Aが最後の 0 を取って終わりです。この取り方では A−B はこの値でした。',
    '両者が最善を尽くすと A−B はいくつか。手前からしか取れないときと比べて変わるか。'
  ] : [
    'Row 1 is 1,5,2 front to back; row 2 is 0,1. Starting with A, players alternately take one canapé from the front or back end of a row.',
    'The four glowing canapés can be taken first. The middle 5 of row 1 is not at an end, so it cannot be taken yet.',
    'A takes 2 from the back of row 1. This is just one way to play, not necessarily the best.',
    'B takes 1 from the back of row 2. Only the 0 remains in row 2.',
    'The 5 is now at the back end of row 1, so it can be taken. A takes it.',
    'B takes the 1 left in row 1. A lone canapé is both the front and the back end.',
    'A takes the last 0 and the game ends. This is A−B for this particular play.',
    'Under best play, what is A−B? Does it differ from the front-only case?'
  ];
  var L = ja ? ['A の合計', 'B の合計', 'A−B'] : ['A total', 'B total', 'A−B'];
  var steps = [0, 0, 1, 2, 3, 4, 5, 5];
  var frames = C.map(function (c, i) {
    var s = simulate(steps[i]);
    return { caption: c, k: steps[i], hl: i === 1, bad: i === 1, stats: [[L[0], s.a], [L[1], s.b], [L[2], s.a - s.b]] };
  });
  var stage = document.createElement('div');
  stage.className = 'cte-stage dm-cte';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    var s = simulate(f.k);
    stage.innerHTML = '';
    var w = stage.clientWidth || 400, h = stage.clientHeight || 200;
    var cell = Math.max(28, Math.min(56, Math.floor((w - 70) / 4) - 6, Math.floor(h / 2) - 20));
    ROWS.forEach(function (r, i) {
      var line = document.createElement('div'); line.className = 'cte-line';
      var lab = document.createElement('span'); lab.className = 'cte-lab';
      lab.textContent = (ja ? '列' : 'row') + (i + 1); line.appendChild(lab);
      var tr = document.createElement('div'); tr.className = 'cte-track';
      var alive = [];
      r.forEach(function (_, j) { if (!s.taken[i + ',' + j]) alive.push(j); });
      r.forEach(function (v, j) {
        var c = document.createElement('span'), cls = 'cte-cell';
        if (s.taken[i + ',' + j]) cls += ' dm-cte-taken';
        else if (f.hl && (j === alive[0] || j === alive[alive.length - 1])) cls += ' cte-ok';
        else if (f.bad) cls += ' dm-cte-bad';
        c.className = cls;
        c.style.width = c.style.height = cell + 'px';
        c.style.fontSize = Math.round(cell * 0.42) + 'px';
        c.textContent = v;
        tr.appendChild(c);
      });
      line.appendChild(tr); stage.appendChild(line);
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
