(function () {
  'use strict';
  // ---- pure core ----
  function arrangements(m) {
    var out = [];
    function rec(rest, acc) {
      if (!rest.length) { out.push(acc.slice()); return; }
      var a = rest[0];
      for (var i = 1; i < rest.length; i++) {
        var nr = rest.slice(1, i).concat(rest.slice(i + 1));
        acc.push([a, rest[i]]); rec(nr, acc); acc.pop();
      }
    }
    var r = []; for (var i = 0; i < 2 * m; i++) r.push(i);
    rec(r, []);
    return out; // each: list of [start,end], sorted by start
  }
  function adjacency(iv) {
    return iv.map(function (a) { return iv.map(function (b) { return !(a[1] < b[0] || b[1] < a[0]); }); });
  }
  // bugs: array of house indices (location of each bug)
  function identifiable(iv, bugs) {
    var m = iv.length, k = bugs.length, adj = adjacency(iv);
    if (k === 0) return false;
    if ((1 << k) - 1 < m) return false;
    var sig = [];
    for (var v = 0; v < m; v++) {
      var mask = 0;
      for (var b = 0; b < k; b++) if (adj[v][bugs[b]]) mask |= 1 << b;
      var L = [];
      for (var s = mask; s > 0; s = (s - 1) & mask) L.push(s);
      sig.push(L);
    }
    var own = {};
    function aug(v, seen) {
      for (var i = 0; i < sig[v].length; i++) {
        var s = sig[v][i];
        if (seen[s]) continue; seen[s] = 1;
        if (own[s] === undefined || aug(own[s], seen)) { own[s] = v; return true; }
      }
      return false;
    }
    for (var v2 = 0; v2 < m; v2++) if (!aug(v2, {})) return false;
    return true;
  }
  var core = { arrangements: arrangements, adjacency: adjacency, identifiable: identifiable };
  if (typeof document === 'undefined') { if (typeof module !== 'undefined') module.exports = core; return; }
  window.bhCore = core;

  var root = document.getElementById('berlin-safe-house-distribution-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var T = ja ? {
    arr: '並べ方', bugs: '盗聴器', judge: '判定', ok: '識別できる', ng: '識別できない',
    hint: '家を選んで「置く」で盗聴器を置きます。選んだ家と重なる家が明るくなります（そこだけ聞けます）。',
    houses: '軒数', prev: '前の並べ方', next: '次の並べ方', add: '置く', del: '外す', clear: '全部外す',
    house: '家', fewer: '軒数を減らす', more: '軒数を増やす'
  } : {
    arr: 'Layout', bugs: 'Bugs', judge: 'Status', ok: 'identifiable', ng: 'not identifiable',
    hint: 'Select a house and press Place to plant a bug. Houses overlapping it light up (only those can be heard).',
    houses: 'Houses', prev: 'Previous layout', next: 'Next layout', add: 'Place', del: 'Remove', clear: 'Clear',
    house: 'House', fewer: 'Fewer houses', more: 'More houses'
  };
  var NAMES = 'ABCDEF';
  var st = { m: 3, idx: 0, list: arrangements(3), cnt: [0, 0, 0], sel: 0 };

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function btn(txt, label, fn) { var b = el('button', 'vw-btn', txt); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }

  root.classList.add('bh-viewer');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage bh-stage');
  var hint = el('div', 'vw-hint', T.hint);
  var controls = el('div', 'vw-controls');
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  var mLab = el('span', 'bh-lab');
  r1.appendChild(el('span', 'bh-lab', T.houses));
  r1.appendChild(btn('−', T.fewer, function () { setM(st.m - 1); }));
  r1.appendChild(mLab);
  r1.appendChild(btn('+', T.more, function () { setM(st.m + 1); }));
  r1.appendChild(btn('◀', T.prev, function () { setIdx(st.idx - 1); }));
  r1.appendChild(btn('▶', T.next, function () { setIdx(st.idx + 1); }));
  r2.appendChild(btn(T.add, T.add, function () { if (total() < 12) { st.cnt[st.sel]++; render(); } }));
  r2.appendChild(btn(T.del, T.del, function () { if (st.cnt[st.sel] > 0) { st.cnt[st.sel]--; render(); } }));
  r2.appendChild(btn(T.clear, T.clear, function () { st.cnt = st.cnt.map(function () { return 0; }); render(); }));
  controls.appendChild(r1); controls.appendChild(r2);
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(controls);

  function total() { return st.cnt.reduce(function (a, b) { return a + b; }, 0); }
  function setM(m) {
    if (m < 2 || m > 6) return;
    st.m = m; st.list = arrangements(m); st.idx = 0; st.sel = 0;
    st.cnt = []; for (var i = 0; i < m; i++) st.cnt.push(0);
    render();
  }
  function setIdx(i) {
    var N = st.list.length; st.idx = (i + N) % N;
    st.cnt = st.cnt.map(function () { return 0; }); render();
  }
  function render() {
    var iv = st.list[st.idx], m = st.m, adj = adjacency(iv);
    var bugs = []; st.cnt.forEach(function (c, h) { for (var j = 0; j < c; j++) bugs.push(h); });
    var ok = identifiable(iv, bugs);
    stats.textContent = T.arr + ' ' + (st.idx + 1) + '/' + st.list.length + '　' + T.bugs + ' ' + bugs.length + '　' + T.judge + ': ' + (ok ? T.ok : T.ng);
    mLab.textContent = String(m);
    stage.innerHTML = '';
    var W = stage.clientWidth || 400, H = stage.clientHeight || 260;
    var pad = 30, rowH = H / 6, unit = (W - 2 * pad) / (2 * m - 1);
    for (var p = 0; p < 2 * m; p++) {
      var tick = el('div', 'bh-tick'); tick.style.left = (pad + p * unit) + 'px'; stage.appendChild(tick);
    }
    iv.forEach(function (I, h) {
      var d = el('div', 'bh-house');
      if (h === st.sel) d.classList.add('bh-sel');
      else if (adj[st.sel][h]) d.classList.add('bh-near');
      d.style.left = (pad + I[0] * unit) + 'px';
      d.style.width = ((I[1] - I[0]) * unit) + 'px';
      d.style.top = (h * rowH + rowH * 0.15) + 'px';
      d.style.height = (rowH * 0.7) + 'px';
      d.tabIndex = 0; d.setAttribute('role', 'button');
      d.setAttribute('aria-label', T.house + ' ' + NAMES[h] + ' (' + T.bugs + ' ' + st.cnt[h] + ')');
      d.setAttribute('aria-pressed', h === st.sel ? 'true' : 'false');
      var nm = el('span', 'bh-name', NAMES[h]); d.appendChild(nm);
      for (var j = 0; j < st.cnt[h]; j++) d.appendChild(el('span', 'bh-bug', ''));
      d.addEventListener('click', function () { st.sel = h; render(); });
      d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); st.sel = h; render(); } });
      stage.appendChild(d);
    });
  }
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
