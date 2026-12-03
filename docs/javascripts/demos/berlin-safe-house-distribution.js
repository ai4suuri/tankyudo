/* Demo: 3 houses A=[0,2], B=[1,4], C=[3,5] (endpoint order a0<b0<a1<c0<b1<c1).
 * Checked with check.js (node, using viewer.js core) and verify.py-independent matching:
 *  - A-B and B-C overlap, A-C do not (adjacency).
 *  - one bug at B: not identifiable (1 bug gives only 1 nonempty signature < 3 houses).
 *  - two bugs at A: not identifiable (C hears no bug).
 *  - one bug in each house, each hearing only its own house: identifiable.
 * The demo never states the minimum for this layout. */
(function () {
  'use strict';
  var root = document.getElementById('berlin-safe-house-distribution-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var IV = [[0, 2], [1, 4], [3, 5]], N = 'ABC';
  var L = ja ? { b: '盗聴器', j: '判定', ok: '識別できる', ng: '識別できない', no: '—' }
             : { b: 'Bugs', j: 'Status', ok: 'identifiable', ng: 'not identifiable', no: '—' };
  // bugs: list of house index; sig: signature text per house; hl: highlighted houses; link: show overlaps
  function F(c, bugs, sig, judge, hl, link) {
    return { caption: c, bugs: bugs, sig: sig, hl: hl || [], link: !!link,
      stats: [[L.b, String(bugs.length)], [L.j, judge == null ? L.no : (judge ? L.ok : L.ng)]] };
  }
  var frames = ja ? [
    F('隠れ家 A・B・C の開いている時間帯です。横が時刻です。どの家にも違う署名（聞いている盗聴器の集まり）を付けるのが目標です。', [], null, null),
    F('A と B、B と C は時間帯が重なるので「つながっている」。A と C は重ならないのでつながっていません。', [], null, null, [], true),
    F('B に盗聴器1を置きます。B は A・B・C のどれともつながっているので、盗聴器1は三軒のどれでも聞けます。', [1], null, null, [0, 1, 2]),
    F('でも盗聴器が1個では、空でない署名は {1} の一通りだけ。三軒に違う署名は付けられません。', [1], ['{1}', '{1}', '{1}'], false),
    F('置き直して、盗聴器1・2を A に置きます。A は C とつながっていないので、どちらも C を聞けません。', [0, 0], null, null, [0, 1]),
    F('C の署名は空になってしまいます。署名が空の家があると識別できません。', [0, 0], ['{1}', '{2}', '{ }'], false),
    F('一軒に1個ずつ置き、それぞれ自分の家だけを聞かせると、署名は {1}・{2}・{3} で全部違います。これは一つの置き方にすぎません。', [0, 1, 2], ['{1}', '{2}', '{3}'], true),
    F('この並べ方では、最小で何個あれば識別できるでしょう。三軒の並べ方は15通りあり、それぞれの最小個数を数えて分布を調べます。', [], null, null)
  ] : [
    F('Opening hours of safe houses A, B, C; time runs left to right. Goal: give every house a different signature (the set of bugs hearing it).', [], null, null),
    F('A and B overlap, and so do B and C, so those pairs are connected. A and C do not overlap, so they are not connected.', [], null, null, [], true),
    F('Put bug 1 in B. B is connected to A, B and C, so bug 1 may listen to any of the three.', [1], null, null, [0, 1, 2]),
    F('But with one bug the only nonempty signature is {1}, so the three houses cannot all get different signatures.', [1], ['{1}', '{1}', '{1}'], false),
    F('Start over: put bugs 1 and 2 in A. A is not connected to C, so neither bug can hear C.', [0, 0], null, null, [0, 1]),
    F('C gets an empty signature. A house with an empty signature means the placement is not identifiable.', [0, 0], ['{1}', '{2}', '{ }'], false),
    F('One bug per house, each hearing only its own house, gives {1}, {2}, {3}: all different. This is just one placement.', [0, 1, 2], ['{1}', '{2}', '{3}'], true),
    F('What is the fewest bugs that works for this layout? There are 15 layouts of three houses; count the minimum for each and study the distribution.', [], null, null)
  ];
  var stage = document.createElement('div');
  stage.className = 'bh-stage dm-bh-stage';
  stage.setAttribute('aria-hidden', 'true');
  function el(t, c, x) { var e = document.createElement(t); e.className = c; if (x != null) e.textContent = x; return e; }
  function draw(f) {
    stage.innerHTML = '';
    var W = stage.clientWidth || 400, H = stage.clientHeight || 240;
    var padL = 20, padR = 70, unit = (W - padL - padR) / 5, rowH = H / 4;
    for (var p = 0; p < 6; p++) { var t = el('div', 'bh-tick'); t.style.left = (padL + p * unit) + 'px'; stage.appendChild(t); }
    var cnt = [0, 0, 0]; f.bugs.forEach(function (h) { cnt[h]++; });
    IV.forEach(function (I, h) {
      var d = el('div', 'bh-house');
      if (f.hl.indexOf(h) >= 0) d.classList.add('bh-near');
      d.style.left = (padL + I[0] * unit) + 'px'; d.style.width = ((I[1] - I[0]) * unit) + 'px';
      d.style.top = (rowH * (h + 0.5) + rowH * 0.15) + 'px'; d.style.height = (rowH * 0.7) + 'px';
      d.appendChild(el('span', 'bh-name', N[h]));
      for (var j = 0; j < cnt[h]; j++) d.appendChild(el('span', 'bh-bug', ''));
      stage.appendChild(d);
      if (f.sig) {
        var s = el('div', 'bh-sig', f.sig[h]);
        s.style.left = (padL + I[1] * unit + 6) + 'px'; s.style.top = (rowH * (h + 0.5) + rowH * 0.35) + 'px';
        stage.appendChild(s);
      }
    });
    if (f.link) {
      [[1, 2], [3, 4]].forEach(function (z) {
        var b = el('div', 'dm-bh-overlap');
        b.style.left = (padL + z[0] * unit) + 'px'; b.style.width = ((z[1] - z[0]) * unit) + 'px';
        stage.appendChild(b);
      });
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
