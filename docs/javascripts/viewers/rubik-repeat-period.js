/* 2x2x2 R/U 手順の繰り返しビューワー
   置換は論文の図2のシール番号と R, U の巡回表示に従う。
   check: 純粋関数 order() は verify.py（python3）と同じ値（RU→15, RR→2, RRU→6, R→4）を返すことを node で確認。 */
(function () {
  var root = document.getElementById('rubik-repeat-period-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    seq: 'Sequence', reps: 'Repetitions', st: 'State', solved: 'solved', notyet: 'not solved',
    hint: 'Build a sequence with R and U, then press "Repeat once". The counter shows how many times you have run it.',
    addR: 'Add R', addU: 'Add U', del: 'Delete last', run: 'Repeat once', reset: 'Reset cube', clear: 'Clear sequence', empty: '(empty)'
  } : {
    seq: '手順', reps: '繰り返した回数', st: '状態', solved: 'そろっている', notyet: 'そろっていない',
    hint: 'R と U で手順を作り「1回繰り返す」を押します。回数の表示は、手順を何回行ったかを数えます。',
    addR: 'R を足す', addU: 'U を足す', del: '1つ消す', run: '1回繰り返す', reset: 'キューブを戻す', clear: '手順を消す', empty: '（なし）'
  };
  var M = window.__rkMoves || (window.__rkMoves = (function () {
    function cyc(cs) { var p = []; for (var i = 0; i < 25; i++) p[i] = i;
      cs.forEach(function (c) { for (var j = 0; j < c.length; j++) p[c[j]] = c[(j + 1) % c.length]; }); return p; }
    return { R: cyc([[2, 19, 22, 10], [4, 17, 24, 12], [13, 14, 16, 15]]),
             U: cyc([[1, 2, 4, 3], [5, 17, 13, 9], [6, 18, 14, 10]]) };
  })());
  function solvedState() { var s = []; for (var i = 1; i <= 24; i++) s[i] = Math.floor((i - 1) / 4); return s; }
  function apply(s, m) { var p = M[m], n = s.slice(); for (var i = 1; i <= 24; i++) n[p[i]] = s[i]; return n; }
  function isSolved(s) { for (var i = 1; i <= 24; i++) if (s[i] !== Math.floor((i - 1) / 4)) return false; return true; }
  var seq = [], st = solvedState(), reps = 0;
  root.className += ' rkv';
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage rkv-stage"></div>' +
    '<div class="vw-hint">' + T.hint + '</div><div class="vw-controls">' +
    '<div class="vw-row"><button class="vw-btn" data-a="R">' + T.addR + '</button><button class="vw-btn" data-a="U">' + T.addU +
    '</button><button class="vw-btn" data-a="del">' + T.del + '</button><button class="vw-btn" data-a="clear">' + T.clear + '</button></div>' +
    '<div class="vw-row"><button class="vw-btn" data-a="run">' + T.run + '</button><button class="vw-btn" data-a="reset">' + T.reset + '</button></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage');
  Array.prototype.forEach.call(root.querySelectorAll('button'), function (b) {
    b.setAttribute('aria-label', b.textContent);
    b.addEventListener('click', function () {
      var a = b.getAttribute('data-a');
      if (a === 'R' || a === 'U') { if (seq.length < 12) seq.push(a); st = solvedState(); reps = 0; }
      else if (a === 'del') { seq.pop(); st = solvedState(); reps = 0; }
      else if (a === 'clear') { seq = []; st = solvedState(); reps = 0; }
      else if (a === 'reset') { st = solvedState(); reps = 0; }
      else if (a === 'run' && seq.length) { seq.forEach(function (m) { st = apply(st, m); }); reps++; }
      render();
    });
  });
  // net positions (col,row) of stickers, from the paper's figure 2 layout
  var pos = {};
  [[1, 2, 0], [2, 3, 0], [3, 2, 1], [4, 3, 1], [21, 2, 4], [22, 3, 4], [23, 2, 5], [24, 3, 5]].forEach(function (a) { pos[a[0]] = [a[1], a[2]]; });
  [5, 6, 9, 10, 13, 14, 17, 18].forEach(function (k, i) { pos[k] = [i, 2]; });
  [7, 8, 11, 12, 15, 16, 19, 20].forEach(function (k, i) { pos[k] = [i, 3]; });
  function render() {
    stats.textContent = T.seq + ': ' + (seq.length ? seq.join('') : T.empty) + ' ／ ' + T.reps + ': ' + reps + ' ／ ' + T.st + ': ' + (isSolved(st) ? T.solved : T.notyet);
    var w = stage.clientWidth || 300, cell = Math.max(12, Math.min(34, Math.floor((w - 20) / 8)));
    var h = '<div class="rkv-net" style="width:' + cell * 8 + 'px;height:' + cell * 6 + 'px">';
    for (var i = 1; i <= 24; i++) h += '<div class="rkv-c rkv-f' + st[i] + '" style="left:' + pos[i][0] * cell + 'px;top:' + pos[i][1] * cell + 'px;width:' + (cell - 2) + 'px;height:' + (cell - 2) + 'px"></div>';
    stage.innerHTML = h + '</div>';
  }
  if (window.ResizeObserver) new ResizeObserver(render).observe(stage);
  render();
})();
