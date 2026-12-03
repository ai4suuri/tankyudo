// 2 の累乗の余りを数えるビューワー。中核の計算 counts(p, n) は check.py（python の pow）と照らし、
// p=3,5,7,11,13,17 で一致を確かめた。
(function () {
  var root = document.getElementById('powers-of-two-remainders-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    p: 'p', x: 'x done', hit: 'y reached',
    hint: 'Each cell is a y from 1 to p−1. "Next x" computes 2^x mod p and adds 1 to c(y).',
    next: 'Next x', all: 'All x', reset: 'Reset', dec: 'Smaller p', inc: 'Larger p',
    cell: function (y, c) { return 'y=' + y + ', c(y)=' + c; }
  } : {
    p: 'p', x: '計算した x', hit: '現れた y',
    hint: '各マスは 1〜p−1 の y。「次の x」で 2^x を p で割った余りを求め、その y の c(y) に 1 を足します。',
    next: '次の x', all: 'すべての x', reset: '最初から', dec: 'p を小さく', inc: 'p を大きく',
    cell: function (y, c) { return 'y=' + y + '、c(y)=' + c; }
  };
  var PR = [];
  for (var n = 3; n <= 61; n++) { var ok = true; for (var d = 2; d * d <= n; d++) if (n % d === 0) ok = false; if (ok) PR.push(n); }

  function counts(p, k) { // x = 0..k-1 について c(y)
    var c = new Array(p).fill(0), v = 1;
    for (var x = 0; x < k; x++) { c[v]++; v = (v * 2) % p; }
    return c;
  }
  function powmod(x, p) { var v = 1; for (var i = 0; i < x; i++) v = v * 2 % p; return v; }

  var pi = 2, k = 0;
  root.classList.add('p2v');
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage"></div>' +
    '<div class="vw-hint"></div><div class="vw-controls">' +
    '<div class="vw-row"><button class="vw-btn" data-a="dec"></button><button class="vw-btn" data-a="inc"></button></div>' +
    '<div class="vw-row"><button class="vw-btn" data-a="next"></button><button class="vw-btn" data-a="all"></button><button class="vw-btn" data-a="reset"></button></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage');
  root.querySelector('.vw-hint').textContent = T.hint;
  root.querySelectorAll('.vw-btn').forEach(function (b) {
    var a = b.getAttribute('data-a'); b.textContent = T[a]; b.setAttribute('aria-label', T[a]);
    b.addEventListener('click', function () {
      var p = PR[pi];
      if (a === 'dec' && pi > 0) { pi--; k = 0; }
      if (a === 'inc' && pi < PR.length - 1) { pi++; k = 0; }
      if (a === 'next' && k < p - 1) k++;
      if (a === 'all') k = p - 1;
      if (a === 'reset') k = 0;
      render();
    });
  });
  function render() {
    var p = PR[pi], c = counts(p, k), hit = 0, last = k > 0 ? powmod(k - 1, p) : -1;
    for (var y = 1; y < p; y++) if (c[y] > 0) hit++;
    stats.textContent = T.p + ' = ' + p + '　' + T.x + ': ' + k + ' / ' + (p - 1) + '　' + T.hit + ': ' + hit;
    var w = stage.clientWidth || 400, h = stage.clientHeight || 300;
    var cols = Math.ceil(Math.sqrt((p - 1) * w / h)), rows = Math.ceil((p - 1) / cols);
    var s = Math.max(16, Math.floor(Math.min(w / cols, h / rows)) - 4);
    var html = '<div class="p2v-grid" style="grid-template-columns:repeat(' + cols + ',' + s + 'px)">';
    for (y = 1; y < p; y++) {
      html += '<div class="p2v-cell' + (y === last ? ' p2v-last' : '') + (c[y] > 1 ? ' p2v-multi' : '') +
        '" tabindex="0" role="img" aria-label="' + T.cell(y, c[y]) + '" style="width:' + s + 'px;height:' + s + 'px;font-size:' + Math.max(9, s / 3.2) + 'px">' +
        '<span class="p2v-y">' + y + '</span><b>' + c[y] + '</b></div>';
    }
    stage.innerHTML = html + '</div>';
  }
  new ResizeObserver(render).observe(stage);
  render();
})();
