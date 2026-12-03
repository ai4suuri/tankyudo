/* 色つきブロックの山 ビューワー。中核：movesFor / applyMove（純粋関数）。
   verify.py の moves と同じ定義（選んだ位置より下だけ残る・色不変・空の山は消える）で、
   例 [BRG, GB] の青の手4・赤の手3を node で照合した。 */
(function () {
  var root = document.getElementById('colored-block-piles-viewer');
  if (!root) return;
  var MAXP = 4, MAXH = 6;
  var T = {
    ja: { turn: '手番', blue: '青さん', red: '赤さん', piles: '山', mv: '選べる手', edit: '並べる', play: '遊ぶ',
      first: '先手', undo: '戻す', reset: '空にする', ex: '例を置く',
      hEdit: '枠を押すと色が 青→赤→緑→なし と変わる。「遊ぶ」で対戦を始める。',
      hPlay: '手番の人が選べるブロックを押すと、その上ごと取り除く。',
      hEnd: function (p) { return p + 'は選べるブロックがないので負け。'; },
      cell: function (i, j, c) { return '山' + (i + 1) + ' 下から' + (j + 1) + '段目 ' + c; },
      col: { B: '青', R: '赤', G: '緑', '': '空き' } },
    en: { turn: 'Turn', blue: 'Blue', red: 'Red', piles: 'Piles', mv: 'Moves', edit: 'Build', play: 'Play',
      first: 'First', undo: 'Undo', reset: 'Clear', ex: 'Example',
      hEdit: 'Click a slot to cycle blue → red → green → none. Press Play to start.',
      hPlay: 'The player to move clicks one of their blocks; it is removed with all above.',
      hEnd: function (p) { return p + ' has no block to pick and loses.'; },
      cell: function (i, j, c) { return 'pile ' + (i + 1) + ' level ' + (j + 1) + ' ' + c; },
      col: { B: 'blue', R: 'red', G: 'green', '': 'empty' } }
  };
  function L() { return T[(document.documentElement.lang || 'ja').slice(0, 2) === 'en' ? 'en' : 'ja']; }
  function canPick(p, c) { return c === 'G' || c === p; }
  function movesFor(piles, p) {
    var r = [];
    piles.forEach(function (s, i) { for (var j = 0; j < s.length; j++) if (canPick(p, s[j])) r.push([i, j]); });
    return r;
  }
  function applyMove(piles, i, j) { return piles.map(function (s, k) { return k === i ? s.slice(0, j) : s; }); }

  var piles = ['BRG', 'GB', '', ''], mode = 'edit', first = 'B', turn = 'B', hist = [];
  root.classList.add('cbp-root');
  root.innerHTML = '<div class="vw-stats cbp-stats" aria-live="polite"></div><div class="vw-stage cbp-stage"></div>' +
    '<div class="vw-hint cbp-hint"></div><div class="vw-controls"><div class="vw-row cbp-r1"></div><div class="vw-row cbp-r2"></div></div>';
  var stats = root.querySelector('.cbp-stats'), stage = root.querySelector('.cbp-stage'), hint = root.querySelector('.cbp-hint');
  function btn(row, key, fn, swap) {
    var b = document.createElement('button'); b.className = 'vw-btn' + (swap ? ' vw-swap' : ''); b.type = 'button';
    b.dataset.k = key; b.onclick = fn; root.querySelector(row).appendChild(b); return b;
  }
  var bMode = btn('.cbp-r1', 'mode', function () {
    mode = mode === 'edit' ? 'play' : 'edit'; turn = first; hist = []; render();
  }, true);
  var bFirst = btn('.cbp-r1', 'first', function () { first = first === 'B' ? 'R' : 'B'; turn = first; hist = []; render(); }, true);
  var bUndo = btn('.cbp-r1', 'undo', function () { if (hist.length) { var h = hist.pop(); piles = h[0]; turn = h[1]; render(); } });
  btn('.cbp-r2', 'ex', function () { piles = ['BRG', 'GB', '', '']; mode = 'edit'; hist = []; turn = first; render(); });
  btn('.cbp-r2', 'reset', function () { piles = ['', '', '', '']; mode = 'edit'; hist = []; turn = first; render(); });

  function swapHTML(a, b) { return '<span>' + a + '</span><span>' + b + '</span>'; }
  function click(i, j) {
    var s = piles[i];
    if (mode === 'edit') {
      if (j > s.length) return;
      var c = s[j] || '', nx = { '': 'B', B: 'R', R: 'G', G: '' }[c];
      piles = piles.slice(); piles[i] = nx ? s.slice(0, j) + nx + s.slice(j + 1) : s.slice(0, j);
    } else {
      if (j >= s.length || !canPick(turn, s[j])) return;
      hist.push([piles, turn]); piles = applyMove(piles, i, j); turn = turn === 'B' ? 'R' : 'B';
    }
    render(); var f = stage.querySelector('[data-i="' + i + '"][data-j="' + j + '"]'); if (f) f.focus();
  }
  function render() {
    var t = L(), name = turn === 'B' ? t.blue : t.red, mv = movesFor(piles, turn).length;
    var np = piles.filter(function (s) { return s.length; }).length;
    stats.textContent = (mode === 'play' ? t.turn + ': ' + name + ' ・ ' + t.mv + ': ' + mv : t.first + ': ' + (first === 'B' ? t.blue : t.red)) + ' ・ ' + t.piles + ': ' + np;
    hint.textContent = mode === 'edit' ? t.hEdit : (mv ? t.hPlay : t.hEnd(name));
    bMode.innerHTML = mode === 'edit' ? swapHTML(t.play, t.edit) : swapHTML(t.edit, t.play);
    bFirst.innerHTML = first === 'B' ? swapHTML(t.first + ': ' + t.blue, t.first + ': ' + t.red) : swapHTML(t.first + ': ' + t.red, t.first + ': ' + t.blue);
    bUndo.textContent = t.undo; bUndo.disabled = mode !== 'play' || !hist.length; bFirst.disabled = mode === 'play';
    root.querySelector('[data-k=ex]').textContent = t.ex; root.querySelector('[data-k=reset]').textContent = t.reset;
    stage.innerHTML = '';
    var w = stage.clientWidth || 400, h = stage.clientHeight || 300;
    var cw = Math.min(70, (w - 20) / MAXP - 12), ch = Math.min(38, (h - 20) / MAXH - 4);
    for (var i = 0; i < MAXP; i++) {
      var col = document.createElement('div'); col.className = 'cbp-pile'; col.style.width = cw + 'px';
      for (var j = 0; j < MAXH; j++) {
        var c = piles[i][j] || '', b = document.createElement('button'); b.type = 'button';
        b.className = 'cbp-cell cbp-' + (c || 'E'); b.style.height = ch + 'px';
        b.dataset.i = i; b.dataset.j = j;
        var active = mode === 'edit' ? j <= piles[i].length : (c && canPick(turn, c));
        if (!active) { b.tabIndex = -1; b.classList.add('cbp-off'); }
        if (mode === 'edit' && !c && j > piles[i].length) b.classList.add('cbp-hidden');
        b.setAttribute('aria-label', t.cell(i, j, t.col[c]));
        b.onclick = (function (a, z) { return function () { click(a, z); }; })(i, j);
        col.appendChild(b);
      }
      stage.appendChild(col);
    }
  }
  new ResizeObserver(render).observe(stage);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
  root.cbpCore = { movesFor: movesFor, applyMove: applyMove };
})();
