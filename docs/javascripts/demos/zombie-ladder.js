/* デモ：2×4 のはしご形、ゾンビ1体の一つの進め方。
   確かめたこと（dist 関数で計算、solve.py の距離＝マンハッタン距離と一致）：
   Z(0,0)-S(1,3)=4、隣 (0,1),(1,0) はどちらも 3。Z(0,1)-S(1,3)=3。
   S が (0,3) へ動くと Z(0,1) からの距離 2、Z の隣 (0,0)=3,(1,1)=3,(0,2)=1 → 動けるのは (0,2) だけ。
   Z(0,2)-S(0,3)=1、S が (1,3) へ動くと距離 2。 */
(function () {
  var root = document.getElementById('zombie-ladder-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  function dist(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }
  var N = 4;
  function F(z, s, hl, no, ja, enT) {
    var d = z && s ? dist(z, s) : '–';
    return { z: z, s: s, hl: hl || [], no: no || [], caption: en ? enT : ja,
      stats: [[en ? 'Round' : 'ラウンド', null], [en ? 'Distance' : '距離', String(d)]] };
  }
  var frames = [
    F(null, null, [], [], 'はしご形 2×4（点8個）。ゾンビ Z と生存者 S が線をたどって動く。距離は通る線の最少本数。',
      'A 2×4 ladder (8 dots). Zombie Z and survivor S move along lines. Distance = fewest lines on a route.'),
    F([0, 0], null, [], [], 'まずゾンビ側が Z を置く。ここでは左上の角に置いた。',
      'First the zombie side places Z. Here it goes on the top-left corner.'),
    F([0, 0], [1, 3], [], [], 'それを見て生存者側が S を置く。ここでは右下の角。距離は4。',
      'Seeing that, the survivor side places S, here on the bottom-right corner. Distance 4.'),
    F([0, 0], [1, 3], [[0, 1], [1, 0]], [], 'ゾンビの手番。Z は必ず動き、距離がちょうど1減る点へ行く。候補は光った2点。',
      'Zombie turn. Z must move, to a dot that lowers the distance by exactly 1. The two lit dots qualify.'),
    F([0, 1], [1, 3], [], [], 'Z は右へ動いた（どちらを選ぶかはゾンビ側の自由）。距離は3。ラウンド1のゾンビの手番が終わる。',
      'Z moved right (the zombie side may pick either). Distance 3. Zombie half of round 1 is done.'),
    F([0, 1], [0, 3], [], [], '生存者の手番。S はとどまるか隣へ1つ動ける。ここでは上へ動いた。距離は2。',
      'Survivor turn. S may stay or move to a neighbour. Here it moves up. Distance 2.'),
    F([0, 1], [0, 3], [[0, 2]], [[0, 0], [1, 1]], 'ラウンド2。左や下へ動くと距離が3に増えるので許されない。Z が行けるのは右の1点だけ。',
      'Round 2. Moving left or down would raise the distance to 3, so it is not allowed. Z can only go right.'),
    F([0, 2], [0, 3], [], [], 'Z は右へ動き、距離は1。同じ点に並べばゾンビ側の勝ちだが、まだ捕まっていない。',
      'Z moves right; distance 1. Sharing a dot would win for the zombies, but not yet.'),
    F([0, 2], [1, 3], [], [], 'S は下へ動き、距離は2に戻った。これは一つの進め方にすぎず、どちらの最善でもない。',
      'S moves down; distance is back to 2. This is just one possible play, not best play for either side.'),
    F([0, 2], [1, 3], [], [], '問い：ゾンビの数と置き方を選ぶと、生存者がどう逃げても捕まえられるか。何ラウンドかかるか。',
      'Question: with how many zombies and which placement can S always be caught, and in how many rounds?')
  ];
  var rounds = ['0', '0', '0', '1', '1', '1', '2', '2', '2', '–'];
  frames.forEach(function (f, i) { f.stats[0][1] = rounds[i]; });
  var stage = document.createElement('div');
  stage.className = 'vw-stage dm-zl-viewer';
  stage.setAttribute('aria-hidden', 'true');
  function eq(a, b) { return a && b && a[0] === b[0] && a[1] === b[1]; }
  function has(L, p) { return L.some(function (q) { return eq(q, p); }); }
  function draw(f) {
    var W = stage.clientWidth || 400, gap = Math.min(80, (W - 60) / (N - 1)), H = 80 + gap;
    var ox = (W - gap * (N - 1)) / 2, oy = 40;
    function P(p) { return [ox + p[1] * gap, oy + p[0] * gap]; }
    var s = '<svg class="zl-svg" width="' + W + '" height="' + H + '">';
    for (var i = 0; i < 2; i++) for (var j = 0; j < N; j++) {
      var a = P([i, j]);
      if (j + 1 < N) { var b = P([i, j + 1]); s += '<line class="zl-edge" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; }
      if (i === 0) { var c = P([1, j]); s += '<line class="zl-edge" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + c[0] + '" y2="' + c[1] + '"/>'; }
    }
    for (i = 0; i < 2; i++) for (j = 0; j < N; j++) {
      var p = [i, j], q = P(p);
      s += '<g class="zl-node' + (has(f.hl, p) ? ' zl-hl' : '') + '"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="13"/></g>';
      if (has(f.no, p)) s += '<circle class="dm-zl-no" cx="' + q[0] + '" cy="' + q[1] + '" r="19"/>';
      if (eq(f.z, p)) s += '<text class="zl-z" x="' + q[0] + '" y="' + (q[1] + 5) + '">Z</text>';
      if (eq(f.s, p)) s += '<text class="zl-s" x="' + q[0] + '" y="' + (q[1] + 5) + '">S</text>';
    }
    stage.innerHTML = s + '</svg>';
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
