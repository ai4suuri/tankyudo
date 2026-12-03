/* デモ：3列2段の棚で、手順 列1,列2,列1,列3,列2,列3 の一局（最善手ではない一例）。
   確かめたこと（node で attackerWins を実行）：各コマで攻めの3つ並びはなく、満杯時も攻めの玉
   (1,1),(1,2),(2,2) は一直線の3連続にならない。最善での勝敗は示さない。 */
(function () {
  var root = document.getElementById('shelf-three-in-a-row-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var W = 3, H = 2, seq = [0, 1, 0, 2, 1, 2];
  function stateAt(n) {
    var g = [[0, 0], [0, 0], [0, 0]], hs = [0, 0, 0];
    for (var i = 0; i < n; i++) { var c = seq[i]; g[c][hs[c]++] = i % 2 ? 2 : 1; }
    return g;
  }
  var J = [
    '3列2段の棚。攻め（赤）が先手で、守り（黄）と交互に、どれかの列の一番下の空きに玉を置きます。',
    '攻めが列1に置きました。玉は列1の下の段に入ります。',
    '守りが列2に置きました。',
    '攻めが列1に置きました。列1は下が埋まっているので、上の段に入ります。',
    '守りの番。列3の上の段（印）には置けません。その下がまだ空いているからです。',
    '守りは列3の下の段に置きました。',
    '攻めが列2の上の段に置きました。赤は3個ですが、縦・横・斜めに3つ連続してはいません。',
    '守りが最後の枠に置き、棚が埋まりました。この一局では攻めは並べられませんでした。',
    'これは一つの手順にすぎません。両者が最善を尽くすと、どちらが勝つでしょうか。'
  ];
  var E = [
    'A 3-column, 2-row shelf. Attacker (red) moves first; players alternate, dropping a ball into the lowest empty slot of a column.',
    'Attacker plays column 1. The ball lands in the bottom row.',
    'Defender plays column 2.',
    'Attacker plays column 1 again. Its bottom is filled, so the ball goes to the top row.',
    'Defender to move. The top slot of column 3 (marked) is not allowed: the slot below it is still empty.',
    'Defender plays the bottom of column 3.',
    'Attacker plays the top of column 2. Red has 3 balls, but not 3 consecutive in any line.',
    'Defender fills the last slot. In this game the Attacker made no line of three.',
    'This is just one sequence of moves. With best play from both sides, who wins?'
  ];
  var counts = [0, 1, 2, 3, 4, 4, 5, 6, 6];
  var frames = counts.map(function (n, i) {
    return {
      n: n, bad: i === 4,
      caption: (en ? E : J)[i],
      stats: [[en ? 'Placed' : '置いた数', n + '/6'], [en ? 'Turn' : '手番', n >= 6 ? '—' : (n % 2 ? (en ? 'Defender' : '守り') : (en ? 'Attacker' : '攻め'))]]
    };
  });
  var stage = document.createElement('div');
  stage.className = 'stv-stage dm-stv-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    var g = stateAt(f.n);
    stage.innerHTML = '';
    var board = document.createElement('div'); board.className = 'stv-board';
    var size = 52; board.style.gridTemplateColumns = 'repeat(3,' + size + 'px)';
    for (var r = H - 1; r >= 0; r--) for (var c = 0; c < W; c++) {
      var cell = document.createElement('div'); cell.className = 'stv-cell';
      cell.style.width = cell.style.height = size + 'px';
      if (g[c][r]) { var b = document.createElement('span'); b.className = 'stv-ball ' + (g[c][r] === 1 ? 'stv-a' : 'stv-d'); cell.appendChild(b); }
      if (f.bad && c === 2 && r === 1) cell.classList.add('dm-stv-bad');
      board.appendChild(cell);
    }
    stage.appendChild(board);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
