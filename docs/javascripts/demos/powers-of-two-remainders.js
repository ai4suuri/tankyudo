// デモ：p=7 で x=0..5 を一つずつ計算する。余りの列 1,2,4,1,2,4 と、
// 最後の c(1)=c(2)=c(4)=2、c(3)=c(5)=c(6)=0 は check.py（python の pow）で確かめた。
// ここの計算は下の rem() による逐次の掛け算で、python とは別の方法。問いの答え（p ごとの型）は示さない。
(function () {
  var root = document.getElementById('powers-of-two-remainders-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var P = 7;
  function rem(x) { var v = 1; for (var i = 0; i < x; i++) v = v * 2 % P; return v; }
  function cnt(k) { var c = [0, 0, 0, 0, 0, 0, 0]; for (var x = 0; x < k; x++) c[rem(x)]++; return c; }
  var frames = [];
  frames.push({ k: 0, caption: en ? 'Take p = 7. For x = 0 to 5 we divide 2^x by 7, and c(y) counts how many x give remainder y (y = 1 to 6).'
    : 'p = 7 とします。x = 0〜5 について 2^x を 7 で割り、余りが y（1〜6）になる x の個数を c(y) とします。' });
  for (var x = 0; x < 6; x++) {
    var r = rem(x), p2 = Math.pow(2, x);
    var again = cnt(x)[r] > 0;
    frames.push({ k: x + 1, caption: en
      ? 'x = ' + x + ': 2^' + x + ' = ' + p2 + ', remainder ' + r + ' when divided by 7. Add 1 to c(' + r + ').' + (again ? ' This y was already reached once.' : '')
      : 'x = ' + x + '：2^' + x + ' = ' + p2 + ' を 7 で割った余りは ' + r + '。c(' + r + ') に 1 を足します。' + (again ? 'この y は2度目です。' : '') });
  }
  frames.push({ k: 6, caption: en ? 'x stops at p − 2 = 5. Some y were never reached, so their c(y) stays 0.'
    : 'x は p − 2 = 5 までです。一度も現れなかった y は c(y) = 0 のままです。' });
  frames.push({ k: 6, ms: 4000, caption: en ? 'Other primes p give other patterns of c. Which patterns occur, and for which p is every c(y) equal to 1?'
    : 'p を変えると c の様子も変わります。どんな型があり、すべて c(y)=1 になるのはどんな p でしょうか。' });
  frames.forEach(function (f) {
    var c = cnt(f.k), hit = 0; for (var y = 1; y < 7; y++) if (c[y]) hit++;
    f.stats = en ? [['p', '7'], ['x done', f.k + ' / 6'], ['y reached', hit]] : [['p', '7'], ['計算した x', f.k + ' / 6'], ['現れた y', hit]];
  });
  var stage = document.createElement('div');
  stage.className = 'dm-p2v-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    var c = cnt(f.k), last = f.k > 0 ? rem(f.k - 1) : -1;
    var s = Math.max(28, Math.min(64, Math.floor((stage.clientWidth || 360) / 7) - 6));
    var h = '<div class="p2v-grid" style="grid-template-columns:repeat(6,' + s + 'px)">';
    for (var y = 1; y < 7; y++) h += '<div class="p2v-cell' + (y === last ? ' p2v-last' : '') + (c[y] > 1 ? ' p2v-multi' : '') +
      '" style="width:' + s + 'px;height:' + s + 'px;font-size:' + (s / 3.2) + 'px"><span class="p2v-y">y=' + y + '</span><b>' + c[y] + '</b></div>';
    h += '</div><div class="dm-p2v-seq">';
    for (var x = 0; x < 6; x++) h += '<span class="' + (x < f.k ? 'dm-p2v-on' : '') + '">x=' + x + ': ' + (x < f.k ? rem(x) : '?') + '</span>';
    stage.innerHTML = h + '</div>';
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
