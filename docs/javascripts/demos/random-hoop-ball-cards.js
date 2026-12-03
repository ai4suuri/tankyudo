// Demo for "random-hoop-ball-cards" (n=3).
// Checked: 6 cards for n=3 (3·2); per-position hoop/ball counts in each frame are computed by judge() below
// and match the rule used in verify.py. Frames show single subsets only; no probability value is shown.
(function () {
  var root = document.getElementById('random-hoop-ball-cards-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var n = 3, ALL = [[1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2]];
  function judge(st) {
    var h = [0, 0, 0, 0], b = [0, 0, 0, 0];
    st.forEach(function (c) { h[c[0]]++; b[c[1]]++; });
    var bad = [];
    for (var p = 1; p <= n; p++) if (!(h[p] === b[p] && h[p] <= 1)) bad.push(p);
    return { h: h, b: b, bad: bad, ok: st.length > 0 && bad.length === 0 };
  }
  function F(hand, stack, ja, enT) {
    var j = judge(stack.map(function (i) { return ALL[i]; }));
    var L = en ? ['hand', 'stacked', 'match'] : ['手元', '重ねた', 'そろい'];
    return { hand: hand, stack: stack, j: j, caption: en ? enT : ja,
      stats: [[L[0], hand.length], [L[1], stack.length], [L[2], stack.length ? (j.ok ? (en ? 'yes' : 'はい') : (en ? 'no' : 'いいえ')) : '—']] };
  }
  var frames = [
    F([], [], 'n=3 の位置に輪○と玉●を1つずつ描いたカードは、全部で6種類あります。', 'With n=3 there are 6 kinds of cards, each with one hoop ○ and one ball ● at different positions.'),
    F([0, 2, 1], [], '6種類から無作為に m=3 枚を引いた一例です。この3枚の一部を重ねてみます。', 'One random draw of m=3 cards out of the 6. We try stacking some of them.'),
    F([0, 2, 1], [0], '1枚だけ重ねると、位置1は輪だけ、位置2は玉だけになり、そろいではありません。', 'One card alone: position 1 has only a hoop, position 2 only a ball. Not a match.'),
    F([0, 2, 1], [0, 2], '輪1玉2 と 輪2玉1 を重ねると、位置1・2とも輪1つ玉1つ、位置3は空。そろいです。', 'Hoop1-ball2 with hoop2-ball1: positions 1 and 2 each get one hoop and one ball, 3 is empty. A match.'),
    F([0, 2, 1], [0, 1], '輪1玉2 と 輪1玉3 では位置1に輪が2つ重なり、規則に反します。', 'Hoop1-ball2 with hoop1-ball3: two hoops overlap at position 1, which breaks the rule.'),
    F([0, 3, 4], [], '別の引き方の一例です。手元は 輪1玉2・輪2玉3・輪3玉1 の3枚です。', 'Another draw: hoop1-ball2, hoop2-ball3, hoop3-ball1.'),
    F([0, 3, 4], [0, 3], '2枚を重ねると、位置1は輪だけ、位置3は玉だけ。この組はそろいではありません。', 'Stacking two of them: position 1 has only a hoop, position 3 only a ball. Not a match.'),
    F([0, 3, 4], [], '引いた m 枚のどこかの一部でそろいが作れる確率が p(n,m) です。n と m でどう変わるでしょう。', 'p(n,m) is the chance that some part of the m drawn cards forms a match. How does it change with n and m?')
  ];
  var stage = document.createElement('div');
  stage.className = 'rhb dm-rhb';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'dm-rhb-row';
    ALL.forEach(function (c, i) {
      var s = fr.stack.indexOf(i) >= 0 ? 2 : fr.hand.indexOf(i) >= 0 ? 1 : (fr.hand.length ? 0 : 1);
      var e = document.createElement('div'); e.className = 'rhb-card rhb-s' + s;
      for (var p = 1; p <= n; p++) { var d = document.createElement('span'); d.className = 'rhb-cell'; d.textContent = p === c[0] ? '○' : p === c[1] ? '●' : ''; e.appendChild(d); }
      row.appendChild(e);
    });
    stage.appendChild(row);
    var sum = document.createElement('div'); sum.className = 'rhb-sum';
    for (var p = 1; p <= n; p++) {
      var d = document.createElement('span');
      d.className = 'rhb-pos' + (fr.stack.length && fr.j.bad.indexOf(p) >= 0 ? ' rhb-bad' : '');
      d.textContent = p + ': ' + '○'.repeat(fr.j.h[p]) + '●'.repeat(fr.j.b[p]);
      sum.appendChild(d);
    }
    stage.appendChild(sum);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
