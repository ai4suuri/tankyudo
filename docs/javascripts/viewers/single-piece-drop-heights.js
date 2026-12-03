(function () {
  var ID = 'single-piece-drop-heights';
  var root = document.getElementById(ID + '-viewer');
  if (!root) return;
  var H = 8;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    n: 'pieces', h: 'height', st: 'state', ok: 'playing', lost: 'would lose',
    I: 'I piece', O: 'O piece', hor: 'horizontal', ver: 'vertical', w: 'width',
    left: 'move left', right: 'move right', drop: 'Drop', undo: 'Undo', reset: 'Reset',
    hint: 'Choose a column and drop. Full rows vanish. A piece sticking out of the top loses.',
    over: 'That piece would stick out of the top: it loses, so it was not placed.',
    noH: 'Horizontal I needs width at least 4.', col: 'column'
  } : {
    n: '置いた数', h: '高さ', st: '状態', ok: '続行中', lost: '負けになる',
    I: 'I字', O: 'O字', hor: '横置き', ver: '縦置き', w: '幅',
    left: '左へ', right: '右へ', drop: '落とす', undo: '1手戻す', reset: 'はじめから',
    hint: '列を選んで落とします。そろった行は消えます。上端からはみ出すと負けです。',
    over: 'その置き方は上端からはみ出して負けになるので、置きませんでした。',
    noH: 'I字の横置きは幅4以上のときだけ選べます。', col: '列'
  };

  // ---- pure core ----
  function shape(p, o) {
    if (p === 'O') return [[0,0],[1,0],[0,1],[1,1]];
    return o === 'h' ? [[0,0],[1,0],[2,0],[3,0]] : [[0,0],[0,1],[0,2],[0,3]];
  }
  function drop(b, sh, x, w) { // b: array of rows (bottom first) of 0/1 arrays
    var y = H;
    for (;;) {
      var ny = y - 1, hit = ny < 0;
      if (!hit) for (var i = 0; i < sh.length; i++) {
        var r = ny + sh[i][1];
        if (r < H && b[r][x + sh[i][0]]) { hit = true; break; }
      }
      if (hit) break;
      y = ny;
    }
    for (var k = 0; k < sh.length; k++) if (y + sh[k][1] >= H) return null;
    var nb = b.map(function (r) { return r.slice(); });
    sh.forEach(function (c) { nb[y + c[1]][x + c[0]] = 1; });
    nb = nb.filter(function (r) { return r.indexOf(0) >= 0; });
    while (nb.length < H) nb.push(new Array(w).fill(0));
    return nb;
  }
  function height(b) { var h = 0; b.forEach(function (r, i) { if (r.indexOf(1) >= 0) h = i + 1; }); return h; }
  function empty(w) { var b = []; for (var i = 0; i < H; i++) b.push(new Array(w).fill(0)); return b; }

  // ---- state ----
  var S = { w: 5, p: 'I', o: 'v', x: 0, hist: [], b: empty(5), msg: '' };
  function pw() { var sh = shape(S.p, S.o); return Math.max.apply(null, sh.map(function (c) { return c[0]; })) + 1; }

  // ---- DOM ----
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('tz-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage tz-stage');
  var hint = el('div', 'vw-hint');
  var ctr = el('div', 'vw-controls');
  root.append(stats, stage, hint, ctr);
  function btn(txt, lab, fn) { var b = el('button', 'vw-btn', txt); b.type = 'button'; b.setAttribute('aria-label', lab); b.onclick = fn; return b; }
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row'), r3 = el('div', 'vw-row');
  var bI = btn(T.I, T.I, function () { S.p = 'I'; fix(); });
  var bO = btn(T.O, T.O, function () { S.p = 'O'; fix(); });
  var wLab = el('span', 'tz-lab');
  var bWm = btn('−', T.w + ' −', function () { if (S.w > 2) setW(S.w - 1); });
  var bWp = btn('+', T.w + ' +', function () { if (S.w < 8) setW(S.w + 1); });
  r1.append(bI, bO, bWm, wLab, bWp);
  var bRot = el('button', 'vw-btn vw-swap'); bRot.type = 'button';
  var sA = el('span', '', T.hor), sB = el('span', '', T.ver); bRot.append(sA, sB);
  bRot.onclick = function () { if (S.p !== 'I') return; if (S.o === 'v' && S.w < 4) { S.msg = T.noH; render(); return; } S.o = S.o === 'v' ? 'h' : 'v'; fix(); };
  var bL = btn('◀', T.left, function () { S.x = Math.max(0, S.x - 1); render(); });
  var bR = btn('▶', T.right, function () { S.x = Math.min(S.w - pw(), S.x + 1); render(); });
  var bD = btn(T.drop, T.drop, function () {
    var nb = drop(S.b, shape(S.p, S.o), S.x, S.w);
    if (!nb) { S.msg = T.over; render(); return; }
    S.hist.push(S.b); S.b = nb; S.msg = ''; render();
  });
  r2.append(bRot, bL, bR, bD);
  r3.append(btn(T.undo, T.undo, function () { if (S.hist.length) { S.b = S.hist.pop(); S.msg = ''; render(); } }),
            btn(T.reset, T.reset, function () { S.hist = []; S.b = empty(S.w); S.msg = ''; render(); }));
  ctr.append(r1, r2, r3);
  function setW(w) { S.w = w; S.hist = []; S.b = empty(w); S.msg = ''; fix(); }
  function fix() { if (S.p === 'I' && S.o === 'h' && S.w < 4) S.o = 'v'; S.x = Math.min(S.x, S.w - pw()); if (S.x < 0) S.x = 0; render(); }

  function render() {
    var h = height(S.b);
    stats.textContent = T.n + ': ' + S.hist.length + ' ／ ' + T.h + ': ' + h;
    hint.textContent = S.msg || T.hint;
    wLab.textContent = T.w + ' ' + S.w;
    bI.setAttribute('aria-pressed', S.p === 'I'); bO.setAttribute('aria-pressed', S.p === 'O');
    sA.style.visibility = S.o === 'h' ? 'visible' : 'hidden'; sB.style.visibility = S.o === 'h' ? 'hidden' : 'visible';
    bRot.setAttribute('aria-label', S.o === 'h' ? T.hor : T.ver);
    bRot.disabled = S.p !== 'I';
    draw();
  }
  function draw() {
    stage.innerHTML = '';
    var W = stage.clientWidth || 300, Ht = stage.clientHeight || 260;
    var cs = Math.floor(Math.min((W - 8) / 8, (Ht - 8) / (H + 4)));
    var grid = el('div', 'tz-board');
    grid.style.gridTemplateColumns = 'repeat(' + S.w + ',' + cs + 'px)';
    grid.style.gridAutoRows = cs + 'px';
    var sh = shape(S.p, S.o), gh = {};
    sh.forEach(function (c) { gh[(3 - c[1]) + ',' + (S.x + c[0])] = 1; });
    for (var r = 0; r < 4; r++) for (var c = 0; c < S.w; c++) grid.appendChild(el('div', 'tz-cell tz-sky' + (gh[r + ',' + c] ? ' tz-ghost' : '')));
    for (r = H - 1; r >= 0; r--) for (c = 0; c < S.w; c++) {
      var d = el('div', 'tz-cell' + (S.b[r][c] ? ' tz-fill' : ''));
      if (r === H - 1) d.classList.add('tz-top');
      grid.appendChild(d);
    }
    stage.appendChild(grid);
  }
  new ResizeObserver(draw).observe(stage);
  render();
})();
