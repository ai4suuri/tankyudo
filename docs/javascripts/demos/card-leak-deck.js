// Demo: N=8, h=2, k=3. Verified (check.py, separate from counts() below):
// ways of Z=0..3 out of C(8,3)=56 are 20,30,6,0. e*20≈54.4 > 30, so y=1 gives no excess.
// d itself is never shown.
(function () {
  var root = document.getElementById('card-leak-deck-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  function C(n, r) { if (r < 0 || r > n) return 0; var v = 1; for (var i = 0; i < r; i++) v = v * (n - i) / (i + 1); return Math.round(v); }
  function counts(N, h, k) { var a = []; for (var z = 0; z <= k; z++) a.push(C(h, z) * C(N - h, k - z)); return a; }
  var N = 8, H = 2, K = 3, Z = counts(N, H, K);          // [20,30,6,0]
  var P = Z.concat([0]), Q = [0].concat(Z);
  function L(j, e) { return en ? e : j; }
  var frames = [
    { c: L('山は8枚でハート2枚・クラブ6枚（h=2）。混ぜて3枚取り、ハートの数 Z を秘密 x に足した Y を公表します。', 'Deck of 8: 2 hearts, 6 clubs (h=2). Draw 3; Z hearts are added to secret x and Y = x + Z is published.'), drawn: [], show: 0 },
    { c: L('一つの引き方の例：取った3枚にハートが1枚なので Z=1。x=0 なら Y=1 を公表します。', 'One possible draw: 1 heart among the 3, so Z=1. With x=0, Y=1 is published.'), drawn: [1, 4, 6], show: 0, z: 1, x: 0 },
    { c: L('同じ引き方でも x=1 なら Y=2。Y を見ただけでは、x と Z のどちらが効いたか分かりません。', 'Same draw with x=1 gives Y=2. From Y alone, one cannot tell whether x or Z contributed.'), drawn: [1, 4, 6], show: 0, z: 1, x: 1 },
    { c: L('3枚の取り方は全部で56通り。Z=0,1,2,3 になるのはそれぞれ20,30,6,0通り。ハート2枚では Z=3 は起きません。', 'There are 56 ways to take 3 cards. Z=0,1,2,3 occurs in 20,30,6,0 ways; Z=3 is impossible with 2 hearts.'), drawn: [], show: 0 },
    { c: L('x=0 のとき Y=Z。P(y) は 56通りのうち y になる割合です（左の棒）。', 'For x=0, Y=Z. P(y) is the share of the 56 ways giving y (left bars).'), drawn: [], show: 1 },
    { c: L('x=1 のとき Y=Z+1。Q は P を1つ右にずらした形です（右の棒）。', 'For x=1, Y=Z+1. Q is P shifted one step right (right bars).'), drawn: [], show: 2 },
    { c: L('y=0 では Q(0)=0。e·Q(0)=0 なので P(0)=20/56 はまるごと「はみ出し」として和に入ります。', 'At y=0, Q(0)=0, so e·Q(0)=0 and all of P(0)=20/56 counts as excess in the sum.'), drawn: [], show: 2, mark: 0 },
    { c: L('y=1 では P(1)=30/56、e·Q(1)=e·20/56≈54.4/56。P が下回るので、この y のはみ出しは 0 です。', 'At y=1, P(1)=30/56 and e·Q(1)=e·20/56≈54.4/56. P stays below, so this y adds 0.'), drawn: [], show: 2, mark: 1 },
    { c: L('すべての y で両向きのはみ出しを足し、大きい方が d。h を変えると d はどう動くでしょうか。', 'Sum the excess over all y in both directions; the larger is d. How does d move as h changes?'), drawn: [], show: 2, ms: 5000 }
  ].map(function (f) {
    return { caption: f.c, ms: f.ms, drawn: f.drawn, show: f.show, mark: f.mark,
      stats: [['h', String(H)], ['Z', f.z == null ? '–' : String(f.z)], ['Y', f.z == null ? '–' : String(f.x + f.z)]] };
  });
  var stage = document.createElement('div'); stage.className = 'dm-cld-stage'; stage.setAttribute('aria-hidden', 'true');
  var cv = document.createElement('canvas'); stage.appendChild(cv);
  function css(v) { return getComputedStyle(stage).getPropertyValue(v).trim() || '#888'; }
  function draw(f) {
    var W = stage.clientWidth || 400, Ht = stage.clientHeight || 300, dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = Ht * dpr; cv.style.width = W + 'px'; cv.style.height = Ht + 'px';
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Ht);
    var fg = css('--md-default-fg-color'), ac = css('--md-accent-fg-color');
    var cw = Math.min(44, (W - 20) / N - 6), ch = cw * 1.4, x0 = (W - N * (cw + 6)) / 2;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (var i = 0; i < N; i++) {
      var on = f.drawn.indexOf(i) >= 0, X = x0 + i * (cw + 6), Y = 10 + (on ? 0 : 8);
      g.fillStyle = '#fff'; g.fillRect(X, Y, cw, ch);
      g.strokeStyle = on ? ac : fg; g.lineWidth = on ? 3 : 1; g.strokeRect(X, Y, cw, ch);
      g.font = Math.round(cw * 0.6) + 'px sans-serif';
      g.fillStyle = i < H ? '#c62828' : '#222'; g.fillText(i < H ? '♥' : '♣', X + cw / 2, Y + ch / 2);
    }
    var top = 30 + ch, bh = Ht - top - 24, half = W / 2, bw = (half - 40) / 5;
    for (var s = 0; s < 2; s++) {
      var arr = s ? Q : P;
      for (var y = 0; y < 5; y++) {
        var bx = s * half + 20 + y * bw, hh = bh * arr[y] / 30;
        if (f.show > s) { g.fillStyle = s ? ac : fg; g.globalAlpha = f.mark == null || f.mark === y ? 0.75 : 0.3;
          g.fillRect(bx + 3, top + bh - hh, bw - 6, hh); g.globalAlpha = 1;
          g.fillStyle = fg; g.font = '11px sans-serif'; g.fillText(arr[y] + '/56', bx + bw / 2, top + bh - hh - 8); }
        g.fillStyle = fg; g.font = '12px sans-serif'; g.fillText(String(y), bx + bw / 2, top + bh + 10);
      }
      g.fillText(s ? 'Q (x=1)' : 'P (x=0)', s * half + half / 2, Ht - 4);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
