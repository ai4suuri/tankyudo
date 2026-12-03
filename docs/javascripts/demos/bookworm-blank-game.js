// Demo: one sample play on □■ + ■□ = □□ (A writes 3, B writes 9).
// Checked: verify.py (python) and check.js (node) both give count >= 2 for fill (3,9);
// 03+90=93 and 03+91=94 are true; 13+90=103 != 93. Only one play is shown, not best play.
(function () {
  var root = document.getElementById('bookworm-blank-game-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var S = ja ? ['手番', '■', '□の入れ方'] : ['Turn', '■', '□ fillings'];
  // cells: 0..1 first term, 2..3 second, 4..5 sum
  var base = ['□', '■', '■', '□', '□', '□'];
  function F(fill, holes, cur, ja_, en, st, mark) {
    return { fill: fill, holes: holes || {}, cur: cur, mark: mark, caption: ja ? ja_ : en,
      stats: [[S[0], st[0]], [S[1], st[1]], [S[2], st[2]]] };
  }
  var frames = [
    F([], null, -1, '配置 □■ + ■□ = □□。■は2マス、□は4マスです。', 'Layout □■ + ■□ = □□: two ■ cells and four □ cells.', ['—', '0/2', '—']),
    F([], null, 1, '■には左から順に、A、Bの順で数字を入れます。まずAの番です。', 'The ■ cells are filled left to right, A then B. A moves first.', ['A', '0/2', '—']),
    F([3], null, 2, '例としてAが3を入れます。入れた数字は以後、書かれた数字と同じです。', 'As one example, A writes 3. From now on it counts as a written digit.', ['B', '1/2', '—']),
    F([3, 9], null, -1, '続いてBが9を入れます。■がすべて埋まりました。', 'Then B writes 9. All ■ cells are filled.', ['—', '2/2', '—']),
    F([3, 9], { 0: '1', 3: '0', 4: '9', 5: '3' }, -1, '□を試します。13 + 90 = 93 は左辺が103なので正しくなく、数えません。', 'Now try □ cells. 13 + 90 = 93 is false (left side is 103), so it is not counted.', ['—', '2/2', '—'], 'bad'),
    F([3, 9], { 0: '0', 3: '0', 4: '9', 5: '3' }, -1, '03 + 90 = 93 は正しい。先頭の0もかまいません。これで一通り。', '03 + 90 = 93 is true; a leading 0 is allowed. That is one way.', ['—', '2/2', '1']),
    F([3, 9], { 0: '0', 3: '1', 4: '9', 5: '4' }, -1, '03 + 91 = 94 も正しい。入れ方が二通り以上あります。', '03 + 91 = 94 is also true. There are two or more ways.', ['—', '2/2', '2+']),
    F([3, 9], null, -1, 'この手順では入れ方が一通りでないのでBの勝ち。これは一つの手順にすぎません。', 'In this play there is not exactly one way, so B wins. This is just one possible play.', ['—', '2/2', '2+']),
    F([], null, -1, '両者が最善を尽くすとき、この配置ではどちらが勝つでしょうか。', 'With best play from both sides, who wins on this layout?', ['—', '0/2', '—'])
  ];
  var stage = document.createElement('div');
  stage.className = 'vw-stage bwg-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    stage.innerHTML = '';
    var w = stage.clientWidth || 400;
    stage.style.setProperty('--bwg-s', Math.max(26, Math.min(52, Math.floor(w / 11))) + 'px');
    var line = document.createElement('div'); line.className = 'bwg-line';
    if (fr.mark === 'bad') line.classList.add('dm-bwg-bad');
    var bk = 0;
    base.forEach(function (c, i) {
      if (i === 2) op('+'); if (i === 4) op('=');
      var e = document.createElement('span'); e.className = 'bwg-cell';
      if (c === '■') {
        e.classList.add('bwg-black');
        if (bk < fr.fill.length) { e.textContent = fr.fill[bk]; e.classList.add(bk === 0 ? 'bwg-a' : 'bwg-b'); }
        if (fr.cur === i) e.classList.add('bwg-cur');
        bk++;
      } else { e.classList.add('bwg-hole'); if (fr.holes[i]) { e.textContent = fr.holes[i]; e.classList.add('dm-bwg-try'); } }
      line.appendChild(e);
    });
    function op(t) { var s = document.createElement('span'); s.className = 'bwg-op'; s.textContent = t; line.appendChild(s); }
    stage.appendChild(line);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
