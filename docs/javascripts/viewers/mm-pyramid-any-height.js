(function () {
  var root = document.getElementById('mm-pyramid-any-height-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    n: 'Height n', left: 'Left', eaten: 'Eaten', res: 'Result',
    ok: function (h) { return 'pyramid of height ' + h; }, ng: 'not a pyramid',
    hint: 'Click a candy to eat it (click again to put it back). Only how many of each colour you eat matters.',
    reset: 'Reset', cand: 'candy', row: 'row', eatenL: 'eaten', minus: 'Smaller', plus: 'Larger'
  } : {
    n: '高さ n', left: '残り', eaten: '食べた数', res: '判定',
    ok: function (h) { return '高さ' + h + 'のピラミッド'; }, ng: 'ピラミッドにならない',
    hint: '菓子を押すと食べます（もう一度押すと戻ります）。各色を何個食べたかだけを区別します。',
    reset: 'やり直す', cand: '菓子', row: '列', eatenL: '食べた', minus: '小さく', plus: '大きく'
  };
  var COLORS = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];
  var n = 4, eaten = [];
  function init() { eaten = []; for (var i = 1; i <= n; i++) { var a = []; for (var k = 0; k < i; k++) a.push(false); eaten.push(a); } }
  // pure: remaining counts -> height h or -1
  function judge(rem) {
    var nz = rem.filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
    for (var i = 0; i < nz.length; i++) if (nz[i] !== i + 1) return -1;
    return nz.length;
  }
  root.classList.add('mmv-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage mmv-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  var row1 = el('div', 'vw-row');
  var bm = btn('−', T.minus, function () { if (n > 1) { n--; init(); render(); } });
  var lab = el('span', 'mmv-n');
  var bp = btn('+', T.plus, function () { if (n < 6) { n++; init(); render(); } });
  var br = btn(T.reset, T.reset, function () { init(); render(); });
  row1.append(bm, lab, bp, br); ctr.append(row1);
  root.append(stats, stage, hint, ctr);
  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function btn(txt, al, f) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', al); b.onclick = f; return b; }
  function render() {
    lab.textContent = T.n + ' = ' + n;
    var rem = eaten.map(function (a) { return a.filter(function (x) { return !x; }).length; });
    var ec = eaten.map(function (a, i) { return i + 1 - rem[i]; });
    var h = judge(rem);
    stats.textContent = T.eaten + ' (' + ec.join(',') + ')　' + T.left + ' (' + rem.join(',') + ')　' + T.res + ': ' + (h < 0 ? T.ng : T.ok(h));
    stats.classList.toggle('mmv-good', h >= 0);
    stage.innerHTML = '';
    var w = stage.clientWidth || 400;
    var sz = Math.max(18, Math.min(44, Math.floor((w - 20) / (n + 1)), Math.floor(300 / n) - 6));
    eaten.forEach(function (a, i) {
      var r = el('div', 'mmv-line');
      a.forEach(function (e, k) {
        var c = el('button', 'mmv-c' + (e ? ' mmv-eaten' : ''));
        c.type = 'button';
        c.style.width = c.style.height = sz + 'px';
        if (!e) c.style.background = COLORS[i];
        c.setAttribute('aria-label', T.row + (i + 1) + ' ' + T.cand + (k + 1) + (e ? ' ' + T.eatenL : ''));
        c.onclick = function () { eaten[i][k] = !eaten[i][k]; render(); };
        r.append(c);
      });
      stage.append(r);
    });
  }
  init(); render();
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
})();
