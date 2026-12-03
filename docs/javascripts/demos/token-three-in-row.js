/* Demo: 3x3 board, t = 3. One sample sequence (not optimal play):
   R4, B0, R2, B6, R3, B5, red passes, blue passes.
   Checked with check_demo.js (node): no player ever fills a line in these frames;
   red has 0 in hand after R3, blue 0 after B5; the state (board, red to move)
   after B5 equals the state after the blue pass, so it is the 2nd appearance. */
(function () {
  var root = document.getElementById('token-three-in-row-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var seq = [null, [1, 4], [2, 0], [1, 2], [2, 6], [1, 3], [2, 5], 'bad', 'rp', 'bp', 'end'];
  var J = [
    '3×3の盤で、赤と青がコマを3個ずつ持ちます。縦・横・斜めの3マスを自分のコマで先に埋めた方が勝ちです。',
    '赤の番。手持ちのコマを中央に置きました。',
    '青の番。左上に置きました。',
    '赤が右上に置きました。右上・中央・左下の斜めが、あと1マスで埋まります。',
    '青は左下に置いて、その斜めをふさぎました。',
    '赤が左中に置きました。これで赤の手持ちは0個です。',
    '青が右中に置いて横の並びをふさぎ、青の手持ちも0個になりました。',
    '赤はもう新しく置けません。埋まっているマス（赤い印）にも置けません。できるのは置き直しかパスです。',
    '赤はパスしました。盤は変わらず、青の番になります。',
    '青もパスしました。盤も手番も、2手前とまったく同じ状態です。同じ状態が2回現れたので引き分けで終わります。',
    'これは一つの進め方にすぎません。両者が最善を尽くすと、盤の大きさとコマ数で結果はどうなるでしょう。'
  ];
  var E = [
    'A 3×3 board; Red and Blue each have 3 tokens. Whoever first fills a row, column or diagonal of 3 with own tokens wins.',
    "Red's turn: places a token from hand in the center.",
    'Blue places a token in the top-left corner.',
    'Red places top-right. The diagonal top-right, center, bottom-left now needs one more cell.',
    'Blue places bottom-left, blocking that diagonal.',
    'Red places middle-left. Red now has 0 tokens in hand.',
    'Blue places middle-right, blocking the row; Blue also has 0 in hand.',
    'Red cannot place a new token, nor use an occupied cell (marked red). Red may only move a token or pass.',
    "Red passes. The board is unchanged; it is Blue's turn.",
    'Blue passes too. Board and turn are exactly as two moves ago: the same state appeared twice, so the game is a draw.',
    'This is just one possible line of play. With best play, how does the result depend on board size and token count?'
  ];
  var frames = [], cells = [0, 0, 0, 0, 0, 0, 0, 0, 0], turn = 1;
  function cnt(p) { return cells.filter(function (x) { return x === p; }).length; }
  seq.forEach(function (s, i) {
    var bad = [];
    if (Array.isArray(s)) { cells[s[1]] = s[0]; turn = 3 - s[0]; }
    else if (s === 'bad') { bad = [0, 2, 3, 4, 5, 6]; }
    else if (s === 'rp') { turn = 2; }
    else if (s === 'bp') { turn = 1; }
    var who = turn === 1 ? (en ? 'Red' : '赤') : (en ? 'Blue' : '青');
    frames.push({
      caption: (en ? E : J)[i],
      stats: [[en ? 'Turn' : '手番', who], [en ? 'Red in hand' : '赤の手持ち', String(3 - cnt(1))], [en ? 'Blue in hand' : '青の手持ち', String(3 - cnt(2))]],
      cells: cells.slice(), bad: bad, ms: (i === 9 || i === 10) ? 5000 : undefined
    });
  });
  var stage = document.createElement('div');
  stage.className = 'ttg-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var W = stage.clientWidth || 300, H = stage.clientHeight || 220;
    var cs = Math.max(30, Math.floor(Math.min((W - 8) / 4, (H - 8) / 3.4)));
    var g = document.createElement('div'); g.className = 'ttg-board';
    g.style.gridTemplateColumns = 'repeat(3,' + cs + 'px)';
    g.style.gridTemplateRows = 'repeat(3,' + cs + 'px)';
    f.cells.forEach(function (v, i) {
      var c = document.createElement('div');
      c.className = 'ttg-cell dm-ttg-cell' + (f.bad.indexOf(i) >= 0 ? ' dm-ttg-bad' : '');
      if (v) { var t = document.createElement('span'); t.className = 'ttg-tok ' + (v === 1 ? 'ttg-red' : 'ttg-blue'); c.appendChild(t); }
      g.appendChild(c);
    });
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
