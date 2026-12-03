/* Swish demo. Cells are numbered r*3+c on a 4x3 card (rows 0-3, cols 0-2).
   Card A: point 0, circle 4. Card B as drawn: point 4, circle 9; flipped left-right: circle 11.
   Card C as drawn: point 0, circle 11; turned 180°: point 11, circle 0.
   Checked (test_viewer.js, separate from check.py): A, B, C are three different types,
   {A,B,C} is a swish, and no two of them alone form a swish.
   The status of each frame is computed by status() below (pure function). */
(function () {
  var root = document.getElementById('swish-random-hand-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  // status: for a list of placed cards {p,c}, count unmatched symbols and collisions
  function status(cards) {
    var pt = {}, ci = {}, clash = 0;
    cards.forEach(function (k) { if (pt[k.p]) clash++; pt[k.p] = 1; if (ci[k.c]) clash++; ci[k.c] = 1; });
    var lone = 0;
    for (var x = 0; x < 12; x++) if (!!pt[x] !== !!ci[x]) lone++;
    return { lone: lone, clash: clash };
  }
  var A = { p: 0, c: 4, n: 'A' }, B0 = { p: 4, c: 9, n: 'B' }, B1 = { p: 4, c: 11, n: 'B' },
      C0 = { p: 0, c: 11, n: 'C' }, C1 = { p: 11, c: 0, n: 'C' };
  var J = [
    '縦4×横3の透明なカード。●が点、○が円。カードは左右・上下に裏返すか180°回して重ねられます。',
    'カード A を置きます。点と円が1つずつあり、まだ相手がありません。',
    'カード B をそのまま重ねます。B の点が A の円に入りました。A の点と B の円はまだ一人です。',
    'B を左右に裏返します。B の円が右下の角へ移りました。',
    'カード C をそのまま重ねると、C の点が A の点と同じマスに来ます。点どうしは重ねられません。',
    'C を180°回します。どのマスも空か、点と円がちょうど1組。A・B・C の3枚でスウィッシュです。',
    'これは一つの例にすぎません。同じカードを2度使うことはできず、A・B・C はどの2枚でもスウィッシュになりません。',
    '36種類から k 枚を無作為に取るとき、この例のような組が含まれる確率は k とともにどう増えるでしょうか。'
  ];
  var E = [
    'A transparent 4x3 card. ● is a dot, ○ is a ring. Cards may be flipped left-right, top-bottom, or turned 180° before stacking.',
    'Place card A. It has one dot and one ring; neither has a partner yet.',
    'Stack card B as drawn. B\'s dot sits in A\'s ring. A\'s dot and B\'s ring are still alone.',
    'Flip B left-right. B\'s ring moves to the bottom-right corner.',
    'Stacking card C as drawn puts C\'s dot on A\'s dot. Two dots may not meet.',
    'Turn C by 180°. Every cell is empty or holds exactly one dot in one ring: A, B, C form a swish.',
    'This is just one example. A card cannot be used twice, and no two of A, B, C form a swish alone.',
    'Drawing k of the 36 types at random, how does the chance of containing such a set grow with k?'
  ];
  var L = ja ? { n: '重ねた枚数', lone: '一人の記号', clash: 'ぶつかり' } : { n: 'Cards', lone: 'Unpaired', clash: 'Clashes' };
  var sets = [[], [A], [A, B0], [A, B1], [A, B1, C0], [A, B1, C1], [A, B1, C1], [A, B1, C1]];
  var frames = sets.map(function (s, i) {
    var st = status(s);
    return { cards: s, caption: (ja ? J : E)[i], stats: [[L.n, String(s.length)], [L.lone, String(st.lone)], [L.clash, String(st.clash)]], ms: i === 0 || i === 6 ? 5000 : undefined };
  });
  var stage = document.createElement('div');
  stage.className = 'dm-sw-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var g = document.createElement('div'); g.className = 'dm-sw-card';
    for (var x = 0; x < 12; x++) {
      var cell = document.createElement('div'); cell.className = 'dm-sw-cell';
      var txt = '';
      f.cards.forEach(function (k) {
        if (k.p === x) txt += '<span class="dm-sw-sym dm-sw-' + k.n + '">●' + k.n + '</span>';
        if (k.c === x) txt += '<span class="dm-sw-sym dm-sw-' + k.n + '">○' + k.n + '</span>';
      });
      cell.innerHTML = txt;
      g.appendChild(cell);
    }
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
