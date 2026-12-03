/* 木の間隔の記録帳 デモ
 * 例：木の間隔 3,12,4,7,3,9,3,4 → 記録帳 ⟨3,9,3,4,7,3,9,3,4⟩（9マス）
 * 探す並び 3,12,4 → ⟨3,9,3,4⟩。記録帳で見つかる場所は 1マス目と 6マス目。
 * check.py（python）と、この下の enc/findAll（node）で別々に確かめた。
 */
(function () {
  var root = document.getElementById('tree-gap-notebook-demo');
  if (!root || !window.pzDemo) return;
  var M = 9;
  function enc(d) { var o = []; while (d > M) { o.push(M); d -= M; } o.push(d); return o; }
  function findAll(N, Q) { var r = []; for (var s = 0; s + Q.length <= N.length; s++) { var ok = true; for (var j = 0; j < Q.length; j++) if (N[s + j] !== Q[j]) ok = false; if (ok) r.push(s); } return r; }
  var TD = [3, 12, 4, 7, 3, 9, 3, 4], P = [3, 12, 4];
  var NB = [].concat.apply([], TD.map(enc)), Q = [].concat.apply([], P.map(enc));
  var hits = findAll(NB, Q);
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  function upto(k) { return [].concat.apply([], TD.slice(0, k).map(enc)).length; }
  var S = ja ? ['木の間隔', 'マス', '見つかった場所'] : ['Gaps', 'Cells', 'Found'];
  function f(k, cj, ce, extra) {
    extra = extra || {};
    return { done: k, cells: upto(k), pat: !!extra.pat, hl: extra.hl, caption: ja ? cj : ce,
      stats: [[S[0], k + '/' + TD.length], [S[1], upto(k)], [S[2], extra.found == null ? '—' : extra.found]] };
  }
  var frames = [
    f(0, '木の間隔は 3,12,4,7,3,9,3,4 です。1マスには1〜9しか書けません。順に記録帳に書いていきます。', 'Tree gaps are 3,12,4,7,3,9,3,4. A cell holds only 1–9. We write them into the notebook in order.'),
    f(1, '3 は 9 以下なので、そのまま1マスに書きます。', '3 is at most 9, so it goes into one cell as is.'),
    f(2, '12 は 9 より大きいので1マスに書けません。9 を書き、残りの 3 を次のマスに書きます。', '12 is larger than 9, so it cannot fit in one cell. Write 9, then the rest, 3, in the next cell.'),
    f(4, '4 と 7 はどちらも 9 以下なので、それぞれ1マスずつ書きます。', '4 and 7 are both at most 9, so each takes one cell.'),
    f(6, '3 を書き、次の 9 はちょうど上限なので ⟨9⟩ の1マスになります。', 'Write 3; the next 9 is exactly the limit, so it becomes the single cell ⟨9⟩.'),
    f(8, '残りの 3, 4 を書いて記録帳ができました。マスの数は木の間隔の数より多くなっています。', 'Writing the last 3, 4 completes the notebook. It has more cells than there are gaps.'),
    f(8, '探す並び 3,12,4 も同じ規則で直すと ⟨3,9,3,4⟩ になります。', 'The search sequence 3,12,4, converted by the same rule, becomes ⟨3,9,3,4⟩.', { pat: true, found: 0 }),
    f(8, '記録帳の中で ⟨3,9,3,4⟩ を探すと、1マス目から始まる場所が見つかります。', 'Searching the notebook for ⟨3,9,3,4⟩ finds a place starting at cell 1.', { pat: true, hl: [hits[0]], found: 1 }),
    f(8, '6マス目から始まる場所でも ⟨3,9,3,4⟩ が見つかります。', 'Another ⟨3,9,3,4⟩ is found starting at cell 6.', { pat: true, hl: hits, found: hits.length }),
    f(8, 'この二つは、元の木の間隔の 3,12,4 という並びと本当に対応しているでしょうか。', 'Do both of these really correspond to the gaps 3,12,4 in the original road?', { pat: true, hl: hits, found: hits.length })
  ];
  var stage = document.createElement('div');
  stage.className = 'tgn-stage dm-tgn-stage';
  stage.setAttribute('aria-hidden', 'true');
  function row(vals, cw, cls) {
    var r = document.createElement('div'); r.className = 'tgn-row dm-tgn-row';
    vals.forEach(function (v, i) {
      var c = document.createElement('div'); c.className = 'tgn-cell ' + (cls ? cls(i) : '');
      c.style.width = c.style.height = cw + 'px'; c.textContent = v; r.appendChild(c);
    });
    return r;
  }
  function draw(fr) {
    stage.innerHTML = '';
    var w = stage.clientWidth || 440;
    var cw = Math.max(24, Math.min(40, Math.floor((w - 40) / (NB.length * 1.15))));
    var l1 = document.createElement('div'); l1.className = 'dm-tgn-lab'; l1.textContent = ja ? '木の間隔' : 'Tree gaps';
    stage.appendChild(l1);
    stage.appendChild(row(TD, cw, function (i) { return i < fr.done ? 'dm-tgn-done' : 'dm-tgn-todo'; }));
    var l2 = document.createElement('div'); l2.className = 'dm-tgn-lab'; l2.textContent = ja ? '記録帳' : 'Notebook';
    stage.appendChild(l2);
    stage.appendChild(row(NB.map(function (v, i) { return i < fr.cells ? v : ''; }), cw, function (i) {
      var h = (fr.hl || []).some(function (s) { return i >= s && i < s + Q.length; });
      return (h ? 'tgn-hit ' : '') + (i < fr.cells ? '' : 'dm-tgn-empty');
    }));
    var l3 = document.createElement('div'); l3.className = 'dm-tgn-lab'; l3.textContent = fr.pat ? (ja ? '探す並び 3,12,4 →' : 'Search 3,12,4 →') : '';
    stage.appendChild(l3);
    var pr = row(Q, cw); pr.style.visibility = fr.pat ? 'visible' : 'hidden'; stage.appendChild(pr);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
