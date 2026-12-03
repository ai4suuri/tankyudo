/* Demo for n=3. Checked with check.py-independent logic (judge below):
   eat (0,0,1)->left (1,2,2): not a pyramid (two rows of 2)
   eat (1,0,0)->left (0,2,3): not a pyramid (no row of 1)
   eat (0,0,3)->left (1,2,0): height 2
   eat (0,1,2)->left (1,1,1): not a pyramid
   eat (1,1,1)->left (0,1,2): height 2
   eat (1,2,3)->left (0,0,0): height 0 */
(function () {
  var root = document.getElementById('mm-pyramid-any-height-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var COLORS = ['#e53935', '#fb8c00', '#fdd835'];
  function judge(rem) {
    var nz = rem.filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
    for (var i = 0; i < nz.length; i++) if (nz[i] !== i + 1) return -1;
    return nz.length;
  }
  var F = [
    [[0,0,0], '高さ3のピラミッド：赤1個・橙2個・黄3個。好きな個数を食べ、残りを高さhのピラミッドに並べ替えます。', 'A height-3 pyramid: 1 red, 2 orange, 3 yellow. Eat any number, then rearrange the rest into a pyramid of some height h.'],
    [[0,0,1], '黄を1個食べると残りは1,2,2個。同じ個数の列が2つあり、ピラミッドになりません。', 'Eat 1 yellow: 1, 2, 2 remain. Two rows of the same size, so it is not a pyramid.'],
    [[1,0,0], '赤を1個食べると残りは橙2・黄3。1個の列がなく、ピラミッドになりません。', 'Eat the red: orange 2 and yellow 3 remain. There is no row of 1, so it is not a pyramid.'],
    [[0,0,3], '黄を3個全部食べると残りは赤1・橙2。高さ2のピラミッドになります。', 'Eat all 3 yellow: red 1 and orange 2 remain. This is a pyramid of height 2.'],
    [[0,1,2], '橙1・黄2を食べると残りは各色1個ずつ。色を混ぜられないので、ピラミッドになりません。', 'Eat 1 orange and 2 yellow: one of each colour remains. Colours may not be mixed, so it is not a pyramid.'],
    [[1,1,1], '各色1個ずつ食べると残りは橙1・黄2。並べ替えて高さ2のピラミッドになります。', 'Eat one of each colour: orange 1 and yellow 2 remain. Rearranged, this is a pyramid of height 2.'],
    [[1,1,1], 'どの黄を食べたかは区別しません。区別するのは各色の個数の組(1,1,1)だけです。', 'Which yellow you eat does not matter. Only the counts per colour, here (1,1,1), are distinguished.'],
    [[1,2,3], '全部食べるのも1つの食べ方で、高さ0とみなします。', 'Eating everything is also a way; it counts as height 0.'],
    [[0,0,0], 'n=3で、h=0,1,2,3のそれぞれについて食べ方は何通りあるでしょうか。', 'For n = 3, how many ways are there for each of h = 0, 1, 2, 3?']
  ];
  var L = en ? ['Eaten', 'Left', 'Result'] : ['食べた数', '残り', '判定'];
  var frames = F.map(function (f) {
    var e = f[0], rem = e.map(function (x, i) { return i + 1 - x; }), h = judge(rem);
    var res = h < 0 ? (en ? 'no' : '×') : 'h=' + h;
    return { eat: e, caption: en ? f[2] : f[1], stats: [[L[0], e.join(',')], [L[1], rem.join(',')], [L[2], res]] };
  });
  var stage = document.createElement('div');
  stage.className = 'mmv-stage dm-mmv-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    stage.innerHTML = '';
    var sz = Math.max(18, Math.min(40, Math.floor((stage.clientWidth || 300) / 5)));
    for (var i = 0; i < 3; i++) {
      var r = document.createElement('div'); r.className = 'mmv-line';
      for (var k = 0; k <= i; k++) {
        var c = document.createElement('span');
        var ea = k > i - fr.eat[i];
        c.className = 'mmv-c' + (ea ? ' mmv-eaten' : '');
        c.style.width = c.style.height = sz + 'px'; c.style.display = 'inline-block';
        if (!ea) c.style.background = COLORS[i];
        r.appendChild(c);
      }
      stage.appendChild(r);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
