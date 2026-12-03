/* Demo for tree-shaped painted cells on a 3x3 grid.
 * Verified (node check_demo.js, independent of verify.py's bitmask counter):
 *  frame cells & judgements: k, connected, loop, tree-shaped match analyse() below.
 *  Frame 5 {(0,1),(0,2),(1,1),(1,2)}: 4 cells, 4 adjacent pairs -> loop.
 *  Frame 6 {(0,1),(1,1),(1,2),(2,0)}: (2,0) not connected.
 *  Frame 7 {(0,1),(1,1),(1,2),(2,0),(2,1)}: connected, 4 pairs, no loop.
 * No counts of tree-shaped paintings are shown.
 */
(function () {
  var root = document.getElementById('tree-shaped-cells-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var M = 3, N = 3;
  function analyse(p) {
    var cells = [], e = 0, i;
    for (i = 0; i < 9; i++) if (p[i]) cells.push(i);
    var k = cells.length;
    cells.forEach(function (i) { var r = Math.floor(i / N), c = i % N; if (c + 1 < N && p[i + 1]) e++; if (r + 1 < M && p[i + N]) e++; });
    if (!k) return { k: 0, e: 0, conn: false, tree: false };
    var seen = {}, st = [cells[0]], cnt = 1; seen[cells[0]] = 1;
    while (st.length) { var x = st.pop(), r = Math.floor(x / N), c = x % N;
      [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].forEach(function (q) { if (q[0] < 0 || q[0] >= M || q[1] < 0 || q[1] >= N) return; var j = q[0] * N + q[1]; if (p[j] && !seen[j]) { seen[j] = 1; cnt++; st.push(j); } }); }
    var conn = cnt === k;
    return { k: k, e: e, conn: conn, tree: conn && e === k - 1 };
  }
  function P(list) { var p = [0,0,0,0,0,0,0,0,0]; list.forEach(function (i) { p[i] = 1; }); return p; }
  var raw = [
    { c: [], n: -1, bad: false, ja: '3×3のマス目。マスを塗り、辺で接する塗ったマスを線で結びます。つながっていて輪がないとき「木型」です。', en: 'A 3×3 grid. Paint cells and join edge-adjacent painted cells by lines. Connected with no loop means "tree-shaped".' },
    { c: [4], n: 4, ja: 'まん中を1マス塗りました。1マスだけでも木型に数えます。', en: 'Paint the centre cell. A single cell also counts as tree-shaped.' },
    { c: [4, 5], n: 5, ja: '右隣を塗ると、辺で接する2マスが線で結ばれます。', en: 'Paint its right neighbour; the two edge-adjacent cells are joined by a line.' },
    { c: [1, 4, 5], n: 1, ja: '上のマスを足しました。3マスがつながり、輪はありません。', en: 'Add the cell above. Three cells are connected and there is no loop.' },
    { c: [1, 2, 4, 5], n: 2, bad: true, ja: '右上を足すと4本の線が一周する輪ができます。これは木型ではありません。', en: 'Adding the top-right cell makes four lines that go round in a loop. Not tree-shaped.' },
    { c: [1, 4, 5, 6], n: 6, ja: '右上をやめて左下を塗ると、左下がほかと離れます。つながっていないので木型ではありません。', en: 'Instead paint the bottom-left cell: it is cut off from the rest. Not connected, so not tree-shaped.' },
    { c: [1, 4, 5, 6, 7], n: 7, ja: '下のまん中を塗ると左下もつながり、輪もありません。これは木型の一つです。', en: 'Painting the bottom-middle cell connects everything with no loop. This is one tree-shaped painting.' },
    { c: [1, 4, 5, 6, 7], n: -1, ja: '3×3で、塗る数kごとに木型の塗り方は何通りあるでしょうか。位置が違えば別に数えます。', en: 'On 3×3, how many tree-shaped paintings are there for each k? Different positions count separately.' }
  ];
  var L = en ? { k: 'k', conn: 'connected', tree: 'tree-shaped', y: 'yes', n: 'no' } : { k: 'k', conn: 'つながり', tree: '木型', y: 'はい', n: 'いいえ' };
  var frames = raw.map(function (f) {
    var p = P(f.c), a = analyse(p);
    return { p: p, nw: f.n, bad: !!f.bad, caption: en ? f.en : f.ja,
      stats: [[L.k, String(a.k)], [L.conn, a.k ? (a.conn ? L.y : L.n) : '—'], [L.tree, a.k ? (a.tree ? L.y : L.n) : '—']] };
  });
  var stage = document.createElement('div'); stage.className = 'dm-tsc-stage'; stage.setAttribute('aria-hidden', 'true');
  var NS = 'http://www.w3.org/2000/svg';
  function draw(f) {
    stage.innerHTML = '';
    var W = stage.clientWidth || 300, H = stage.clientHeight || 300;
    var cs = Math.max(20, Math.floor(Math.min((W - 8) / N, (H - 8) / M)));
    var b = document.createElement('div'); b.className = 'tsc-board'; b.style.width = cs * N + 'px'; b.style.height = cs * M + 'px';
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'tsc-lines'); svg.setAttribute('width', cs * N); svg.setAttribute('height', cs * M);
    b.appendChild(svg);
    for (var i = 0; i < 9; i++) {
      var d = document.createElement('div'); d.className = 'tsc-cell' + (f.p[i] ? ' tsc-painted' : '') + (i === f.nw ? ' dm-tsc-new' : '');
      d.style.left = (i % N) * cs + 'px'; d.style.top = Math.floor(i / N) * cs + 'px'; d.style.width = cs + 'px'; d.style.height = cs + 'px';
      b.appendChild(d);
      if (!f.p[i]) continue;
      var r = Math.floor(i / N), c = i % N;
      [[0, 1], [1, 0]].forEach(function (dd) { var rr = r + dd[0], cc = c + dd[1];
        if (rr < M && cc < N && f.p[rr * N + cc]) { var l = document.createElementNS(NS, 'line');
          l.setAttribute('x1', (c + .5) * cs); l.setAttribute('y1', (r + .5) * cs); l.setAttribute('x2', (cc + .5) * cs); l.setAttribute('y2', (rr + .5) * cs);
          l.setAttribute('class', 'tsc-line' + (f.bad ? ' dm-tsc-bad' : '')); svg.appendChild(l); } });
    }
    stage.appendChild(b);
  }
  if (typeof module !== 'undefined') module.exports = { frames: frames };
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
