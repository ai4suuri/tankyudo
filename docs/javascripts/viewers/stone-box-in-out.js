(function () {
  var root = document.getElementById('stone-box-in-out-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    stones: 'Stones', moves: 'Moves', seen: 'Values seen',
    hint: 'Pick a, b, c, d, then put in or take out stones. Marked cells on the line are counts you have reached.',
    put: 'Put in', take: 'Take out', undo: 'Undo', reset: 'Reset',
    noTake: 'Not enough stones to take ', ok: 'Pick a, b, c, d, then put in or take out stones. Marked cells are counts you have reached.'
  } : {
    stones: '石', moves: '手数', seen: '到達した値の数',
    hint: 'a, b, c, d を選び、石を入れたり取ったりします。数直線の印は、これまでに到達した個数です。',
    put: '入れる', take: '取る', undo: '戻す', reset: '最初から',
    noTake: '石が足りないので取れません：', ok: 'a, b, c, d を選び、石を入れたり取ったりします。数直線の印は、これまでに到達した個数です。'
  };
  var MAXV = 30;
  // pure core
  function canTake(n, j) { return n >= j; }
  function step(n, op, k) { return op === 'in' ? n + k : (canTake(n, k) ? n - k : null); }

  var p = { a: 2, b: 2, c: 3, d: 3 }, hist = [0], seen = {0: true};
  root.innerHTML = '';
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage sbx-stage'); var cv = document.createElement('canvas'); stage.appendChild(cv);
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);

  var rowP = el('div', 'vw-row');
  ['a', 'b', 'c', 'd'].forEach(function (k) {
    var lab = el('label', 'sbx-lab'); lab.textContent = k + ' ';
    var s = document.createElement('select'); s.setAttribute('aria-label', k);
    for (var v = 1; v <= 6; v++) { var o = document.createElement('option'); o.value = v; o.textContent = v; s.appendChild(o); }
    s.value = p[k];
    s.onchange = function () {
      p[k] = +s.value;
      if (p.a > p.b) { if (k === 'a') p.b = p.a; else p.a = p.b; }
      if (p.c > p.d) { if (k === 'c') p.d = p.c; else p.c = p.d; }
      sync(); resetAll();
    };
    lab.appendChild(s); rowP.appendChild(lab); p['_' + k] = s;
  });
  var rowI = el('div', 'vw-row'), rowD = el('div', 'vw-row'), rowU = el('div', 'vw-row');
  ctr.appendChild(rowP); ctr.appendChild(rowI); ctr.appendChild(rowD); ctr.appendChild(rowU);
  btn(rowU, T.undo, function () { if (hist.length > 1) { hist.pop(); render(); } });
  btn(rowU, T.reset, resetAll);

  function sync() { ['a', 'b', 'c', 'd'].forEach(function (k) { p['_' + k].value = p[k]; }); buildOps(); }
  function buildOps() {
    rowI.innerHTML = ''; rowD.innerHTML = '';
    for (var i = p.a; i <= p.b; i++) (function (i) { btn(rowI, T.put + ' +' + i, function () { go('in', i); }); })(i);
    for (var j = p.c; j <= p.d; j++) (function (j) { btn(rowD, T.take + ' −' + j, function () { go('out', j); }); })(j);
  }
  function go(op, k) {
    var n = hist[hist.length - 1], m = step(n, op, k);
    if (m === null) { hint.textContent = T.noTake + k; return; }
    hint.textContent = T.ok; hist.push(m); seen[m] = true; render();
  }
  function resetAll() { hist = [0]; seen = {0: true}; hint.textContent = T.ok; render(); }
  function render() {
    var n = hist[hist.length - 1], cnt = Object.keys(seen).length;
    stats.textContent = T.stones + ': ' + n + '　' + T.moves + ': ' + (hist.length - 1) + '　' + T.seen + ': ' + cnt;
    draw();
  }
  function draw() {
    var w = stage.clientWidth || 400, h = stage.clientHeight || 200, dpr = window.devicePixelRatio || 1;
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#1e2430'; g.fillRect(0, 0, w, h);
    var n = hist[hist.length - 1];
    // box with stones
    var bw = Math.min(w * 0.5, 220), bx = (w - bw) / 2, by = 10, bh = h * 0.5;
    g.strokeStyle = '#c9b48a'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.lineTo(bx + bw, by); g.stroke();
    var r = Math.max(3, Math.min(8, bw / 30)), per = Math.floor((bw - 6) / (2 * r + 2));
    var shown = Math.min(n, per * Math.floor((bh - 6) / (2 * r + 2)));
    g.fillStyle = '#9aa4b1';
    for (var s = 0; s < shown; s++) {
      var cx = bx + 4 + r + (s % per) * (2 * r + 2), cy = by + bh - 4 - r - Math.floor(s / per) * (2 * r + 2);
      g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
    }
    g.fillStyle = '#fff'; g.font = '14px sans-serif'; g.textAlign = 'center';
    g.fillText(String(n), w / 2, by + bh + 18);
    // number line 0..30
    var lw = w - 20, cell = lw / (MAXV + 1), ly = h * 0.5 + 36, ch = Math.min(22, h - ly - 16);
    g.font = Math.max(8, Math.min(11, cell * 0.7)) + 'px sans-serif';
    for (var v = 0; v <= MAXV; v++) {
      var x = 10 + v * cell;
      g.fillStyle = seen[v] ? (v === n ? '#f0a040' : '#4f8fd8') : '#2c3442';
      g.fillRect(x + 1, ly, cell - 2, ch);
      if (v % 5 === 0) { g.fillStyle = '#ccc'; g.fillText(String(v), x + cell / 2, ly + ch + 12); }
    }
  }
  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function btn(row, label, f) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = f; row.appendChild(b); return b; }
  if (window.ResizeObserver) new ResizeObserver(draw).observe(stage);
  buildOps(); render();
})();
