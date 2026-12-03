(function () {
  var root = document.getElementById('robot-gather-demo') && false;
  var el = document.getElementById('robot-gather-viewer');
  if (!el) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    len: '命令の数', occ: 'ロボットのいるマス', ok: '全員がゴール', yes: 'はい', no: 'いいえ',
    hint: 'u/d/l/r で全員を同時に動かします。編集中はマスを押すと壁/空き（またはゴール）が切り替わります。',
    undo: '1つ戻す', reset: 'やり直す', editW: '壁を編集', editG: 'ゴールを置く', play: '動かす',
    room: '部屋', cell: 'マス', wall: '壁', goal: 'ゴール', robots: '台'
  } : {
    len: 'Commands', occ: 'Occupied cells', ok: 'All on goal', yes: 'yes', no: 'no',
    hint: 'u/d/l/r move every robot at once. While editing, tap a cell to toggle wall/empty (or set the goal).',
    undo: 'Undo', reset: 'Reset', editW: 'Edit walls', editG: 'Set goal', play: 'Move',
    room: 'Room', cell: 'cell', wall: 'wall', goal: 'goal', robots: 'robots'
  };
  var PRESETS = [
    { n: '3×3', g: ['...', '...', '...'], goal: [2, 2] },
    { n: '3×3#', g: ['...', '.#.', '...'], goal: [2, 2] },
    { n: '3×4#', g: ['....', '.#..', '....'], goal: [2, 3] },
    { n: '4×4', g: ['....', '....', '....', '....'], goal: [0, 0] }
  ];
  var DIR = { u: [-1, 0], d: [1, 0], l: [0, -1], r: [0, 1] };
  // pure core
  function step(grid, cnt, c) {
    var H = grid.length, W = grid[0].length, out = [], r, q;
    for (r = 0; r < H; r++) { out.push([]); for (q = 0; q < W; q++) out[r].push(0); }
    for (r = 0; r < H; r++) for (q = 0; q < W; q++) if (cnt[r][q]) {
      var nr = r + DIR[c][0], nq = q + DIR[c][1];
      if (nr < 0 || nq < 0 || nr >= H || nq >= W || grid[nr][nq] === '#') { nr = r; nq = q; }
      out[nr][nq] += cnt[r][q];
    }
    return out;
  }
  function start(grid) {
    return grid.map(function (row) { return row.split('').map(function (ch) { return ch === '.' ? 1 : 0; }); });
  }
  var grid, goal, hist, mode = 'play', preset = 0;
  function load(i) { preset = i; grid = PRESETS[i].g.slice(); goal = PRESETS[i].goal.slice(); hist = []; }
  function cur() { var c = start(grid); hist.forEach(function (h) { c = step(grid, c, h); }); return c; }

  el.className = 'rb-viewer';
  el.innerHTML = '<div class="vw-stats rb-stats" aria-live="polite"></div><div class="vw-stage rb-stage"></div>' +
    '<div class="vw-hint rb-hint"></div><div class="vw-controls"><div class="vw-row rb-r1"></div><div class="vw-row rb-r2"></div><div class="vw-row rb-r3"></div></div>';
  var stats = el.querySelector('.rb-stats'), stage = el.querySelector('.rb-stage');
  el.querySelector('.rb-hint').textContent = T.hint;
  function btn(row, label, aria, fn) {
    var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label;
    b.setAttribute('aria-label', aria || label); b.onclick = fn; el.querySelector(row).appendChild(b); return b;
  }
  'udlr'.split('').forEach(function (c) { btn('.rb-r1', c, c, function () { mode = 'play'; hist.push(c); draw(); }); });
  btn('.rb-r1', T.undo, null, function () { hist.pop(); draw(); });
  btn('.rb-r1', T.reset, null, function () { hist = []; draw(); });
  PRESETS.forEach(function (p, i) { btn('.rb-r2', p.n, T.room + ' ' + p.n, function () { load(i); mode = 'play'; draw(); }); });
  var modeBtns = [['play', T.play], ['wall', T.editW], ['goal', T.editG]].map(function (m) {
    var b = btn('.rb-r3', m[1], null, function () { mode = m[0]; hist = []; draw(); }); b.dataset.m = m[0]; return b;
  });

  function connected() {
    var H = grid.length, W = grid[0].length, s = null, tot = 0, r, q;
    for (r = 0; r < H; r++) for (q = 0; q < W; q++) if (grid[r][q] === '.') { tot++; if (!s) s = [r, q]; }
    if (!s) return false;
    var seen = {}, st = [s], k = 0; seen[s] = 1;
    while (st.length) { var p = st.pop(); k++; for (var c in DIR) { var a = [p[0] + DIR[c][0], p[1] + DIR[c][1]];
      if (a[0] >= 0 && a[1] >= 0 && a[0] < H && a[1] < W && grid[a[0]][a[1]] === '.' && !seen[a]) { seen[a] = 1; st.push(a); } } }
    return k === tot;
  }
  function click(r, q) {
    if (mode === 'wall') {
      if (r === goal[0] && q === goal[1]) return;
      var row = grid[r].split(''); row[q] = row[q] === '#' ? '.' : '#'; var old = grid[r]; grid[r] = row.join('');
      if (!connected()) grid[r] = old;
    } else if (mode === 'goal') { if (grid[r][q] === '.') goal = [r, q]; }
    hist = []; draw();
  }
  function draw() {
    var c = cur(), H = grid.length, W = grid[0].length, occ = 0, all = true, r, q;
    for (r = 0; r < H; r++) for (q = 0; q < W; q++) if (c[r][q]) { occ++; if (r !== goal[0] || q !== goal[1]) all = false; }
    stats.textContent = T.len + ': ' + hist.length + ' / ' + T.occ + ': ' + occ + ' / ' + T.ok + ': ' + (all ? T.yes : T.no);
    modeBtns.forEach(function (b) { b.classList.toggle('rb-on', b.dataset.m === mode); });
    var size = Math.min(stage.clientWidth || 300, 300), cs = Math.floor(Math.min(size / W, 260 / H));
    var board = document.createElement('div'); board.className = 'rb-board';
    board.style.gridTemplateColumns = 'repeat(' + W + ',' + cs + 'px)';
    for (r = 0; r < H; r++) for (q = 0; q < W; q++) (function (r, q) {
      var d = document.createElement('button'); d.className = 'rb-cell' + (grid[r][q] === '#' ? ' rb-wall' : '') +
        (r === goal[0] && q === goal[1] ? ' rb-goal' : '');
      d.style.width = d.style.height = cs + 'px'; d.tabIndex = mode === 'play' ? -1 : 0;
      var lab = (r + 1) + ',' + (q + 1) + ' ' + (grid[r][q] === '#' ? T.wall : T.cell) + (r === goal[0] && q === goal[1] ? ' ' + T.goal : '');
      if (c[r][q]) { var s = document.createElement('span'); s.className = 'rb-bot'; s.textContent = c[r][q]; d.appendChild(s); lab += ' ' + c[r][q] + T.robots; }
      d.setAttribute('aria-label', lab); d.onclick = function () { if (mode !== 'play') click(r, q); };
      board.appendChild(d);
    })(r, q);
    stage.innerHTML = ''; stage.appendChild(board);
    var w = document.createElement('div'); w.className = 'rb-word'; w.textContent = hist.join('') || ' '; stage.appendChild(w);
  }
  load(0);
  new ResizeObserver(draw).observe(stage);
})();
