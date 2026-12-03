/* Demo: one round on R1 B2 R3 B4 R5.
   Checked: steps computed by step() below give
   i=1 R5 R1 B2 R3 B4 / i=2 R5 B4 R1 B2 R3 / i=3 R3 R5 B4 R1 B2 /
   i=4 R3 R5 B4 B2 R1 / i=5 R1 R3 R5 B4 B2, matching a hand computation and
   verify.py (python, independent). Only round 1 is shown; the period is not shown. */
(function () {
  'use strict';
  var root = document.getElementById('card-insert-repeat-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;

  function step(row, i) {
    var s = row.slice(); var c = s.pop();
    if (c.c === 'B') s.splice(i - 1, 0, c); else s.unshift(c);
    return s;
  }
  function fmt(r) { return r.map(function (x) { return x.c + x.n; }).join(' '); }
  var row = 'RBRBR'.split('').map(function (c, k) { return { c: c, n: k + 1 }; });
  var rows = [row];
  for (var i = 1; i <= 5; i++) rows.push(step(rows[i - 1], i));
  var expect = ['R5 R1 B2 R3 B4', 'R5 B4 R1 B2 R3', 'R3 R5 B4 R1 B2', 'R3 R5 B4 B2 R1', 'R1 R3 R5 B4 B2'];
  for (i = 1; i <= 5; i++) if (fmt(rows[i]) !== expect[i - 1]) console.warn('demo mismatch', i);

  var J = [
    '最初の列（0巡目）：赤1 黒2 赤3 黒4 赤5。右端を抜き、黒は左から i 番目へ、赤は左端へ差し込みます。',
    'i=1：右端は赤5。赤なので左端へ差し込みます。',
    'i=2：右端は黒4。黒なので、左から2番目になるように差し込みます。',
    'i=3：右端は赤3。i=3 ですが、赤は番号 i に関係なく左端へ行きます。',
    'i=4：右端は黒2。左から4番目になるように差し込みます。',
    'i=5：右端は赤1。左端へ差し込み、これで1巡目の列ができました。',
    'この1巡を同じ列にくり返すと、列は何巡目から、何巡ごとに同じになるでしょうか。'
  ];
  var E = [
    'Start (round 0): red1 black2 red3 black4 red5. Take the rightmost card: black goes to position i, red to the left end.',
    'i=1: the rightmost card is red5. Red, so it goes to the left end.',
    'i=2: the rightmost card is black4. Black, so it is inserted to become 2nd from the left.',
    'i=3: the rightmost card is red3. Even though i=3, a red card always goes to the left end.',
    'i=4: the rightmost card is black2. It is inserted to become 4th from the left.',
    'i=5: the rightmost card is red1. It goes to the left end, completing round 1.',
    'If this round is repeated on the row, from which round and every how many rounds does the row recur?'
  ];
  var L = ja ? { r: '巡目', i: '手', m: '動いたカード' } : { r: 'round', i: 'step', m: 'moved' };
  var frames = [];
  for (i = 0; i <= 6; i++) {
    var k = Math.min(i, 5);
    var mv = (i >= 1 && i <= 5) ? rows[i - 1][4] : null;
    frames.push({
      caption: (ja ? J : E)[i],
      stats: [[L.r, i === 5 || i === 6 ? '1' : '0'], [L.i, (k) + '/5'], [L.m, mv ? (mv.c === 'R' ? (ja ? '赤' : 'red') : (ja ? '黒' : 'black')) + mv.n : '—']],
      row: rows[k], moved: mv ? mv.n : null, slot: (i >= 1 && i <= 5) ? (mv.c === 'B' ? i : 1) : null
    });
  }

  var stage = document.createElement('div');
  stage.className = 'vw-stage cir-stage dm-cir-stage';
  stage.setAttribute('aria-hidden', 'true');

  function draw(f) {
    stage.innerHTML = '';
    var w = stage.clientWidth || 400;
    var cw = Math.max(34, Math.min(60, Math.floor((w - 20) / 5) - 8));
    var lab = document.createElement('div'); lab.className = 'dm-cir-pos';
    var box = document.createElement('div'); box.className = 'cir-cards';
    f.row.forEach(function (x, k) {
      var c = document.createElement('div');
      c.className = 'cir-card ' + (x.c === 'R' ? 'cir-red' : 'cir-black') + (x.n === f.moved ? ' cir-last' : '');
      c.style.width = cw + 'px'; c.style.height = Math.round(cw * 1.4) + 'px';
      c.textContent = x.n;
      box.appendChild(c);
      var p = document.createElement('div'); p.style.width = cw + 'px';
      p.textContent = (k + 1 === f.slot) ? '▲' + (k + 1) : (k + 1);
      lab.appendChild(p);
    });
    stage.append(box, lab);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
