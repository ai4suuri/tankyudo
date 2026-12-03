// Viewer: holiday-meeting-schedule. Click a cell to make that pair meet on that day.
// Core check (longestGap / windowsOk) cross-checked against verify2.py rule:
// a window of F consecutive days must contain a meeting <=> no run of >= F days without one.
(function () {
  var root = document.getElementById('holiday-meeting-schedule-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    tri: 'Triangle', path: 'Line A–B–C', clear: 'Clear', shape: 'Shape',
    day: 'Day', hol: 'H', ok: 'kept', ng: 'broken', longest: 'longest gap',
    hint: 'Click a cell: that pair meets that day. One meeting per person per day; grey columns are holidays.',
    k: 'k', F: 'F', minus: 'decrease', plus: 'increase',
    cell: function (p, d) { return p + ', day ' + d; }
  } : {
    tri: '三角形', path: '一列 A–B–C', clear: '消す', shape: '形',
    day: '日', hol: '休', ok: '守れている', ng: '破れている', longest: '最長の空き',
    hint: 'マスを押すとその日にその組が会います。1日に1人1組まで。灰色の列は休日です。',
    k: 'k', F: 'F', minus: '減らす', plus: '増やす',
    cell: function (p, d) { return p + '、' + d + '日目'; }
  };
  var N = 18;
  var SH = { tri: [['A', 'B'], ['B', 'C'], ['A', 'C']], path: [['A', 'B'], ['B', 'C']] };
  var st = { shape: 'tri', k: 3, F: 5, meet: [] }; // meet[d] = pair index or -1

  function reset() { st.meet = []; for (var d = 0; d < N; d++) st.meet.push(-1); }
  function isHol(d, k) { return (d + 1) % k === 0; }
  // pure: longest run of days (within 1..n) without pair e meeting
  function longestGap(meet, e) {
    var best = 0, run = 0;
    for (var d = 0; d < meet.length; d++) { if (meet[d] === e) run = 0; else { run++; if (run > best) best = run; } }
    return best;
  }
  function windowsOk(meet, e, F) { return longestGap(meet, e) < F; }

  root.classList.add('hm-root');
  root.innerHTML = '';
  var stats = el('div', 'vw-stats hm-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage hm-stage');
  var hint = el('div', 'vw-hint hm-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);

  function el(t, c) { var x = document.createElement(t); if (c) x.className = c; return x; }
  function btn(txt, label, fn) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', label); b.onclick = fn; return b; }

  var row1 = el('div', 'vw-row');
  var shapeBtn = el('button', 'vw-btn vw-swap'); shapeBtn.type = 'button';
  var s1 = el('span'); s1.textContent = T.tri; var s2 = el('span'); s2.textContent = T.path;
  shapeBtn.appendChild(s1); shapeBtn.appendChild(s2);
  shapeBtn.onclick = function () { st.shape = st.shape === 'tri' ? 'path' : 'tri'; reset(); render(); };
  row1.appendChild(shapeBtn);
  row1.appendChild(btn(T.clear, T.clear, function () { reset(); render(); }));
  var row2 = el('div', 'vw-row');
  var kv = el('span', 'hm-val'), fv = el('span', 'hm-val');
  row2.appendChild(btn('k −', 'k ' + T.minus, function () { if (st.k > 2) { st.k--; clean(); render(); } }));
  row2.appendChild(kv);
  row2.appendChild(btn('k +', 'k ' + T.plus, function () { if (st.k < 9) { st.k++; clean(); render(); } }));
  row2.appendChild(btn('F −', 'F ' + T.minus, function () { if (st.F > 1) { st.F--; render(); } }));
  row2.appendChild(fv);
  row2.appendChild(btn('F +', 'F ' + T.plus, function () { if (st.F < 12) { st.F++; render(); } }));
  ctr.appendChild(row1); ctr.appendChild(row2);

  function clean() { for (var d = 0; d < N; d++) if (isHol(d, st.k)) st.meet[d] = -1; }

  var grid = el('div', 'hm-grid'); stage.appendChild(grid);
  function render() {
    var pairs = SH[st.shape];
    s1.style.visibility = st.shape === 'tri' ? 'visible' : 'hidden';
    s2.style.visibility = st.shape === 'tri' ? 'hidden' : 'visible';
    shapeBtn.setAttribute('aria-label', T.shape + ': ' + (st.shape === 'tri' ? T.tri : T.path));
    kv.textContent = 'k=' + st.k; fv.textContent = 'F=' + st.F;
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = 'var(--hm-lab) repeat(' + N + ', var(--hm-cell))';
    grid.appendChild(el('div', 'hm-lab'));
    for (var d = 0; d < N; d++) {
      var h = el('div', 'hm-head' + (isHol(d, st.k) ? ' hm-holh' : ''));
      h.textContent = isHol(d, st.k) ? T.hol : String(d + 1); grid.appendChild(h);
    }
    var parts = [];
    pairs.forEach(function (p, e) {
      var g = longestGap(st.meet, e), ok = windowsOk(st.meet, e, st.F);
      var lab = el('div', 'hm-lab' + (ok ? '' : ' hm-bad')); lab.textContent = p.join(''); grid.appendChild(lab);
      parts.push(p.join('') + (ok ? ' ✓' : ' ✗') + g);
      for (var d = 0; d < N; d++) {
        var c = el('button', 'hm-cell'); c.type = 'button';
        var hol = isHol(d, st.k);
        if (hol) { c.classList.add('hm-hol'); c.disabled = true; }
        if (st.meet[d] === e) c.classList.add('hm-on');
        c.setAttribute('aria-label', T.cell(p.join(''), d + 1));
        c.setAttribute('aria-pressed', st.meet[d] === e ? 'true' : 'false');
        (function (d, e) { c.onclick = function () { st.meet[d] = st.meet[d] === e ? -1 : e; render(); var b = grid.querySelector('[data-k="' + d + '-' + e + '"]'); if (b) b.focus(); }; })(d, e);
        c.setAttribute('data-k', d + '-' + e);
        grid.appendChild(c);
      }
    });
    var all = pairs.every(function (p, e) { return windowsOk(st.meet, e, st.F); });
    stats.textContent = 'k=' + st.k + ' F=' + st.F + ' · ' + (all ? T.ok : T.ng) + ' · ' + T.longest + ': ' + parts.join(' ');
  }
  function fit() {
    var w = stage.clientWidth || 400;
    var lab = 30, cell = Math.max(14, Math.min(28, Math.floor((w - lab - 4) / N)));
    root.style.setProperty('--hm-cell', cell + 'px'); root.style.setProperty('--hm-lab', lab + 'px');
  }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
  reset(); fit(); render();
})();
