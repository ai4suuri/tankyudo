/* Demo: staircase board n=3, rows (A,D,A), columns (A,A,A).
 * One filling shown: row1 = 1 2 3, row2 = 5 4, row3 = 6. Checked by violations() below
 * (0 broken pairs) and independently by hand: row1 1<2<3, row2 5>4, col1 1<5<6, col2 2<4.
 * The wrong try row2 = 4 5 gives exactly 1 broken pair (row 2, D). 2^(2*3)=64 labelings.
 * Total cells n(n+1)/2 = 6. */
(function () {
  var root = document.getElementById('staircase-sort-labels-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var n = 3, R = ['A', 'D', 'A'], C = ['A', 'A', 'A'];
  function violations(v) {
    var bad = [];
    for (var i = 0; i < n; i++) for (var j = 0; j + 1 < n - i; j++) { var a = v[i][j], b = v[i][j + 1]; if (a && b && ((R[i] === 'A') !== (a < b))) bad.push([i, j], [i, j + 1]); }
    for (var j2 = 0; j2 < n; j2++) for (var i2 = 0; i2 + 1 < n - j2; i2++) { var p = v[i2][j2], q = v[i2 + 1][j2]; if (p && q && ((C[j2] === 'A') !== (p < q))) bad.push([i2, j2], [i2 + 1, j2]); }
    return bad;
  }
  function g(a) { return a.map(function (x) { return x.slice(); }); }
  var E = [[0, 0, 0], [0, 0], [0]];
  var F = [
    { v: E, hl: [], ja: '大きさ3の階段盤（6マス）です。段にも列にも A か D の札が付いています。1〜6を1個ずつ書き込みます。', en: 'A staircase board of size 3 (6 cells). Each row and column has an A or D label. We write 1 to 6, once each.' },
    { v: E, hl: ['r1'], ja: 'A の段は左から右へ大きくなり、D の段は小さくなります。A の列は上から下へ大きくなります。', en: 'An A row increases left to right, a D row decreases. An A column increases top to bottom.' },
    { v: [[1, 0, 0], [0, 0], [0]], hl: [], ja: '左上のマスに1を書きます。', en: 'Write 1 in the top-left cell.' },
    { v: [[1, 2, 3], [0, 0], [0]], hl: [], ja: '1段目は A なので、2と3を左から順に書きます。', en: 'Row 1 is A, so write 2 and 3 to the right in order.' },
    { v: [[1, 2, 3], [4, 5], [0]], hl: [], ja: '2段目に4、5と書くと、D の段なのに左から大きくなってしまい、札の条件が破れます（赤）。', en: 'Writing 4, 5 in row 2 breaks its D label: it increases left to right (red).' },
    { v: [[1, 2, 3], [5, 4], [0]], hl: [], ja: '入れ替えて5、4にすると、2段目も1列目・2列目も条件を満たします。', en: 'Swap to 5, 4: row 2 and columns 1 and 2 are now satisfied.' },
    { v: [[1, 2, 3], [5, 4], [6]], hl: [], ja: '最後のマスに6を書くと、すべての札の条件を満たします。これは書き方の一つにすぎません。', en: 'Write 6 in the last cell: every label is satisfied. This is just one possible filling.' },
    { v: [[1, 2, 3], [5, 4], [6]], hl: ['r2', 'c2'], ja: '3段目と3列目は1マスだけなので札は何も縛りません。それでも札の付け方は A と D を別に数えます。', en: 'Row 3 and column 3 have one cell, so their labels restrict nothing; still, A and D count as different labelings.' },
    { v: E, hl: [], ja: '大きさ3の札の付け方は64通りあります。そのうちいくつが、このように書き込めるでしょうか。', en: 'There are 64 labelings of size 3. How many of them can be filled like this?' }
  ];
  var frames = F.map(function (f) {
    var v = g(f.v), k = 0; v.forEach(function (row) { row.forEach(function (x) { if (x) k++; }); });
    var bad = violations(v);
    return { v: v, hl: f.hl, bad: bad, caption: en ? f.en : f.ja,
      stats: [[en ? 'Placed' : '書いた数', k + '/6'], [en ? 'Broken' : '破れている所', String(bad.length / 2)]] };
  });
  var stage = document.createElement('div');
  stage.className = 'sl-stage dm-sl-root'; stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    var W = stage.clientWidth || 400, H = stage.clientHeight || 300;
    var sz = Math.floor(Math.min((W - 8) / 4, (H - 8) / 4));
    stage.innerHTML = '';
    var box = document.createElement('div'); box.className = 'sl-box';
    box.style.width = sz * 4 + 'px'; box.style.height = sz * 4 + 'px'; box.style.fontSize = Math.max(12, Math.floor(sz * 0.38)) + 'px';
    stage.appendChild(box);
    var bs = {}; fr.bad.forEach(function (p) { bs[p[0] + ',' + p[1]] = 1; });
    function put(cls, txt, x, y) { var d = document.createElement('div'); d.className = cls; d.textContent = txt; d.style.left = x * sz + 'px'; d.style.top = y * sz + 'px'; d.style.width = d.style.height = (sz - 4) + 'px'; d.style.display = 'flex'; d.style.alignItems = 'center'; d.style.justifyContent = 'center'; box.appendChild(d); }
    for (var i = 0; i < n; i++) put('sl-lab ' + (R[i] === 'A' ? 'sl-a' : 'sl-d') + (fr.hl.indexOf('r' + i) >= 0 ? ' dm-sl-hl' : ''), R[i], 0, i + 1);
    for (var j = 0; j < n; j++) put('sl-lab ' + (C[j] === 'A' ? 'sl-a' : 'sl-d') + (fr.hl.indexOf('c' + j) >= 0 ? ' dm-sl-hl' : ''), C[j], j + 1, 0);
    for (var a = 0; a < n; a++) for (var b = 0; b < n - a; b++) put('sl-cell' + (bs[a + ',' + b] ? ' sl-bad' : ''), fr.v[a][b] || '', b + 1, a + 1);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
