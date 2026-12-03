/* デモ：手順 RRU を3回まで繰り返して見せる（そろうまでは見せない）。
   確かめたこと（node で frames の状態を計算、verify.py と照合）：
   RRU の1・2・3回目の後はいずれもそろっていない（RRU の周期は6で、3回では戻らない）。
   1回分の途中（R, RR の後）もそろっていない。 */
(function () {
  var root = document.getElementById('rubik-repeat-period-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  function cyc(cs) { var p = []; for (var i = 0; i < 25; i++) p[i] = i;
    cs.forEach(function (c) { for (var j = 0; j < c.length; j++) p[c[j]] = c[(j + 1) % c.length]; }); return p; }
  var M = { R: cyc([[2, 19, 22, 10], [4, 17, 24, 12], [13, 14, 16, 15]]), U: cyc([[1, 2, 4, 3], [5, 17, 13, 9], [6, 18, 14, 10]]) };
  function solved() { var s = []; for (var i = 1; i <= 24; i++) s[i] = Math.floor((i - 1) / 4); return s; }
  function apply(s, m) { var n = s.slice(); for (var i = 1; i <= 24; i++) n[M[m][i]] = s[i]; return n; }
  function isSolved(s) { for (var i = 1; i <= 24; i++) if (s[i] !== Math.floor((i - 1) / 4)) return false; return true; }
  var S0 = solved(), S1 = apply(S0, 'R'), S2 = apply(S1, 'R'), S3 = apply(S2, 'U');
  function rep(s) { return apply(apply(apply(s, 'R'), 'R'), 'U'); }
  var S6 = rep(S3), S9 = rep(S6);
  var L = en ? ['Sequence', 'Repetitions', 'Solved?', 'yes', 'no'] : ['手順', '繰り返した回数', 'そろっている', 'はい', 'いいえ'];
  function f(s, r, c, ms) { return { st: s, caption: c, ms: ms, stats: [[L[0], 'RRU'], [L[1], String(r)], [L[2], isSolved(s) ? L[3] : L[4]]] }; }
  var C = en ? [
    'The cube unfolded. We fix one sequence, here RRU, and repeat it from the solved state.',
    'First move: R turns the right face 90° clockwise. The left, bottom and back parts stay fixed.',
    'Second move: R again.',
    'Third move: U turns the top face. One full run of RRU is done, so the count becomes 1.',
    'Stops in the middle of a run are not counted; we only check the cube after the last move of each run.',
    'Second run of RRU. Still not solved.',
    'Third run of RRU. Still not solved.',
    'Keep repeating RRU: after how many runs does the cube return to solved for the first time?'
  ] : [
    'キューブを展開図で表します。手順を一つ決め（ここでは RRU）、そろった状態から繰り返します。',
    '1手目：R で右の面を時計回りに90°回します。左・下・奥の部分は動きません。',
    '2手目：もう一度 R を回します。',
    '3手目：U で上の面を回します。RRU を1回行い終えたので、回数は1になります。',
    '手順の途中の状態は数えません。そろったかどうかは、1回分を行い終えたところでだけ見ます。',
    'RRU の2回目を行いました。まだそろっていません。',
    'RRU の3回目を行いました。まだそろっていません。',
    'RRU を繰り返し続けると、何回目で初めてそろった状態に戻るでしょうか。'
  ];
  var frames = [f(S0, 0, C[0]), f(S1, 0, C[1]), f(S2, 0, C[2]), f(S3, 1, C[3]), f(S3, 1, C[4], 4500), f(S6, 2, C[5]), f(S9, 3, C[6]), f(S9, 3, C[7], 4500)];
  var pos = {};
  [[1, 2, 0], [2, 3, 0], [3, 2, 1], [4, 3, 1], [21, 2, 4], [22, 3, 4], [23, 2, 5], [24, 3, 5]].forEach(function (a) { pos[a[0]] = [a[1], a[2]]; });
  [5, 6, 9, 10, 13, 14, 17, 18].forEach(function (k, i) { pos[k] = [i, 2]; });
  [7, 8, 11, 12, 15, 16, 19, 20].forEach(function (k, i) { pos[k] = [i, 3]; });
  var stage = document.createElement('div');
  stage.className = 'rkv-stage dm-rkv-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    var w = stage.clientWidth || 300, cell = Math.max(12, Math.min(34, Math.floor((w - 20) / 8)));
    var h = '<div class="rkv-net" style="width:' + cell * 8 + 'px;height:' + cell * 6 + 'px">';
    for (var i = 1; i <= 24; i++) h += '<div class="rkv-c rkv-f' + fr.st[i] + '" style="left:' + pos[i][0] * cell + 'px;top:' + pos[i][1] * cell + 'px;width:' + (cell - 2) + 'px;height:' + (cell - 2) + 'px"></div>';
    stage.innerHTML = h + '</div>';
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
