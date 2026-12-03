// Viewer: split cards 1..3m into m triples and check equal sums.
// Core pure functions: groupSums(assign,m), judge(assign,m). Checked against check.py by hand
// (e.g. m=3, groups {2,4,9},{1,6,7},{3,5,8} -> sums 15,14,16, not equal).
(function () {
  var root = document.getElementById('equal-sum-card-triples-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en ? {
    m: 'm', groups: 'Full groups', state: 'Status', ok: 'All sums equal', ng: 'Not equal', inc: 'Incomplete',
    hint: 'Pick a group below, then click cards to put them in it (click again to remove).',
    minus: 'Decrease m', plus: 'Increase m', reset: 'Reset', group: 'Group', card: 'Card', sum: 'sum'
  } : {
    m: 'm', groups: '3枚そろった組', state: '判定', ok: '合計がすべて等しい', ng: '合計が等しくない', inc: '未完成',
    hint: '下で組を選び、カードを押してその組に入れます（もう一度押すと外れます）。',
    minus: 'm を減らす', plus: 'm を増やす', reset: 'やり直す', group: '組', card: 'カード', sum: '合計'
  };
  function groupSums(assign, m) {
    var s = [], c = [];
    for (var g = 0; g < m; g++) { s.push(0); c.push(0); }
    for (var i = 0; i < assign.length; i++) if (assign[i] >= 0) { s[assign[i]] += i + 1; c[assign[i]]++; }
    return { s: s, c: c };
  }
  function judge(assign, m) {
    var r = groupSums(assign, m), full = 0;
    for (var g = 0; g < m; g++) if (r.c[g] === 3) full++;
    if (full < m) return { full: full, st: 'inc' };
    for (g = 1; g < m; g++) if (r.s[g] !== r.s[0]) return { full: full, st: 'ng' };
    return { full: full, st: 'ok' };
  }
  var m = 3, cur = 0, assign;
  function reset() { assign = []; for (var i = 0; i < 3 * m; i++) assign.push(-1); cur = 0; }
  reset();
  root.className += ' eqt-root';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage eqt-stage"></div>' +
    '<div class="vw-hint">' + T.hint + '</div><div class="vw-controls">' +
    '<div class="vw-row eqt-grow"></div><div class="vw-row">' +
    '<button class="vw-btn" data-a="minus" aria-label="' + T.minus + '">m −</button>' +
    '<button class="vw-btn" data-a="plus" aria-label="' + T.plus + '">m +</button>' +
    '<button class="vw-btn" data-a="reset" aria-label="' + T.reset + '">' + T.reset + '</button></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), grow = root.querySelector('.eqt-grow');
  root.querySelector('[data-a=minus]').onclick = function () { if (m > 1) { m--; reset(); render(); } };
  root.querySelector('[data-a=plus]').onclick = function () { if (m < 7) { m++; reset(); render(); } };
  root.querySelector('[data-a=reset]').onclick = function () { reset(); render(); };
  function render() {
    var j = judge(assign, m), r = groupSums(assign, m);
    stats.textContent = T.m + ' = ' + m + ' ・ ' + T.groups + ': ' + j.full + '/' + m + ' ・ ' + T.state + ': ' + T[j.st];
    grow.innerHTML = '';
    for (var g = 0; g < m; g++) (function (g) {
      var b = document.createElement('button');
      b.className = 'vw-btn eqt-gbtn' + (g === cur ? ' eqt-on' : '');
      b.textContent = String.fromCharCode(65 + g);
      b.setAttribute('aria-label', T.group + ' ' + b.textContent);
      b.setAttribute('aria-pressed', g === cur);
      b.onclick = function () { cur = g; render(); };
      grow.appendChild(b);
    })(g);
    var h = '<div class="eqt-cards">';
    for (var i = 0; i < 3 * m; i++) {
      var a = assign[i];
      h += '<button class="eqt-card' + (a >= 0 ? ' eqt-used' : '') + '" data-i="' + i + '" aria-label="' + T.card + ' ' + (i + 1) +
        (a >= 0 ? ' (' + T.group + ' ' + String.fromCharCode(65 + a) + ')' : '') + '">' + (i + 1) +
        '<small>' + (a >= 0 ? String.fromCharCode(65 + a) : '&nbsp;') + '</small></button>';
    }
    h += '</div><div class="eqt-groups">';
    for (g = 0; g < m; g++) {
      var names = [];
      for (i = 0; i < 3 * m; i++) if (assign[i] === g) names.push(i + 1);
      h += '<div class="eqt-group' + (g === cur ? ' eqt-on' : '') + '"><b>' + String.fromCharCode(65 + g) + '</b> ' +
        (names.join(', ') || '—') + '<span>' + T.sum + ' ' + r.s[g] + '</span></div>';
    }
    stage.innerHTML = h + '</div>';
    stage.querySelectorAll('.eqt-card').forEach(function (c) {
      c.onclick = function () {
        var i = +c.getAttribute('data-i');
        if (assign[i] === cur) assign[i] = -1;
        else if (r.c[cur] < 3) assign[i] = cur;
        render();
        var n = stage.querySelector('[data-i="' + i + '"]'); if (n) n.focus();
      };
    });
  }
  if (window.ResizeObserver) new ResizeObserver(function () {}).observe(stage);
  render();
})();
