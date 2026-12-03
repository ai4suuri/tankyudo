// Matchstick row viewer. Core: pointColors(slots) -> {ok, colors}. Checked against check.py (see report).
(function () {
  var root = document.getElementById('matchstick-row-colors-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    n: 'n', c: 'colors', ok: 'state', found: 'sequences found',
    full: 'valid', bad: 'clash', part: 'filling',
    hint: 'Pick a stick in the tray, then a slot. Click a placed stick to flip it; in edit mode, click a tray stick to recolor it.',
    nm: 'n −', np: 'n +', cm: 'colors 2/3', clear: 'Take all back', reset: 'Forget found', edit: 'Edit sticks', play: 'Place sticks',
    slot: 'slot ', stick: 'stick ', empty: 'empty', tray: 'Tray', pts: 'Points'
  } : {
    n: 'n', c: '色数', ok: '状態', found: '見つけた列',
    full: '成立', bad: '色が合わない', part: '置いている途中',
    hint: '下の棒を選んでから置き場所を押します。置いた棒を押すと向きが変わります。編集中は下の棒を押すと色が変わります。',
    nm: 'n を減らす', np: 'n を増やす', cm: '色数 2/3', clear: '全部戻す', reset: '見つけた列を消す', edit: '棒を編集', play: '棒を置く',
    slot: '置き場所', stick: '棒', empty: '空', tray: '手もとの棒', pts: '点'
  };
  var COL = ['#d0342c', '#2f62c9', '#2e9a3e'];

  // pure: slots = array of [a,b] or null. returns {state:'part'|'bad'|'full', colors:[...] (0 = unknown)}
  function pointColors(slots) {
    var n = slots.length, pts = [], bad = false, i;
    for (i = 0; i <= n; i++) pts.push(0);
    for (i = 0; i < n; i++) {
      var s = slots[i]; if (!s) continue;
      [[i, s[0]], [i + 1, s[1]]].forEach(function (q) {
        if (pts[q[0]] && pts[q[0]] !== q[1]) bad = true; else pts[q[0]] = q[1];
      });
    }
    var full = slots.every(function (s) { return s; });
    return { state: bad ? 'bad' : (full ? 'full' : 'part'), colors: pts };
  }

  var n = 3, c = 2, edit = false, sticks, slots, sel = -1, found = {};
  function initSticks() {
    var base = [[1, 1], [1, 2], [1, 2], [2, 2], [1, 2], [1, 1]];
    sticks = base.slice(0, n).map(function (s) { return { a: s[0], b: s[1], at: -1 }; });
    slots = []; for (var i = 0; i < n; i++) slots.push(null);
    sel = -1; found = {};
  }
  initSticks();

  root.innerHTML = '';
  root.className += ' mrc-root';
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el('div', 'vw-stats mrc-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage mrc-stage');
  var hint = el('div', 'vw-hint mrc-hint', T.hint);
  var ctr = el('div', 'vw-controls');
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);
  function btn(label, fn) { var b = el('button', 'vw-btn', label); b.type = 'button'; b.setAttribute('aria-label', label); b.onclick = fn; return b; }
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  r1.appendChild(btn(T.nm, function () { if (n > 2) { n--; initSticks(); render(); } }));
  r1.appendChild(btn(T.np, function () { if (n < 6) { n++; initSticks(); render(); } }));
  r1.appendChild(btn(T.cm, function () { c = c === 2 ? 3 : 2; sticks.forEach(function (s) { if (s.a > c) s.a = 1; if (s.b > c) s.b = 1; }); clearAll(); found = {}; render(); }));
  var sw = btn('', function () { edit = !edit; if (edit) clearAll(); sw.classList.toggle('mrc-on', edit); render(); });
  sw.className = 'vw-btn vw-swap'; sw.innerHTML = '<span>' + T.edit + '</span><span>' + T.play + '</span>';
  r2.appendChild(sw);
  r2.appendChild(btn(T.clear, function () { clearAll(); render(); }));
  r2.appendChild(btn(T.reset, function () { found = {}; render(); }));
  ctr.appendChild(r1); ctr.appendChild(r2);

  function clearAll() { sticks.forEach(function (s) { s.at = -1; }); for (var i = 0; i < n; i++) slots[i] = null; sel = -1; }
  var pairs = function () { var p = []; for (var a = 1; a <= c; a++) for (var b = a; b <= c; b++) p.push([a, b]); return p; };

  function stickEl(a, b, label) {
    var s = el('span', 'mrc-stick');
    var x = el('span', 'mrc-end'); x.style.background = COL[a - 1];
    var y = el('span', 'mrc-end'); y.style.background = COL[b - 1];
    s.appendChild(x); s.appendChild(el('span', 'mrc-wood')); s.appendChild(y);
    return s;
  }

  function render() {
    sw.querySelector('span').style.visibility = edit ? 'hidden' : 'visible';
    sw.querySelectorAll('span')[1].style.visibility = edit ? 'visible' : 'hidden';
    var pc = pointColors(slots.map(function (k) { return k == null ? null : (sticks[k].flip ? [sticks[k].b, sticks[k].a] : [sticks[k].a, sticks[k].b]); }));
    if (pc.state === 'full') found[pc.colors.join(',')] = 1;
    stats.textContent = T.n + ' ' + n + ' ・ ' + T.c + ' ' + c + ' ・ ' + T.ok + ': ' + T[pc.state] + ' ・ ' + T.found + ' ' + Object.keys(found).length;
    stage.innerHTML = '';
    var row = el('div', 'mrc-row');
    for (var i = 0; i <= n; i++) {
      var p = el('span', 'mrc-pt'); var col = pc.colors[i];
      if (col) p.style.background = COL[col - 1];
      p.setAttribute('aria-label', T.pts + (i + 1) + ': ' + (col || '-'));
      row.appendChild(p);
      if (i < n) (function (i) {
        var k = slots[i], b = el('button', 'mrc-slot'); b.type = 'button';
        if (k != null) {
          var s = sticks[k], o = s.flip ? [s.b, s.a] : [s.a, s.b];
          b.appendChild(stickEl(o[0], o[1]));
          b.setAttribute('aria-label', T.slot + (i + 1) + ': ' + o[0] + '-' + o[1]);
        } else b.setAttribute('aria-label', T.slot + (i + 1) + ': ' + T.empty);
        b.onclick = function () {
          if (edit) return;
          if (sel >= 0 && slots[i] == null) { slots[i] = sel; sticks[sel].at = i; sel = -1; }
          else if (slots[i] != null) { sticks[slots[i]].flip = !sticks[slots[i]].flip; }
          render();
        };
        row.appendChild(b);
      })(i);
    }
    stage.appendChild(row);
    stage.appendChild(el('div', 'mrc-label', T.tray));
    var tray = el('div', 'mrc-tray');
    sticks.forEach(function (s, k) {
      var b = el('button', 'mrc-tbtn' + (sel === k ? ' mrc-sel' : '')); b.type = 'button';
      b.setAttribute('aria-label', T.stick + (k + 1) + ': ' + s.a + '-' + s.b);
      if (s.at >= 0) { b.disabled = true; b.classList.add('mrc-used'); }
      b.appendChild(stickEl(s.a, s.b));
      b.onclick = function () {
        if (edit) { var P = pairs(), j = 0; for (var t = 0; t < P.length; t++) if (P[t][0] === s.a && P[t][1] === s.b) j = t; var q = P[(j + 1) % P.length]; s.a = q[0]; s.b = q[1]; found = {}; }
        else sel = sel === k ? -1 : k;
        render();
      };
      tray.appendChild(b);
    });
    stage.appendChild(tray);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
