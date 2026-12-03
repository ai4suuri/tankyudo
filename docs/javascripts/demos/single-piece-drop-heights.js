/* Demo: I piece, width 7, height 8. One sequence of placements (not claimed optimal).
 * Checked with node (check.js) against the Python search in verify.py:
 * after each step heights are 1, (H at col 4 rejected: sticks out right), 4, 4, 3 (row 1 cleared), 2 (row 1 cleared).
 * Width 7 is not among the examples on the page, so no H(n) value is shown. */
(function () {
  var ID = 'single-piece-drop-heights';
  var root = document.getElementById(ID + '-demo');
  if (!root || !window.pzDemo) return;
  var H = 8, W = 7;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  function shape(o) { return o === 'h' ? [[0,0],[1,0],[2,0],[3,0]] : [[0,0],[0,1],[0,2],[0,3]]; }
  function empty() { var b = []; for (var i = 0; i < H; i++) b.push(new Array(W).fill(0)); return b; }
  function landY(b, sh, x) {
    var y = H;
    for (;;) { var ny = y - 1; if (ny < 0) break;
      if (sh.some(function (c) { var r = ny + c[1]; return r < H && b[r][x + c[0]]; })) break; y = ny; }
    return y;
  }
  function place(b, o, x) { // returns {mid, after, cleared}
    var sh = shape(o), y = landY(b, sh, x);
    var mid = b.map(function (r) { return r.slice(); });
    sh.forEach(function (c) { mid[y + c[1]][x + c[0]] = 2; });
    var full = [];
    mid.forEach(function (r, i) { if (r.indexOf(0) < 0) full.push(i); });
    var after = mid.filter(function (r) { return r.indexOf(0) >= 0; }).map(function (r) { return r.map(function (v) { return v ? 1 : 0; }); });
    while (after.length < H) after.push(new Array(W).fill(0));
    return { mid: mid, after: after, full: full };
  }
  function height(b) { var h = 0; b.forEach(function (r, i) { if (r.some(function (v) { return v; })) h = i + 1; }); return h; }
  if (typeof module !== 'undefined') module.exports = { place: place, empty: empty, height: height };

  var L = en ? {
    n: 'pieces', h: 'height',
    c: [
      'Width 7, height 8, only I pieces. Each piece falls straight down from the top and stops on the floor or on filled cells.',
      'Piece 1: horizontal, leftmost cell in column 1. It falls to the floor. Highest filled row: 1.',
      'Horizontal with leftmost cell in column 5 is not allowed: it would stick out of the right edge.',
      'Piece 2: vertical in column 5. It lands on the floor and fills rows 1 to 4.',
      'Piece 3: vertical in column 6, beside the last one. Height is still 4.',
      'Piece 4: vertical in column 7. Now row 1 is completely filled...',
      '...so row 1 vanishes and everything above drops by one row. Height becomes 3.',
      'Piece 5: horizontal in column 1. It completes row 1 again, which then vanishes. Height becomes 2.',
      'This is only one way to place 5 pieces. What is the lowest possible final height for each n? Try it below.'
    ]
  } : {
    n: '置いた数', h: '高さ',
    c: [
      '幅7・高さ8の盤で、I字だけを使います。ピースは上から真下に落ち、床か埋まったマスで止まります。',
      '1個目：横置きで、左端を1列目に。床まで落ちます。いちばん高い埋まったマスは1行目です。',
      '横置きで左端を5列目にすることはできません。右の端からはみ出すからです。',
      '2個目：5列目に縦置き。床まで落ちて1〜4行目を埋めます。',
      '3個目：6列目に縦置き。高さは4のままです。',
      '4個目：7列目に縦置き。これで1行目がすべて埋まりました。',
      '埋まった1行目が消え、上のマスが1行ずつ下がります。高さは3になります。',
      '5個目：横置きで1列目に。また1行目がそろって消え、高さは2になります。',
      'これは5個の置き方の一つにすぎません。各 n で最終の高さはどこまで低くできるでしょうか。下で試せます。'
    ]
  };
  var frames = [], b = empty(), n = 0;
  function add(board, mark, ghost, i) {
    frames.push({ caption: L.c[i], stats: [[L.n, String(n)], [L.h, String(height(board))]], board: board, mark: mark || [], ghost: ghost || null });
  }
  add(b, null, null, 0);
  var s = place(b, 'h', 0); b = s.after; n++; add(s.mid, [], null, 1);
  add(b, [], { o: 'h', x: 4 }, 2);
  s = place(b, 'v', 4); b = s.after; n++; add(s.mid, [], null, 3);
  s = place(b, 'v', 5); b = s.after; n++; add(s.mid, [], null, 4);
  s = place(b, 'v', 6); n++; add(s.mid, s.full, null, 5); b = s.after; add(b, [], null, 6);
  s = place(b, 'h', 0); b = s.after; n++; add(b, [], null, 7);
  add(b, [], null, 8);
  if (typeof module !== 'undefined') { module.exports.frames = frames; return; }

  var stage = document.createElement('div');
  stage.className = 'vw-stage tz-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var Wd = stage.clientWidth || 300, Ht = stage.clientHeight || 260;
    var cs = Math.floor(Math.min((Wd - 8) / 9, (Ht - 8) / (H + 4)));
    var g = document.createElement('div');
    g.className = 'tz-board';
    g.style.gridTemplateColumns = 'repeat(' + (W + 2) + ',' + cs + 'px)';
    g.style.gridAutoRows = cs + 'px';
    var gh = {};
    if (f.ghost) shape(f.ghost.o).forEach(function (c) { gh[(3 - c[1]) + ',' + (f.ghost.x + c[0])] = 1; });
    for (var r = 0; r < 4; r++) for (var c = 0; c < W + 2; c++) {
      var d = document.createElement('div');
      d.className = 'tz-cell tz-sky' + (gh[r + ',' + c] ? (c >= W ? ' dm-tz-bad' : ' tz-ghost') : '');
      g.appendChild(d);
    }
    for (r = H - 1; r >= 0; r--) for (c = 0; c < W + 2; c++) {
      var e = document.createElement('div');
      if (c >= W) { e.className = 'tz-cell tz-sky'; g.appendChild(e); continue; }
      var v = f.board[r][c];
      e.className = 'tz-cell' + (v ? ' tz-fill' : '') + (v === 2 ? ' dm-tz-new' : '') + (f.mark.indexOf(r) >= 0 ? ' dm-tz-full' : '') + (r === H - 1 ? ' tz-top' : '');
      g.appendChild(e);
    }
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
