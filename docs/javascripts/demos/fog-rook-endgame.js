/* fog-rook-endgame demo. 4x4 board, white king a1, rook d1, black king c4.
   Every square set below was computed with frCore (viewer.js) via node and
   cross-checked with the Python solver's step rule (solve.py):
   - seen(a1,d1) = b1 c1 a2 b2 d2 d3 d4 ; c4 not seen
   - rook d1-d4: c4 is next to d4, king a1 does not guard d4 -> black can take the rook
   - king a1-b1: black from c4 can reach b3 c3 b4 (3 squares)
   - then king b1-b2: b3 and c3 are next to b2 -> black could take the king
   - then rook d1-c1: candidates d2 a3 b3 d3 a4 b4 d4 (7 squares)
   This is just one sequence of moves, not a recommended one. */
(function () {
  var root = document.getElementById('fog-rook-endgame-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var m = 4, n = 4;
  function sq(a) { return (+a[1] - 1) * n + (a.charCodeAt(0) - 97); }
  function L(s) { return s ? s.split(' ').map(sq) : []; }
  var F = [
    { K: 'a1', R: 'd1', B: 'c4', seen: '', ghost: '', bad: '',
      ja: '4×4の盤。白キングa1・白ルークd1、黒キングはc4から始めます。白はこの最初の位置だけを知っています。',
      en: '4x4 board. White king a1, rook d1; the black king starts on c4. White knows only this starting square.' },
    { K: 'a1', R: 'd1', B: 'c4', seen: 'b1 c1 a2 b2 d2 d3 d4', ghost: '', bad: '',
      ja: '青いマスが白に見えるマス（白の駒が次に動けるマス）です。c4は見えないので、すぐには取れません。',
      en: 'Blue squares are what white sees (where a white piece could move next). c4 is not seen, so no capture yet.' },
    { K: 'a1', R: 'd4', B: 'c4', seen: '', ghost: '', bad: 'd4',
      ja: '仮にルークをd4へ動かすと、隣のc4の黒キングに取られます。d4を守る白キングがいないからです。この手は避けます。',
      en: 'If the rook went to d4, the black king on c4 next to it could take it: no white king guards d4. Avoid this move.' },
    { K: 'b1', R: 'd1', B: 'b3 c3 b4', seen: '', ghost: '', bad: '',
      ja: '代わりにキングをb1へ。黒は見えないまま1歩動きます。d列はルークが利くので、行き先はb3・c3・b4のどれかです。',
      en: 'Instead the king goes to b1. Black steps once, unseen. The d-file is covered by the rook, so it is on b3, c3 or b4.' },
    { K: 'b1', R: 'd1', B: 'b3 c3 b4', seen: 'a1 c1 a2 b2 c2 d2 d3 d4', ghost: '', bad: '',
      ja: '白に分かるのは「黒は3つのマスのどれか」ということだけです。この候補をまとめて追いかけます。',
      en: 'All white knows is that black is on one of these 3 squares. White must handle all candidates at once.' },
    { K: 'b2', R: 'd1', B: 'b3 c3 b4', seen: '', ghost: '', bad: 'b2',
      ja: '仮にキングをb2へ進めると、候補のb3やc3がキングの隣になり、黒がそこにいればキングを取られます。',
      en: 'If the king stepped to b2, candidates b3 and c3 would be next to it; black there could take the king.' },
    { K: 'b1', R: 'c1', B: 'd2 a3 b3 d3 a4 b4 d4', seen: '', ghost: '', bad: '',
      ja: '代わりにルークをc1へ。c列は利きますが、黒の行き先の候補は7マスに広がりました。これは一つの手順の例にすぎません。',
      en: 'Instead the rook goes to c1. It covers the c-file, but the candidates spread to 7 squares. This is just one sample line.' },
    { K: 'b1', R: 'c1', B: 'd2 a3 b3 d3 a4 b4 d4', seen: '', ghost: '', bad: '',
      ja: 'どう指せば、黒がどこにいても候補を0にできるか。それが盤の形と初めの配置でどう変わるかが問いです。',
      en: 'How can white shrink the candidates to nothing wherever black is? And how does that depend on the board and start?' }
  ];
  var frames = F.map(function (f) {
    return { K: sq(f.K), R: sq(f.R), B: L(f.B), seen: L(f.seen), bad: f.bad ? sq(f.bad) : -1,
      caption: ja ? f.ja : f.en,
      stats: [[ja ? '盤' : 'Board', '4×4'], [ja ? '黒の候補' : 'Candidates', String(L(f.B).length)]] };
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage fr-stage dm-fr';
  stage.setAttribute('aria-hidden', 'true');
  var board = document.createElement('div'); board.className = 'fr-board';
  board.style.gridTemplateColumns = 'repeat(' + n + ',1fr)';
  stage.appendChild(board);
  var cells = [];
  for (var r = m - 1; r >= 0; r--) for (var c = 0; c < n; c++) {
    var d = document.createElement('div'); d.className = 'fr-cell' + ((r + c) % 2 === 0 ? ' fr-dark' : '');
    d.style.display = 'flex'; d.style.alignItems = 'center'; d.style.justifyContent = 'center';
    board.appendChild(d); cells[r * n + c] = d;
  }
  function draw(f) {
    var w = stage.clientWidth || 300, h = stage.clientHeight || 260;
    var cs = Math.max(30, Math.floor(Math.min(w / n, h / m)));
    board.style.width = cs * n + 'px'; board.style.height = cs * m + 'px'; board.style.fontSize = Math.floor(cs * 0.6) + 'px';
    cells.forEach(function (e, s) {
      e.classList.remove('fr-seen', 'fr-poss', 'fr-sel');
      e.textContent = s === f.K ? '♔' : s === f.R ? '♖' : f.B.indexOf(s) >= 0 ? '♚' : '';
      if (f.B.indexOf(s) >= 0 && s !== f.K && s !== f.R) e.classList.add('fr-poss');
      if (f.seen.indexOf(s) >= 0) e.classList.add('fr-seen');
      if (s === f.bad) e.classList.add('fr-sel');
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
