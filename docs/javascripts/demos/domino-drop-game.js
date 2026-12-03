// Demo: w=3, h=3. Legal-move counts shown are computed by legal() below and match a hand
// count and check.py's rules: (0,0,0)->5, (2,0,0)->3, (2,1,1)->3, (2,3,1)->1.
(function () {
  var root = document.getElementById('domino-drop-game-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var W = 3, H = 3;
  function legal(hs) { var n = 0; for (var i = 0; i < W; i++) { if (hs[i] + 2 <= H) n++; if (i + 1 < W && hs[i] === hs[i + 1] && hs[i] + 1 <= H) n++; } return n; }
  function build(moves) { var g = [[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]], hs = [0,0,0];
    moves.forEach(function (m, k) { var p = k % 2; if (m[0] === 'v') { g[hs[m[1]]][m[1]] = p; g[hs[m[1]] + 1][m[1]] = p; hs[m[1]] += 2; } else { g[hs[m[1]]][m[1]] = p; g[hs[m[1]]][m[1] + 1] = p; hs[m[1]]++; hs[m[1] + 1]++; } });
    return { g: g, hs: hs }; }
  var S = [
    [[], null, '幅3・高さ3の空の箱です。二人が交互に1×2のブロックを落とし、置けなくなった人が負けです。', 'An empty box, width 3 and height 3. Two players take turns dropping 1×2 pieces; whoever cannot place one loses.'],
    [[['v', 0]], null, '先手が左の列に縦向きで落としました。ブロックは列のいちばん上に積まれます。', 'First drops a vertical piece in the left column. It lands on top of that column.'],
    [[['v', 0]], [[0, 2], [1, 0]], '後手が左の2列に横向きで置こうとしても、高さが2と0で違うので置けません。', 'Second cannot put a horizontal piece on the left two columns: their heights 2 and 0 differ.'],
    [[['v', 0], ['h', 1]], null, '後手は高さの等しい右の2列（ともに0）に横向きで置きました。', 'Second places a horizontal piece on the right two columns, both of height 0.'],
    [[['v', 0], ['h', 1]], [[0, 2], [0, 3]], '左の列に縦向きを置くと高さ4になり、箱の上端からはみ出すので禁止です。', 'A vertical piece in the left column would reach height 4, above the box, so it is forbidden.'],
    [[['v', 0], ['h', 1], ['v', 1]], null, '先手は真ん中の列に縦向きで置きました。真ん中の列はちょうど上端までです。', 'First drops a vertical piece in the middle column, which now reaches exactly the top.'],
    [[['v', 0], ['h', 1], ['v', 1]], null, '後手の番で、置ける手は一つだけです。これは対局の一つの進み方にすぎません。', 'Second to move, with only one legal move left. This is just one way a game can go.'],
    [[], null, '先手と後手がどちらも最善を尽くすと、どちらが必ず勝つでしょうか。w と h で調べます。', 'If both play their best, which player can always win? Explore this over w and h.']
  ];
  var frames = S.map(function (s) { var b = build(s[0]);
    return { g: b.g, x: s[1], caption: en ? s[3] : s[2],
      stats: [[en ? 'Turn' : '手番', s[0].length % 2 ? (en ? 'Second' : '後手') : (en ? 'First' : '先手')], [en ? 'Legal moves' : '置ける手', String(legal(b.hs))]] }; });
  var stage = document.createElement('div'); stage.className = 'vw-stage'; stage.setAttribute('aria-hidden', 'true');
  var board = document.createElement('div'); board.className = 'dg-board dm-dg-board'; stage.appendChild(board);
  function draw(f) {
    var r = stage.getBoundingClientRect(), cs = Math.max(20, Math.floor(Math.min((r.width - 8) / W, (r.height - 8) / H, 56)));
    board.style.gridTemplateColumns = 'repeat(' + W + ',' + cs + 'px)'; board.style.gridTemplateRows = 'repeat(' + H + ',' + cs + 'px)';
    board.innerHTML = '';
    for (var y = H - 1; y >= 0; y--) for (var x = 0; x < W; x++) {
      var d = document.createElement('div'); var v = f.g[y][x];
      d.className = 'dg-cell' + (v < 0 ? '' : ' dg-p' + v);
      if (f.x && f.x.some(function (c) { return c[0] === x && c[1] === y; })) d.className += ' dm-dg-x';
      board.appendChild(d);
    }
  }
  root.classList.add('dg-root');
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
