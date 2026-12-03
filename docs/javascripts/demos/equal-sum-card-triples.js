// Demo: m=3, cards 1..9. Total 45, so each group would need 45/3 = 15.
// Shown attempt (NOT a solution): A={2,4,9} sum 15, B={1,6,7} sum 14, C={3,5,8} sum 16.
// Sums computed by sum() below at load and asserted; matches check.py style enumeration (this split is not among the 2 found).
(function () {
  var root = document.getElementById('equal-sum-card-triples-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  var A = [2, 4, 9], B = [1, 6, 7], C = [3, 5, 8];
  if (sum(A) !== 15 || sum(B) !== 14 || sum(C) !== 16 || sum(A) + sum(B) + sum(C) !== 45) return;
  function g(a, b, c) { return [a || [], b || [], c || []]; }
  var L = en ? ['Group A', 'Group B', 'Group C', 'Status'] : ['組A', '組B', '組C', '判定'];
  function st(gs, s) { return [[L[0], gs[0].length ? sum(gs[0]) : '—'], [L[1], gs[1].length ? sum(gs[1]) : '—'], [L[2] + ' / ' + L[3], (gs[2].length ? sum(gs[2]) : '—') + ' / ' + s]]; }
  var J = en ? {
    c0: 'With m = 3 there are nine cards, 1 to 9. We split them into 3 groups of 3 cards and want every group to have the same sum.',
    c1: 'The nine cards add up to 45, so with 3 equal groups each group sum must be 45 ÷ 3 = 15.',
    c2: 'Try one split. Put 2, 4, 9 into group A. Its sum is 15.',
    c3: 'Put 1, 6, 7 into group B. Its sum is 14, not 15.',
    c4: 'The last three cards 3, 5, 8 go to group C. Its sum is 16.',
    c5: 'Sums 15, 14, 16 are not all equal, so this split does not count.',
    c6: 'Swapping groups or the order inside a group gives the same split; it is counted only once.',
    c7: 'How many splits of 1 to 9 make all three sums equal? And how does that count change with m?',
    ok: 'ok', ng: 'not equal', inc: '—'
  } : {
    c0: 'm = 3 なら、カードは 1〜9 の9枚です。3枚ずつ3組に分け、どの組も合計を同じにしたい。',
    c1: '9枚の合計は 45 です。3組の合計がそろうなら、1組の合計は 45 ÷ 3 = 15 になります。',
    c2: '一つ試してみます。組A に 2, 4, 9 を入れると、合計は 15 です。',
    c3: '組B に 1, 6, 7 を入れると、合計は 14 で、15 になりません。',
    c4: '残りの 3, 5, 8 を組C に入れると、合計は 16 です。',
    c5: '合計が 15, 14, 16 とそろわないので、この分け方は数えません。',
    c6: '組の並びや組の中の並びを入れ替えても、同じ分け方として1回だけ数えます。',
    c7: '1〜9 で合計がそろう分け方は何通りか。m を変えると、その個数はどう変わるか。',
    ok: 'そろう', ng: 'そろわない', inc: '—'
  };
  var frames = [
    { caption: J.c0, gs: g() }, { caption: J.c1, gs: g() },
    { caption: J.c2, gs: g(A) }, { caption: J.c3, gs: g(A, B) },
    { caption: J.c4, gs: g(A, B, C) }, { caption: J.c5, gs: g(A, B, C), bad: true },
    { caption: J.c6, gs: g([9, 2, 4], [6, 7, 1], [8, 3, 5]).reverse(), bad: true, ms: 4000 },
    { caption: J.c7, gs: g() }
  ];
  frames.forEach(function (f) { f.stats = st(f.gs, f.gs[2].length ? J.ng : J.inc); });
  var stage = document.createElement('div');
  stage.className = 'vw-stage eqt-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    var where = {}, h = '<div class="eqt-cards">';
    f.gs.forEach(function (gr, k) { gr.forEach(function (x) { where[x] = k; }); });
    for (var i = 1; i <= 9; i++) h += '<div class="eqt-card dm-eqt-card' + (i in where ? ' eqt-used' : '') + '">' + i + '<small>' +
      (i in where ? String.fromCharCode(65 + where[i]) : '&nbsp;') + '</small></div>';
    h += '</div><div class="eqt-groups">';
    for (var k = 0; k < 3; k++) h += '<div class="eqt-group' + (f.bad && sum(f.gs[k]) !== 15 ? ' eqt-on' : '') + '"><b>' + String.fromCharCode(65 + k) +
      '</b> ' + (f.gs[k].join(', ') || '—') + '<span>' + (f.gs[k].length ? sum(f.gs[k]) : '') + '</span></div>';
    stage.innerHTML = h + '</div>';
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
