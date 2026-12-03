// Demo for twice-grid-walk: one (not necessarily optimal) play on a 2x2 board, limit 2.
// Cells: 0=top-left,1=top-right,2=bottom-left,3=bottom-right. Moves: A1,B3,A2,B0,A1,B3,A2, then B has none.
// Each move is checked legal by legal() below at load time (counts and adjacency recomputed independently
// of verify.py); the final state gives B no legal move (neighbours 0 and 3 both have count 2).
(function () {
  var root = document.getElementById('twice-grid-walk-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var N = 2;
  function legal(pos, cnt) {
    var r = pos >> 1, c = pos & 1, out = [];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var a = r + d[0], b = c + d[1];
      if (a >= 0 && a < N && b >= 0 && b < N && cnt[a * N + b] < 2) out.push(a * N + b);
    });
    return out;
  }
  var seq = [1, 3, 2, 0, 1, 3, 2];
  var states = [{ pos: 0, cnt: [1, 0, 0, 0] }];
  seq.forEach(function (q) {
    var s = states[states.length - 1];
    if (legal(s.pos, s.cnt).indexOf(q) < 0) throw new Error('illegal demo move');
    var c = s.cnt.slice(); c[q]++; states.push({ pos: q, cnt: c });
  });
  var last = states[states.length - 1];
  if (legal(last.pos, last.cnt).length) throw new Error('demo end wrong');
  var C = ja ? [
    '2×2の盤。コマは左上で、入った回数は左上だけ1。隣のマスへ1マスずつ動かし、回数が2のマスには入れない。',
    'Aさんが右へ。右上の回数が1になる。',
    'Bさんが下へ。右下の回数が1になる。',
    'Aさんが左へ。左下の回数が1になる。',
    'Bさんが上へ。左上は2回目なので回数が2になり、もう入れない。',
    'Aさんは左上には戻れないので、右へ。右上の回数が2になる。',
    'Bさんは下へ。右下の回数が2になる。',
    'Aさんは左へ。左下の回数が2になる。',
    'Bさんの番。隣の左上も右下も回数が2で入れない。この進め方ではBさんが動けず負け。',
    'これは進め方の一つにすぎない。両者が最善を尽くすと、盤の大きさによってどちらが勝つだろうか。'
  ] : [
    '2×2 board. The token is top-left, whose count is 1. Move one cell at a time; a cell with count 2 cannot be entered.',
    'A moves right. Top-right count becomes 1.',
    'B moves down. Bottom-right count becomes 1.',
    'A moves left. Bottom-left count becomes 1.',
    'B moves up. Top-left is entered a second time; its count is 2, so it is closed.',
    'A cannot go back to top-left, so moves right. Top-right count becomes 2.',
    'B moves down. Bottom-right count becomes 2.',
    'A moves left. Bottom-left count becomes 2.',
    'B to move. Both neighbours (top-left, bottom-right) have count 2. In this play B cannot move and loses.',
    'This is just one possible play. With best play by both, who wins, depending on the board size?'
  ];
  var frames = [];
  for (var i = 0; i < 10; i++) {
    var s = states[Math.min(i, 7)];
    var who = (Math.min(i, 8) % 2 === 0) ? (ja ? 'Aさん' : 'A') : (ja ? 'Bさん' : 'B');
    frames.push({ caption: C[i], pos: s.pos, cnt: s.cnt, blocked: i === 8 ? [0, 3] : [],
      stats: [[ja ? '手数' : 'Moves', String(Math.min(i, 7))], [ja ? '次の手番' : 'To move', who]],
      ms: i === 9 ? 4000 : undefined });
  }
  var stage = document.createElement('div');
  stage.className = 'tgw-stage dm-tgw-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    var H = stage.clientHeight || 220, W = stage.clientWidth || 300;
    var sz = Math.max(30, Math.min(80, Math.floor(Math.min(W, H) / 2.6)));
    stage.innerHTML = '';
    var g = document.createElement('div'); g.className = 'tgw-grid';
    g.style.gridTemplateColumns = 'repeat(2,' + sz + 'px)'; g.style.gridAutoRows = sz + 'px';
    for (var i = 0; i < 4; i++) {
      var b = document.createElement('div');
      var k = f.cnt[i];
      b.className = 'tgw-cell dm-tgw-cell tgw-k' + k + (k >= 2 ? ' tgw-full' : '') + (i === f.pos ? ' tgw-here' : '') + (f.blocked.indexOf(i) >= 0 ? ' dm-tgw-blocked' : '');
      b.style.display = 'flex'; b.style.alignItems = 'center'; b.style.justifyContent = 'center';
      b.textContent = i === f.pos ? '●' + k : (k ? k : '');
      g.appendChild(b);
    }
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
