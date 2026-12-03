// ヘビ写真デモ：5×5 の盤に 2×3 の黒マス（マス番号 6,7,8,11,12,13）。
// 確かめたこと：各コマのたどり（path）は validPath で、上下左右に隣り合う・重複なし・黒マスのみを満たす
// （node でこのファイルの validPath を各コマに当てて確認）。十字形 7,11,12,13,17 で 7→12→11 のあと
// 11 の隣（6,10,12,16）に未使用の黒マスがなく先へ進めないことも確認。何通りあるかはコマに出さない。
(function () {
  function validPath(black, p, n) {
    for (var i = 0; i < p.length; i++) {
      if (black.indexOf(p[i]) < 0 || p.indexOf(p[i]) !== i) return false;
      if (i > 0) {
        var a = p[i - 1], b = p[i];
        if (Math.abs(Math.floor(a / n) - Math.floor(b / n)) + Math.abs(a % n - b % n) !== 1) return false;
      }
    }
    return true;
  }
  if (typeof module !== 'undefined') module.exports = { validPath: validPath };
  if (typeof document === 'undefined') return;
  var root = document.getElementById('snake-photo-count-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var N = 5, R = [6, 7, 8, 11, 12, 13], X = [7, 11, 12, 13, 17];
  var J = [
    ['写真には黒マスだけが写ります。この6マスをちょうど全部使うヘビを探します。', 'The photo shows only black cells. We look for snakes using exactly these 6 cells.', R, [], null],
    ['尾を1つ選びます（青い枠）。ここから1マスずつ進みます。', 'Pick a tail (blue frame). From here we move one cell at a time.', R, [6], null],
    ['右隣の黒マスへ進みます。次のマスは上下左右で隣り合う必要があります。', 'Move to the black cell on the right. The next cell must be adjacent up, down, left or right.', R, [6, 7], null],
    ['さらに右へ。', 'Right again.', R, [6, 7, 8], null],
    ['下へ。一度通ったマスには戻れません。', 'Down. A cell already used cannot be used again.', R, [6, 7, 8, 13], null],
    ['左へ。', 'Left.', R, [6, 7, 8, 13, 12], null],
    ['左へ進むと6マスすべてを使えました。これはヘビの一つの例にすぎません（黄色の枠が頭）。', 'Left again: all 6 cells are used. This is just one example of a snake (yellow frame = head).', R, [6, 7, 8, 13, 12, 11], null],
    ['同じ道を逆にたどると、頭と尾が入れ替わります。これは別のヘビとして数えます。', 'Tracing the same route backwards swaps head and tail. This counts as a different snake.', R, [11, 12, 13, 8, 7, 6], null],
    ['斜めの移動は許されません。尾から斜め下のマスへは進めません（×印）。', 'Diagonal moves are not allowed. From the tail we cannot step to the diagonal cell (×).', R, [6], 12],
    ['十字形の5マスで試すと、この順では左端で行き止まりになり、残りのマスを使えません（×印）。', 'Try a plus shape of 5 cells: in this order we get stuck at the left end and cannot use the rest (×).', X, [7, 12, 11], 13],
    ['黒マスの形を変えると、ヘビの数は変わります。0通りになるのはどんな形でしょうか。', 'Changing the shape changes the number of snakes. For which shapes is it 0?', R, [], null]
  ];
  var frames = J.map(function (f) {
    return { caption: en ? f[1] : f[0], black: f[2], path: f[3], bad: f[4],
      stats: [[en ? 'Black' : '黒マス', String(f[2].length)], [en ? 'Traced' : 'たどった', String(f[3].length)]] };
  });
  var stage = document.createElement('div');
  stage.className = 'spc-stage dm-spc-stage';
  stage.setAttribute('aria-hidden', 'true');
  var board = document.createElement('div'); board.className = 'spc-board dm-spc-board'; stage.appendChild(board);
  var cells = [];
  for (var k = 0; k < N * N; k++) { var c = document.createElement('div'); c.className = 'spc-cell'; board.appendChild(c); cells.push(c); }
  function draw(f) {
    var h = stage.clientHeight || 260, w = stage.clientWidth || 300;
    var s = Math.max(140, Math.min(w - 8, h - 12, 300));
    board.style.width = board.style.height = s + 'px';
    board.style.fontSize = Math.round(s / N / 2.6) + 'px';
    cells.forEach(function (c, k) {
      var idx = f.path.indexOf(k);
      c.className = 'spc-cell' + (f.black.indexOf(k) >= 0 ? ' spc-black' : '') + (idx >= 0 ? ' spc-on' : '') +
        (idx >= 0 && idx === f.path.length - 1 && f.path.length > 1 ? ' spc-head' : '') + (idx === 0 ? ' spc-tail' : '');
      c.textContent = idx >= 0 ? String(idx + 1) : (k === f.bad ? '×' : '');
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
