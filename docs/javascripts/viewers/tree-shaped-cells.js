(function () {
  var root = document.getElementById('tree-shaped-cells-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    k: 'painted k', conn: 'connected', cyc: 'loop', tree: 'tree-shaped',
    yes: 'yes', no: 'no', none: '—',
    hint: 'Click cells to paint or unpaint them. Lines join edge-adjacent painted cells.',
    size: 'Grid', clear: 'Clear', cell: 'cell row ', col: ' column '
  } : {
    k: '塗った数 k', conn: 'つながり', cyc: '輪', tree: '木型',
    yes: 'はい', no: 'いいえ', none: '—',
    hint: 'マスを押すと塗る／消す。辺で接する塗ったマスは線で結ばれます。',
    size: 'マス目', clear: '全部消す', cell: 'マス 行', col: ' 列'
  };

  // pure: analyse a painted set on m x n grid
  function analyse(m, n, p) {
    var cells = [], e = 0, i, r, c;
    for (i = 0; i < m * n; i++) if (p[i]) cells.push(i);
    var k = cells.length;
    if (!k) return { k: 0, edges: 0, conn: false, cyc: false, tree: false };
    cells.forEach(function (i) {
      r = Math.floor(i / n); c = i % n;
      if (c + 1 < n && p[i + 1]) e++;
      if (r + 1 < m && p[i + n]) e++;
    });
    var seen = {}, st = [cells[0]], cnt = 1; seen[cells[0]] = 1;
    while (st.length) {
      var x = st.pop(), xr = Math.floor(x / n), xc = x % n;
      [[xr + 1, xc], [xr - 1, xc], [xr, xc + 1], [xr, xc - 1]].forEach(function (q) {
        if (q[0] < 0 || q[0] >= m || q[1] < 0 || q[1] >= n) return;
        var j = q[0] * n + q[1];
        if (p[j] && !seen[j]) { seen[j] = 1; cnt++; st.push(j); }
      });
    }
    var conn = cnt === k;
    // components count = k - cnt... cycle iff edges > k - components
    var comps = 0, s2 = {};
    cells.forEach(function (a) {
      if (s2[a]) return; comps++; var s = [a]; s2[a] = 1;
      while (s.length) {
        var x = s.pop(), xr = Math.floor(x / n), xc = x % n;
        [[xr + 1, xc], [xr - 1, xc], [xr, xc + 1], [xr, xc - 1]].forEach(function (q) {
          if (q[0] < 0 || q[0] >= m || q[1] < 0 || q[1] >= n) return;
          var j = q[0] * n + q[1];
          if (p[j] && !s2[j]) { s2[j] = 1; s.push(j); }
        });
      }
    });
    var cyc = e > k - comps;
    return { k: k, edges: e, conn: conn, cyc: cyc, tree: conn && !cyc };
  }
  window.__treeCellsAnalyse = analyse;

  var sizes = [[2, 2], [2, 3], [3, 3], [3, 4], [4, 4], [5, 5]];
  var m = 3, n = 3, p = [];
  function reset() { p = []; for (var i = 0; i < m * n; i++) p.push(0); }
  reset();

  root.classList.add('tsc-root');
  var stats = document.createElement('div'); stats.className = 'vw-stats tsc-stats'; stats.setAttribute('aria-live', 'polite');
  var stage = document.createElement('div'); stage.className = 'vw-stage tsc-stage';
  var hint = document.createElement('div'); hint.className = 'vw-hint'; hint.textContent = T.hint;
  var ctr = document.createElement('div'); ctr.className = 'vw-controls';
  var row1 = document.createElement('div'); row1.className = 'vw-row';
  var lab = document.createElement('span'); lab.textContent = T.size + ':'; row1.appendChild(lab);
  var sizeBtns = sizes.map(function (s) {
    var b = document.createElement('button'); b.className = 'vw-btn'; b.type = 'button';
    b.textContent = s[0] + '×' + s[1]; b.setAttribute('aria-label', T.size + ' ' + s[0] + '×' + s[1]);
    b.onclick = function () { m = s[0]; n = s[1]; reset(); build(); };
    row1.appendChild(b); return b;
  });
  var row2 = document.createElement('div'); row2.className = 'vw-row';
  var clr = document.createElement('button'); clr.className = 'vw-btn'; clr.type = 'button';
  clr.textContent = T.clear; clr.setAttribute('aria-label', T.clear);
  clr.onclick = function () { reset(); render(); };
  row2.appendChild(clr);
  ctr.appendChild(row1); ctr.appendChild(row2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);

  var board, svg, btns = [];
  var NS = 'http://www.w3.org/2000/svg';
  function build() {
    stage.innerHTML = '';
    board = document.createElement('div'); board.className = 'tsc-board';
    svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'tsc-lines'); svg.setAttribute('aria-hidden', 'true');
    board.appendChild(svg);
    btns = [];
    for (var i = 0; i < m * n; i++) (function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tsc-cell';
      b.setAttribute('aria-label', T.cell + (Math.floor(i / n) + 1) + T.col + (i % n + 1));
      b.onclick = function () { p[i] = p[i] ? 0 : 1; render(); };
      board.appendChild(b); btns.push(b);
    })(i);
    stage.appendChild(board);
    sizeBtns.forEach(function (b, j) { b.classList.toggle('tsc-on', sizes[j][0] === m && sizes[j][1] === n); });
    layout(); render();
  }
  var cs = 40;
  function layout() {
    var W = stage.clientWidth || 300, H = stage.clientHeight || 300;
    cs = Math.max(20, Math.floor(Math.min((W - 8) / n, (H - 8) / m)));
    board.style.width = cs * n + 'px'; board.style.height = cs * m + 'px';
    btns.forEach(function (b, i) {
      b.style.left = (i % n) * cs + 'px'; b.style.top = Math.floor(i / n) * cs + 'px';
      b.style.width = cs + 'px'; b.style.height = cs + 'px';
    });
    svg.setAttribute('width', cs * n); svg.setAttribute('height', cs * m);
    render();
  }
  function render() {
    if (!board) return;
    btns.forEach(function (b, i) { b.classList.toggle('tsc-painted', !!p[i]); b.setAttribute('aria-pressed', p[i] ? 'true' : 'false'); });
    svg.innerHTML = '';
    for (var i = 0; i < m * n; i++) {
      if (!p[i]) continue;
      var r = Math.floor(i / n), c = i % n;
      [[0, 1], [1, 0]].forEach(function (d) {
        var rr = r + d[0], cc = c + d[1];
        if (rr < m && cc < n && p[rr * n + cc]) {
          var l = document.createElementNS(NS, 'line');
          l.setAttribute('x1', (c + .5) * cs); l.setAttribute('y1', (r + .5) * cs);
          l.setAttribute('x2', (cc + .5) * cs); l.setAttribute('y2', (rr + .5) * cs);
          l.setAttribute('class', 'tsc-line'); svg.appendChild(l);
        }
      });
    }
    var a = analyse(m, n, p);
    var yn = function (v) { return a.k ? (v ? T.yes : T.no) : T.none; };
    stats.textContent = T.k + ' ' + a.k + ' ／ ' + T.conn + ' ' + yn(a.conn) + ' ／ ' + T.cyc + ' ' + (a.k ? (a.cyc ? T.yes : T.no) : T.none) + ' ／ ' + T.tree + ' ' + yn(a.tree);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { if (board) layout(); }).observe(stage);
  build();
})();
