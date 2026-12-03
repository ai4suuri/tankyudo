// Demo: one play on a 5-person graph (1-2-3-4 in a row, 5 knows only 2).
// Checked by legal() below (independent of verify.py): frame 2 move of 2 illegal (left splits);
// move 4 legal; then 1 illegal (right {4,1} split); 3 legal; then 2 illegal (left {1,5} split),
// 1 illegal and 5 illegal (right splits); A then has 0 legal moves. This is only one play;
// the demo does not say who wins with best play.
(function () {
  var root = document.getElementById('ferry-connected-game-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var n = 5, E = [[0, 1], [1, 2], [2, 3], [1, 4]];
  var pos = [[0, .3], [1 / 3, .3], [2 / 3, .3], [1, .3], [1 / 3, .9]];
  var adj = [[], [], [], [], []]; E.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
  function conn(S) {
    if (S.length <= 1) return true;
    var seen = [S[0]], st = [S[0]];
    while (st.length) { var v = st.pop(); adj[v].forEach(function (w) { if (S.indexOf(w) >= 0 && seen.indexOf(w) < 0) { seen.push(w); st.push(w); } }); }
    return seen.length === S.length;
  }
  function legal(R, v) {
    if (R.indexOf(v) >= 0) return false;
    var R2 = R.concat([v]), L = []; for (var i = 0; i < n; i++) if (R2.indexOf(i) < 0) L.push(i);
    return conn(L) && conn(R2);
  }
  function count(R) { var c = 0; for (var i = 0; i < n; i++) if (legal(R, i)) c++; return c; }
  var J = {
    c: [
      '5人の図です。左岸（白）から1人ずつ右岸（青）へ、Aから交互に移します。移した後、両岸とも同じ岸の線だけで全員つながる必要があります。',
      'Aが2番を移そうとします。左岸が1番と「3・4・5番」に分かれるので、この手はできません。',
      'Aは4番を移します。左岸の1・2・3・5番はつながり、右岸は4番だけなのでよい手です。',
      'Bが1番を移そうとします。右岸の4番と1番の間に線がなく、右岸が分かれるのでできません。',
      'Bは3番を移します。右岸の3番と4番は線でつながっているのでよい手です。',
      'Aが2番を移そうとします。左岸に残る1番と5番がつながらないのでできません。',
      'Aが1番か5番を移そうとしても、右岸の2つのまとまりが分かれるのでできません。',
      'Aには移せる人がいません。この対戦ではAの負けですが、これは一つの進め方にすぎません。',
      'この図で、どちらかが手の選び方しだいで必ず勝てるでしょうか。ほかの図ではどうでしょうか。'
    ],
    e: [
      'Five people. Players A then B alternately move one person from the left bank (white) to the right (blue). Afterwards each bank must be linked by its own lines.',
      'A tries to move 2. The left bank would split into 1 and {3,4,5}, so this move is not allowed.',
      'A moves 4. The left bank 1,2,3,5 stays linked and the right bank has only 4, so the move is fine.',
      'B tries to move 1. There is no line between 4 and 1, so the right bank would split. Not allowed.',
      'B moves 3. On the right bank, 3 and 4 are joined by a line, so the move is fine.',
      'A tries to move 2. Then 1 and 5 left behind would not be linked, so this is not allowed.',
      'Moving 1 or 5 does not work either: the right bank would be in two pieces.',
      'A has no legal move and loses this game. But this is just one way the game can go.',
      'On this graph, can one player always win by choosing moves well? What about other graphs?'
    ]
  };
  var steps = [[[], -1], [[], 1], [[3], 3], [[3], 0], [[3, 2], 2], [[3, 2], 1], [[3, 2], 0], [[3, 2], -1], [[3, 2], -1]];
  var trying = [false, true, false, true, false, true, true, false, false];
  var C = en ? J.e : J.c;
  var lab = en ? ['Turn', 'Right bank', 'Legal moves'] : ['手番', '右岸の人数', '動かせる人'];
  var frames = steps.map(function (s, k) {
    var R = s[0], turn = R.length % 2 === 0 ? 'A' : 'B';
    return { caption: C[k], stats: [[lab[0], turn], [lab[1], String(R.length)], [lab[2], String(count(R))]],
      R: R, mark: s[1], tryMark: trying[k], extra: k === 6 ? 4 : -1, ms: k === 0 || k === 7 ? 6000 : undefined };
  });
  var svgNS = 'http://www.w3.org/2000/svg';
  var stage = document.createElement('div'); stage.className = 'vw-stage fcg-stage dm-fcg'; stage.setAttribute('aria-hidden', 'true');
  var svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('class', 'fcg-svg'); stage.appendChild(svg);
  function draw(f) {
    var w = stage.clientWidth || 400, h = stage.clientHeight || 260;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); svg.setAttribute('width', w); svg.setAttribute('height', h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var pad = 36, R = 18;
    function P(i) { return [pad + pos[i][0] * (w - 2 * pad), pad / 2 + pos[i][1] * (h - pad)]; }
    E.forEach(function (e) {
      var a = P(e[0]), b = P(e[1]), r0 = f.R.indexOf(e[0]) >= 0, r1 = f.R.indexOf(e[1]) >= 0;
      var l = document.createElementNS(svgNS, 'line');
      l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]);
      l.setAttribute('class', 'fcg-edge' + (r0 === r1 ? (r0 ? ' fcg-edge-r' : '') : ' fcg-edge-x'));
      svg.appendChild(l);
    });
    for (var i = 0; i < n; i++) {
      var p = P(i), g = document.createElementNS(svgNS, 'g');
      var cls = 'fcg-node' + (f.R.indexOf(i) >= 0 ? ' fcg-r' : '');
      if (i === f.mark || i === f.extra) cls += f.tryMark ? ' dm-fcg-try' : ' dm-fcg-new';
      g.setAttribute('class', cls);
      var c = document.createElementNS(svgNS, 'circle'); c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', R);
      var t = document.createElementNS(svgNS, 'text'); t.setAttribute('x', p[0]); t.setAttribute('y', p[1]); t.textContent = i + 1;
      g.appendChild(c); g.appendChild(t); svg.appendChild(g);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
