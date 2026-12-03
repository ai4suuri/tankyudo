(function () {
  var root = document.getElementById('ziggu-digit-game-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    n: 'digits n', turn: 'Turn', first: 'First', second: 'Second', moves: 'Moves', seen: 'Strings seen',
    hint: 'Press ▲/▼ under a digit to change it by 1. Greyed buttons break a rule or return to a seen string.',
    reset: 'Reset', undo: 'Undo', win: ' wins (reached 33…3)', stuck: ' has no move and loses',
    up: 'increase digit ', down: 'decrease digit '
  } : {
    n: '桁数 n', turn: '手番', first: '先手', second: '後手', moves: '手数', seen: '現れた列',
    hint: '数字の下の ▲/▼ で1だけ変えます。決まりに反する手と、現れた列に戻る手は押せません。',
    reset: 'はじめから', undo: '1手戻す', win: 'の勝ち（33…3 に到達）', stuck: 'は打てる手がなく負け',
    up: '増やす：', down: '減らす：'
  };
  // pure rules
  function valid(s) { for (var i = 0; i + 1 < s.length; i++) if (s[i] === 3 && s[i + 1] !== 3) return false; return true; }
  function canChange(s, i, d) {
    var v = s[i] + d; if (v < 0 || v > 3) return false;
    if (i > 0 && s[i - 1] === 3) return false;
    if (i < s.length - 1) { var lo = Math.min(s[i], v); var need = [3, 0, 3][lo]; if (s[i + 1] !== need) return false; }
    var t = s.slice(); t[i] = v; return valid(t);
  }
  var n = 3, hist, seen;
  function reset() { var s = []; for (var i = 0; i < n; i++) s.push(0); hist = [s]; seen = {}; seen[s.join('')] = 1; }
  reset();
  function cur() { return hist[hist.length - 1]; }
  function legal(i, d) {
    var s = cur(); if (!canChange(s, i, d)) return false;
    var t = s.slice(); t[i] += d; return !seen[t.join('')];
  }
  function over() {
    var s = cur(); if (s.every(function (x) { return x === 3; }) && hist.length > 1) return 'win';
    for (var i = 0; i < n; i++) if (legal(i, 1) || legal(i, -1)) return null;
    return 'stuck';
  }
  root.className = 'zg-root';
  root.innerHTML = '<div class="vw-stats zg-stats" aria-live="polite"></div><div class="vw-stage zg-stage"></div>' +
    '<div class="vw-hint zg-hint"></div><div class="vw-controls"><div class="vw-row"><span class="zg-lab"></span></div>' +
    '<div class="vw-row"><button class="vw-btn zg-undo"></button><button class="vw-btn zg-reset"></button></div></div>';
  var stats = root.querySelector('.zg-stats'), stage = root.querySelector('.zg-stage');
  root.querySelector('.zg-hint').textContent = T.hint;
  var lab = root.querySelector('.zg-lab'); lab.textContent = T.n + '：';
  [1, 2, 3, 4, 5].forEach(function (k) {
    var b = document.createElement('button'); b.className = 'vw-btn zg-n'; b.textContent = k;
    b.setAttribute('aria-label', T.n + ' ' + k);
    b.onclick = function () { n = k; reset(); render(); }; lab.parentNode.appendChild(b);
  });
  var ub = root.querySelector('.zg-undo'); ub.textContent = T.undo;
  ub.onclick = function () { if (hist.length > 1) { delete seen[cur().join('')]; hist.pop(); render(); } };
  var rb = root.querySelector('.zg-reset'); rb.textContent = T.reset; rb.onclick = function () { reset(); render(); };
  function render() {
    var mv = hist.length - 1, o = over();
    var who = (mv % 2 === 0) ? T.first : T.second, last = (mv % 2 === 1) ? T.first : T.second;
    var msg = o === 'win' ? last + T.win : o === 'stuck' ? who + T.stuck : T.turn + '：' + who;
    stats.textContent = msg + ' ／ ' + T.moves + ' ' + mv + ' ／ ' + T.seen + ' ' + hist.length;
    root.querySelectorAll('.zg-n').forEach(function (b) { b.classList.toggle('zg-on', +b.textContent === n); });
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'zg-row';
    var s = cur();
    for (var i = 0; i < n; i++) (function (i) {
      var col = document.createElement('div'); col.className = 'zg-col';
      var mk = function (d, sym) {
        var b = document.createElement('button'); b.className = 'zg-arrow'; b.textContent = sym;
        b.setAttribute('aria-label', (d > 0 ? T.up : T.down) + (i + 1));
        b.disabled = !!o || !legal(i, d);
        b.onclick = function () { var t = cur().slice(); t[i] += d; hist.push(t); seen[t.join('')] = 1; render(); };
        return b;
      };
      var c = document.createElement('div'); c.className = 'zg-cell zg-v' + s[i]; c.textContent = s[i];
      col.appendChild(mk(1, '▲')); col.appendChild(c); col.appendChild(mk(-1, '▼'));
      row.appendChild(col);
    })(i);
    stage.appendChild(row);
    var h = document.createElement('div'); h.className = 'zg-hist';
    h.textContent = hist.slice(-12).map(function (x) { return x.join(''); }).join(' → ');
    stage.appendChild(h);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
