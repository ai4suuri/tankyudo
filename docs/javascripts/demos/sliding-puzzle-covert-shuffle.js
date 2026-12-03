/* Demo: one cyclic shuffle g=(1,2,3,4,5) on the 2x3 board, then a forbidden g=(1,2).
   Checked (verify.py, and arrangeAfter/isEven below via node):
   g^r for r=0..4 gives [1,2,3,4,5],[5,1,2,3,4],[4,5,1,2,3],[3,4,5,1,2],[2,3,4,5,1], all even (solvable);
   g=(1,2) with r=1 gives [2,1,3,4,5], odd (unsolvable). Solvable on 2x3 <=> even (BFS in verify.py, 60 states). */
(function () {
  var root = document.getElementById('sliding-puzzle-covert-shuffle-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  function apply(a, g) { var b = []; for (var i = 0; i < a.length; i++) b[g[i]] = a[i]; return b; }
  function arrangeAfter(g, r) { var a = [1, 2, 3, 4, 5]; for (var i = 0; i < r; i++) a = apply(a, g); return a; }
  function isEven(a) { var p = 0; for (var i = 0; i < a.length; i++) for (var j = 0; j < i; j++) if (a[j] > a[i]) p++; return p % 2 === 0; }
  var G5 = [1, 2, 3, 4, 0], G2 = [1, 0, 2, 3, 4];
  var L = ja ? { g: 'g', r: 'r', s: '解ける', y: 'はい', n: 'いいえ' } : { g: 'g', r: 'r', s: 'Solvable', y: 'yes', n: 'no' };
  function fr(cj, ce, gname, g, r, faceUp) {
    var a = arrangeAfter(g, r);
    return { caption: ja ? cj : ce, a: a, faceUp: faceUp, bad: !isEven(a),
      stats: [[L.g, gname], [L.r, r === null ? '—' : String(r)], [L.s, isEven(a) ? L.y : L.n]] };
  }
  var frames = [
    fr('札1〜5を番号順に一列に並べ、裏返します。この列にシャッフルを施し、最後に盤の1〜5番目のマスへ置きます。',
       'Line up tiles 1–5 in order and turn them face down. We shuffle this row, then place it on cells 1–5 of the board.', '—', G5, 0, true),
    fr('例として g＝(1,2,3,4,5) を選びます。各札を1つ先へ動かし、5番目は1番目へ。5回で元に戻るので k＝5 です。',
       'As an example take g=(1,2,3,4,5): each tile moves one place on, and the 5th goes to the 1st. Five repeats restore the row, so k=5.', '(1,2,3,4,5)', G5, 0, true),
    fr('r は0〜4から誰にも分からないように等確率で選びます。r＝0 なら列はそのままです。',
       'r is chosen uniformly from 0–4 so nobody knows it. With r=0 the row stays as it is.', '(1,2,3,4,5)', G5, 0, true),
    fr('r＝1 なら g を1回施します。札は1つずつずれ、5が先頭に来ます。この並べ方は解けます。',
       'With r=1, g is applied once. Every tile shifts one place and 5 comes to the front. This arrangement is solvable.', '(1,2,3,4,5)', G5, 1, true),
    fr('r＝2 の場合です。これも解ける並べ方です。', 'The case r=2. This is also solvable.', '(1,2,3,4,5)', G5, 2, true),
    fr('r＝3 の場合です。', 'The case r=3.', '(1,2,3,4,5)', G5, 3, true),
    fr('r＝4 の場合です。このシャッフル1回では、5通りの並べ方がそれぞれ1/5で出ます。解ける並べ方の一部にすぎません。',
       'The case r=4. This single shuffle gives 5 arrangements, each with probability 1/5 — only some of the solvable ones.', '(1,2,3,4,5)', G5, 4, true),
    fr('では g＝(1,2)（1番目と2番目を入れ替える）はどうでしょう。k＝2 なので r は0か1です。r＝0 なら列はそのままです。',
       'What about g=(1,2), swapping the 1st and 2nd? Here k=2, so r is 0 or 1. With r=0 the row is unchanged.', '(1,2)', G2, 0, true),
    fr('r＝1 だと1と2が入れ替わり、この並べ方は解けません。解けない並べ方が出る可能性があるので、この g は使えません。',
       'With r=1, tiles 1 and 2 swap and this arrangement cannot be solved. Since an unsolvable arrangement could appear, this g is not allowed.', '(1,2)', G2, 1, true),
    fr('使える巡回シャッフルを何回か続けて、解ける並べ方がどれも等確率で出るようにするには、最少で何回必要でしょうか。',
       'Chaining allowed cyclic shuffles, how few are needed so that every solvable arrangement appears with equal probability?', '?', G5, 0, false)
  ];
  frames[9].stats = [[L.g, '?'], [L.r, '?'], [L.s, '—']];
  var stage = document.createElement('div');
  stage.className = 'vw-stage scs-stage dm-scs-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'dm-scs-row';
    f.a.forEach(function (v) { var t = document.createElement('div'); t.className = 'scs-cell dm-scs-tile'; t.textContent = f.faceUp ? v : '?'; row.appendChild(t); });
    var board = document.createElement('div'); board.className = 'scs-board' + (f.bad ? ' scs-odd' : '');
    var s = Math.max(30, Math.min(64, Math.floor(Math.min((stage.clientWidth - 20) / 3, (stage.clientHeight - 90) / 2) - 6)));
    board.style.setProperty('--scs-cell', s + 'px');
    for (var i = 0; i < 6; i++) {
      var c = document.createElement('div'); c.className = 'scs-cell' + (i === 5 ? ' scs-empty' : '');
      c.textContent = i < 5 ? (f.faceUp ? f.a[i] : '?') : ''; board.appendChild(c);
    }
    stage.appendChild(row); stage.appendChild(board);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
