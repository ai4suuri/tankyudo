/* 例で見るデモ。例：山1=下から青・赤・緑、山2=下から緑・青。青さんが先。
   手の数は movesFor（純粋関数）で数え、手計算と照合した：
   初めの局面で青の手4（山1の青・緑、山2の緑・青）、赤の手3（山1の赤・緑、山2の緑）。
   山1の緑を取った後の赤の手2、山2を消した後の青の手1、空になった後の赤の手0。
   見せる手順は一つの例にすぎず、局面の種類は示さない。 */
(function () {
  var root = document.getElementById('colored-block-piles-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || 'ja').slice(0, 2) === 'en';
  function canPick(p, c) { return c === 'G' || c === p; }
  function movesFor(piles, p) {
    var r = [];
    piles.forEach(function (s, i) { for (var j = 0; j < s.length; j++) if (canPick(p, s[j])) r.push(i + ':' + j); });
    return r;
  }
  var A = ['BRG', 'GB'], B = ['BR', 'GB'], C = ['BR', ''], D = ['', ''];
  function F(piles, turn, hl, chosen, gone, ja, enc) {
    var n = movesFor(piles, turn).length;
    return { piles: piles, hl: hl, chosen: chosen || [], gone: gone || [],
      caption: en ? enc : ja,
      stats: [[en ? 'Turn' : '手番', turn === 'B' ? (en ? 'Blue' : '青さん') : (en ? 'Red' : '赤さん')],
              [en ? 'Moves' : '選べる手', String(n)],
              [en ? 'Blocks' : 'ブロック', String(piles.join('').length)]] };
  }
  var frames = [
    F(A, 'B', [], 0, 0, '山が2つ。左は下から青・赤・緑、右は下から緑・青。青さんから指す。',
      'Two piles: left is blue, red, green from the bottom; right is green, blue. Blue moves first.'),
    F(A, 'B', movesFor(A, 'B'), 0, 0, '青さんが選べるのは青か緑のブロック。枠の付いた4つから一つ選ぶ。',
      'Blue may pick a blue or green block: the 4 outlined blocks.'),
    F(A, 'R', movesFor(A, 'R'), 0, 0, '比べると、赤さんなら赤か緑の3つ。相手の色のブロックは選べない。',
      'For comparison, Red could pick only the 3 red or green blocks; the opponent\'s color is off limits.'),
    F(A, 'B', ['0:2'], ['0:2'], ['0:2'], '一つの指し方として、青さんが左の山の一番上の緑を選ぶ。',
      'As one possible line, Blue picks the green block on top of the left pile.'),
    F(B, 'R', movesFor(B, 'R'), 0, 0, '緑だけが消えた。残りの色は変わらない。赤さんの番で、選べる手は2つ。',
      'Only the green block is gone; the others keep their colors. Red to move, with 2 choices.'),
    F(B, 'R', ['1:0'], ['1:0'], ['1:0', '1:1'], '赤さんが右の山の一番下の緑を選ぶ。その上の青もいっしょに取り除かれる。',
      'Red picks the green block at the bottom of the right pile; the blue block above goes with it.'),
    F(C, 'B', movesFor(C, 'B'), 0, 0, '右の山はなくなった。青さんが選べるのは左の山の青だけ。',
      'The right pile is gone. Blue can pick only the blue block in the left pile.'),
    F(C, 'B', ['0:0'], ['0:0'], ['0:0', '0:1'], '青さんが一番下の青を選ぶと、上の赤も取り除かれる。',
      'Blue picks the bottom blue block, which takes the red block above with it.'),
    F(D, 'R', [], 0, 0, 'ブロックがなくなり、赤さんは選べるブロックがないので、この進み方では赤さんの負け。',
      'No blocks are left; Red has nothing to pick, so Red loses in this line of play.'),
    F(A, 'B', [], 0, 0, 'これは一つの進み方にすぎない。初めの局面は4種類のどれか、並びから決められるか。',
      'This was just one line of play. Which of the four types is the starting position, and can the colors tell?')
  ];
  frames[9].ms = 5000;
  var stage = document.createElement('div');
  stage.className = 'cbp-stage dm-cbp-stage'; stage.setAttribute('aria-hidden', 'true');
  var orig = ['BRG', 'GB'];
  function draw(f) {
    stage.innerHTML = '';
    var h = stage.clientHeight || 260, ch = Math.min(34, (h - 20) / 4 - 4);
    for (var i = 0; i < 2; i++) {
      var col = document.createElement('div'); col.className = 'cbp-pile'; col.style.width = '70px';
      for (var j = 0; j < 4; j++) {
        var k = i + ':' + j, gone = f.gone.indexOf(k) >= 0, c = f.piles[i][j] || (gone ? orig[i][j] : '');
        var d = document.createElement('div');
        d.className = 'cbp-cell ' + (c ? 'cbp-' + c : 'cbp-E cbp-hidden');
        if (c && f.hl.length && f.hl.indexOf(k) < 0) d.classList.add('cbp-off');
        if (f.hl.indexOf(k) >= 0) d.classList.add('dm-cbp-chosen');
        if (gone && f.chosen.indexOf(k) < 0) d.classList.add('dm-cbp-gone');
        d.style.height = ch + 'px'; col.appendChild(d);
      }
      stage.appendChild(col);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
