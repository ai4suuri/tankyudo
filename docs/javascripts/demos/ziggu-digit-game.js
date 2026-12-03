/* Demo: n=3, opening moves 000→001→002→003→013 (one possible line only).
   Checked with check.py (python, separate implementation via the maze path) and the
   legalMoves() below: from 000 only 001; at 003 the moves are 013 and 002 (002 already seen). */
(function () {
  var root = document.getElementById('ziggu-digit-game-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  function valid(s) { for (var i = 0; i + 1 < s.length; i++) if (s[i] === 3 && s[i + 1] !== 3) return false; return true; }
  function canChange(s, i, d) {
    var v = s[i] + d; if (v < 0 || v > 3) return false;
    if (i > 0 && s[i - 1] === 3) return false;
    if (i < s.length - 1) { var lo = Math.min(s[i], v); if (s[i + 1] !== [3, 0, 3][lo]) return false; }
    var t = s.slice(); t[i] = v; return valid(t);
  }
  function legalMoves(s, seen) {
    var r = [];
    for (var i = 0; i < s.length; i++) for (var d = -1; d <= 1; d += 2) if (canChange(s, i, d)) {
      var t = s.slice(); t[i] += d; if (seen.indexOf(t.join('')) < 0) r.push(t.join(''));
    }
    return r;
  }
  var line = ['000', '001', '002', '003', '013'];
  var J = [
    '0〜3 の数字3個の列 000 から始めます。二人が交互に数字を1つ±1し、33…3 にした人が勝ちです。',
    '000 の左端を 1 にしたい。でも 0↔1 の変化は右隣が 3 のときだけなので、右隣が 0 の今は許されません。',
    '000 で打てるのは右端を 1 にする手だけです。先手は 000→001 と動かします。',
    '後手は 001→002。右端の数字は右隣がないので、左隣が 3 でなければ動かせます。',
    '先手は 002→003。000 に戻る 001→000 は「一度現れた列」なので打てませんでした。',
    '003 では真ん中の 0→1 が打てます（右隣が 3）。右端を 2 に戻す 002 は既に現れた列なので打てません。',
    '後手は 003→013 を選びました。これは一つの進め方の例にすぎません。',
    'このように進めるとき、n によって先手と後手のどちらが必ず勝てるでしょうか。'
  ];
  var E = [
    'Start from 000 (three digits 0–3). Players alternately change one digit by ±1; whoever makes 33…3 wins.',
    'Raising the left digit of 000 needs a 3 to its right (0↔1 rule); its right neighbour is 0, so not allowed.',
    'At 000 the only move is raising the right digit. First player plays 000→001.',
    'Second player plays 001→002. The last digit has no right neighbour, so it moves if its left one is not 3.',
    'First player plays 002→003. Going back to 000 was never possible: it is an already seen string.',
    'At 003 the middle 0→1 is allowed (right neighbour 3). Lowering back to 002 is not: 002 was already seen.',
    'Second player chose 003→013. This is just one possible line of play.',
    'Playing this way, which player can always win, depending on n?'
  ];
  var idxs = [0, 0, 1, 2, 3, 3, 4, 4];
  var frames = idxs.map(function (k, f) {
    var seen = line.slice(0, k + 1), s = line[k].split('').map(Number);
    var mv = legalMoves(s, seen);
    return {
      cur: line[k], seen: seen, legal: mv, block: f === 1 ? 0 : f === 5 ? 2 : -1, mark: f === 5 ? 1 : -1,
      caption: en ? E[f] : J[f],
      stats: [[en ? 'moves' : '手数', String(k)], [en ? 'legal moves' : '打てる手', String(mv.length)]]
    };
  });
  var stage = document.createElement('div'); stage.className = 'zg-stage dm-zg-stage'; stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'zg-row';
    fr.cur.split('').forEach(function (c, i) {
      var col = document.createElement('div'); col.className = 'zg-col';
      var cell = document.createElement('div'); cell.className = 'zg-cell zg-v' + c; cell.textContent = c;
      if (i === fr.block) cell.classList.add('dm-zg-block');
      if (i === fr.mark) cell.classList.add('dm-zg-mark');
      col.appendChild(cell); row.appendChild(col);
    });
    stage.appendChild(row);
    var h = document.createElement('div'); h.className = 'zg-hist'; h.style.direction = 'ltr';
    h.textContent = fr.seen.join(' → '); stage.appendChild(h);
    var l = document.createElement('div'); l.className = 'zg-hist'; l.style.direction = 'ltr';
    l.textContent = (en ? 'legal: ' : '打てる手：') + (fr.legal.join(', ') || '—'); stage.appendChild(l);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
