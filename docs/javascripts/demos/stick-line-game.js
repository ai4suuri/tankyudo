/* Demo: one sample sequence on L=7 (not optimal play).
   Turn1 first: length 2 at cells 1-2 (allowed: 1 or 2). Free = cells 3..7 (5 cells).
   Turn2 second: length 3 at cells 4-6 (allowed: 2 or 3). Free = cell 3 and cell 7.
   Turn3 first: needs 3 or 4; largest free run is 1 -> no move; first loses in this sequence.
   Checked with fits()/canMove() below and with check.py (separate search). */
(function () {
  var root = document.getElementById('stick-line-game-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var L = 7;
  function fits(b, s, k) { if (s < 0 || s + k > b.length) return false; for (var i = s; i < s + k; i++) if (b[i]) return false; return true; }
  function canMove(b, t) { for (var k = t; k <= t + 1; k++) for (var s = 0; s + k <= b.length; s++) if (fits(b, s, k)) return true; return false; }
  var e = [0, 0, 0, 0, 0, 0, 0], b1 = [1, 1, 0, 0, 0, 0, 0], b2 = [1, 1, 0, 2, 2, 2, 0];
  if (!fits(e, 0, 2) || !fits(b1, 3, 3) || canMove(b2, 3)) return;
  function S(t, p, f) { return en ? [['Turn', t], ['To move', p], ['Free cells', f]] : [['ターン', t], ['手番', p], ['空きマス', f]]; }
  var F = en ? 'First' : '先手', Sd = en ? 'Second' : '後手';
  var frames = [
    { b: e, caption: en ? 'A strip of 7 cells. On turn t the player places a stick of length t or t+1 on free consecutive cells.' : '7マスの盤です。ターン t には長さ t か t+1 の棒を、空いた連続するマスに置きます。', stats: S(1, F, 7) },
    { b: e, ghost: [0, 2], caption: en ? 'Turn 1 (first player): the stick may have length 1 or 2. Here the first player picks length 2.' : 'ターン1（先手）：棒の長さは1か2です。ここでは長さ2を選びます。', stats: S(1, F, 7) },
    { b: b1, caption: en ? 'The stick covers cells 1–2. Five free cells remain in one run.' : '棒がマス1〜2をふさぎました。空きは続いた5マスです。', stats: S(2, Sd, 5) },
    { b: b1, ghost: [3, 3], caption: en ? 'Turn 2 (second player): length 2 or 3. The second player picks length 3 at cells 4–6.' : 'ターン2（後手）：長さは2か3です。後手は長さ3をマス4〜6に置きます。', stats: S(2, Sd, 5) },
    { b: b2, caption: en ? 'Now the free cells are cell 3 and cell 7, each alone.' : '空きはマス3とマス7の、離れた1マスずつになりました。', stats: S(3, F, 2) },
    { b: b2, ghost: [2, 3], bad: true, caption: en ? 'Turn 3 needs length 3 or 4. A stick from cell 3 would overlap stick 2, so it is not allowed.' : 'ターン3は長さ3か4が要ります。マス3から置くと棒2に重なるので置けません。', stats: S(3, F, 2) },
    { b: b2, caption: en ? 'No place fits, so in this sequence the first player loses. This is just one possible sequence.' : 'どこにも置けないので、この進め方では先手の負けです。これは一つの進め方にすぎません。', stats: S(3, F, 2) },
    { b: e, caption: en ? 'With other choices the game can go differently. For each L, which player can always win?' : '別の選び方をすれば、勝負は変わり得ます。L ごとに、必ず勝てるのはどちらでしょうか。', stats: S(1, F, 7) }
  ];
  var stage = document.createElement('div'); stage.className = 'vw-stage slv-stage'; stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'slv-board dm-slv';
    var cw = Math.max(20, Math.min(56, Math.floor(((stage.clientWidth || 380) - 4) / L)));
    row.style.width = cw * L + 'px';
    for (var i = 0; i < L; i++) {
      var c = document.createElement('div'), v = f.b[i];
      c.className = 'slv-cell' + (v ? ' slv-used slv-c' + (v % 2) : '');
      if (f.ghost && i >= f.ghost[0] && i < f.ghost[0] + f.ghost[1]) c.className += f.bad ? ' dm-slv-bad' : ' dm-slv-ghost';
      c.style.width = cw + 'px'; c.textContent = v || (i + 1);
      row.appendChild(c);
    }
    stage.appendChild(row);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
