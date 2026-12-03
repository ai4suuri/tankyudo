// Viewer: random walk on an X×Y×Z grid of rooms. Layers (z) drawn side by side.
// Core pure functions: neighbors(), step(). Checked against check.py (same neighbor rule).
(function () {
  var root = document.getElementById('random-walk-cave-cover-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = en ? {
    t: 'Time', v: 'Visited', step: 'Step', run: 'Run', stop: 'Stop', reset: 'Reset',
    hint: 'Each second the robot (●) moves to a random face-neighbor. Layers z=0,1,… are shown side by side.',
    size: 'Size', done: 'all visited'
  } : {
    t: '時刻', v: '訪問済み', step: '1秒進める', run: '再生', stop: '止める', reset: '最初から',
    hint: 'ロボット（●）は毎秒、面で接するとなりの部屋へでたらめに移ります。高さ z=0,1,… の層を横に並べています。',
    size: '大きさ', done: '全部屋訪問'
  };

  function neighbors(X, Y, Z, p) {
    var out = [], d = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    for (var i = 0; i < 6; i++) {
      var x = p[0] + d[i][0], y = p[1] + d[i][1], z = p[2] + d[i][2];
      if (x >= 0 && x < X && y >= 0 && y < Y && z >= 0 && z < Z) out.push([x, y, z]);
    }
    return out;
  }
  function key(p) { return p.join(','); }

  var S = { X: 4, Y: 4, Z: 1 };
  var pos, seen, t, timer = null, doneAt = null;
  function reset() { pos = [0,0,0]; seen = {}; seen[key(pos)] = 1; t = 0; doneAt = null; }
  function total() { return S.X * S.Y * S.Z; }
  function count() { return Object.keys(seen).length; }
  function step() {
    var n = neighbors(S.X, S.Y, S.Z, pos);
    if (!n.length) return;
    pos = n[Math.floor(Math.random() * n.length)];
    t++; seen[key(pos)] = 1;
    if (doneAt === null && count() === total()) doneAt = t;
  }

  root.innerHTML = '';
  var stats = el('div', 'vw-stats rwc-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage rwc-stage');
  var cv = document.createElement('canvas'); stage.appendChild(cv);
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  ctr.appendChild(r1); ctr.appendChild(r2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);

  var bStep = btn(T.step, T.step, function () { step(); draw(); });
  var bRun = btn('', T.run, toggle); bRun.classList.add('vw-swap');
  var sRun = el('span', 'rwc-a'); sRun.textContent = T.run;
  var sStop = el('span', 'rwc-b'); sStop.textContent = T.stop;
  bRun.appendChild(sRun); bRun.appendChild(sStop);
  var bReset = btn(T.reset, T.reset, function () { stop(); reset(); draw(); });
  r1.appendChild(bStep); r1.appendChild(bRun); r1.appendChild(bReset);

  var lab = el('span', 'rwc-lab'); lab.textContent = T.size; r2.appendChild(lab);
  ['X', 'Y', 'Z'].forEach(function (k) {
    var g = el('span', 'rwc-grp');
    var v = el('span', 'rwc-val');
    var lim = { X: [1, 6], Y: [1, 6], Z: [1, 4] }[k];
    function upd() { v.textContent = k + '=' + S[k]; }
    g.appendChild(btn('−', k + ' −', function () { if (S[k] > lim[0]) { S[k]--; stop(); reset(); upd(); draw(); } }));
    g.appendChild(v);
    g.appendChild(btn('+', k + ' +', function () { if (S[k] < lim[1]) { S[k]++; stop(); reset(); upd(); draw(); } }));
    upd(); r2.appendChild(g);
  });

  function el(tag, c) { var e = document.createElement(tag); e.className = c; return e; }
  function btn(txt, label, f) {
    var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = txt;
    b.setAttribute('aria-label', label); b.addEventListener('click', f); return b;
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } bRun.classList.remove('rwc-on'); bRun.setAttribute('aria-label', T.run); }
  function toggle() {
    if (timer) { stop(); return; }
    bRun.classList.add('rwc-on'); bRun.setAttribute('aria-label', T.stop);
    timer = setInterval(function () { if (doneAt !== null) { stop(); return; } step(); draw(); }, 120);
  }

  function css(name, fb) { var v = getComputedStyle(root).getPropertyValue(name).trim(); return v || fb; }
  function draw() {
    stats.textContent = T.t + ' ' + t + '　' + T.v + ' ' + count() + ' / ' + total() + (doneAt !== null ? '　(' + T.done + ': ' + doneAt + ')' : '');
    var w = stage.clientWidth, h = stage.clientHeight, dpr = window.devicePixelRatio || 1;
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
    var gap = 14, cols = S.Z * S.X + (S.Z - 1) * 0.6;
    var cell = Math.min((w - 20) / cols, (h - 30) / S.Y, 48);
    var tw = cols * cell, ox = (w - tw) / 2, oy = (h - S.Y * cell) / 2 + 8;
    var fg = css('--md-default-fg-color', '#222'), acc = css('--md-accent-fg-color', '#e91e63'), cb = css('--md-code-bg-color', '#eee');
    c.font = '12px sans-serif'; c.textAlign = 'center';
    for (var z = 0; z < S.Z; z++) {
      var lx = ox + z * (S.X + 0.6) * cell;
      c.fillStyle = fg; c.fillText('z=' + z, lx + S.X * cell / 2, oy - 6);
      for (var x = 0; x < S.X; x++) for (var y = 0; y < S.Y; y++) {
        var px = lx + x * cell, py = oy + (S.Y - 1 - y) * cell;
        c.fillStyle = seen[x + ',' + y + ',' + z] ? '#3b6ea5' : cb;
        c.fillRect(px + 1, py + 1, cell - 2, cell - 2);
        if (pos[0] === x && pos[1] === y && pos[2] === z) {
          c.fillStyle = acc; c.beginPath(); c.arc(px + cell / 2, py + cell / 2, cell * 0.3, 0, 7); c.fill();
        }
      }
    }
    void gap;
  }
  reset();
  new ResizeObserver(draw).observe(stage);
  draw();
})();
