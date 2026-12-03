// Viewer: connected-bank crossing game. Pure core: isConnected, isLegal, legalMoves.
// Checked against verify.py (python): legal-move sets agree on paths/cycles/grids/stars (see report).
(function () {
  var root = document.getElementById('ferry-connected-game-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    turn: 'Turn', left: 'Left', right: 'Right', legal: 'Legal moves',
    A: 'A', B: 'B', graph: 'Graph', size: 'Size', reset: 'Reset', undo: 'Undo',
    names: { path: 'Row', cycle: 'Ring', complete: 'All know all', star: 'Star', grid: 'Grid 2×n' },
    hint0: 'Click a person on the left bank (white) to move them to the right bank.',
    bad: 'Not allowed: a bank would split apart.',
    ok: 'Moved. Same-bank lines are solid.',
    over: function (p, q) { return p + ' has no legal move. ' + q + ' wins this game.'; },
    vl: function (i, s) { return 'Person ' + (i + 1) + ', ' + (s ? 'right bank' : 'left bank'); }
  } : {
    turn: '手番', left: '左岸', right: '右岸', legal: '動かせる人',
    A: 'A', B: 'B', graph: '図', size: '大きさ', reset: '最初から', undo: '1手戻す',
    names: { path: '一列', cycle: '輪', complete: '全員知り合い', star: '星形', grid: '格子 2×n' },
    hint0: '左岸の人（白）を押すと右岸へ移します。',
    bad: 'できません：どちらかの岸が分かれてしまいます。',
    ok: '移しました。同じ岸どうしの線を実線で描きます。',
    over: function (p, q) { return p + 'は動かせる人がいません。この対戦は' + q + 'の勝ちです。'; },
    vl: function (i, s) { return (i + 1) + '番の人、' + (s ? '右岸' : '左岸'); }
  };

  // ---- pure core ----
  function isConnected(set, adj) {
    var vs = []; for (var k in set) if (set[k]) vs.push(+k);
    if (vs.length <= 1) return true;
    var seen = {}; seen[vs[0]] = 1; var st = [vs[0]], c = 1;
    while (st.length) { var v = st.pop(); adj[v].forEach(function (w) { if (set[w] && !seen[w]) { seen[w] = 1; c++; st.push(w); } }); }
    return c === vs.length;
  }
  function isLegal(n, adj, right, v) {
    if (right[v]) return false;
    var L = {}, R = {};
    for (var i = 0; i < n; i++) { var r = right[i] || i === v; if (r) R[i] = 1; else L[i] = 1; }
    return isConnected(L, adj) && isConnected(R, adj);
  }
  function legalCount(n, adj, right) { var c = 0; for (var i = 0; i < n; i++) if (isLegal(n, adj, right, i)) c++; return c; }

  function build(kind, m) {
    var pos = [], E = [], n, i;
    if (kind === 'path') { n = m; for (i = 0; i < n; i++) { pos.push([n === 1 ? .5 : i / (n - 1), .5]); if (i) E.push([i - 1, i]); } }
    else if (kind === 'cycle' || kind === 'complete') {
      n = m; for (i = 0; i < n; i++) { var a = -Math.PI / 2 + 2 * Math.PI * i / n; pos.push([.5 + .5 * Math.cos(a), .5 + .5 * Math.sin(a)]); }
      if (kind === 'cycle') for (i = 0; i < n; i++) E.push([i, (i + 1) % n]);
      else for (i = 0; i < n; i++) for (var j = i + 1; j < n; j++) E.push([i, j]);
    } else if (kind === 'star') {
      n = m + 1; pos.push([.5, .5]);
      for (i = 0; i < m; i++) { var b = -Math.PI / 2 + 2 * Math.PI * i / m; pos.push([.5 + .5 * Math.cos(b), .5 + .5 * Math.sin(b)]); E.push([0, i + 1]); }
    } else {
      n = 2 * m; for (var r = 0; r < 2; r++) for (var c = 0; c < m; c++) {
        pos.push([m === 1 ? .5 : c / (m - 1), r === 0 ? .25 : .75]);
        var id = r * m + c; if (c) E.push([id - 1, id]); if (r) E.push([id - m, id]);
      }
    }
    var adj = []; for (i = 0; i < n; i++) adj.push([]);
    E.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
    return { n: n, pos: pos, E: E, adj: adj };
  }
  var ranges = { path: [2, 9], cycle: [3, 9], complete: [2, 7], star: [3, 8], grid: [2, 4] };
  var kind = 'path', m = 3, G, right, hist, msg;

  root.innerHTML = '';
  root.className += ' fcg-root';
  function el(t, c, p) { var e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; }
  var stats = el('div', 'vw-stats fcg-stats', root); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage fcg-stage', root);
  var svgNS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('class', 'fcg-svg'); stage.appendChild(svg);
  var hint = el('div', 'vw-hint fcg-hint', root);
  var ctr = el('div', 'vw-controls', root);
  var row1 = el('div', 'vw-row', ctr), row2 = el('div', 'vw-row', ctr);
  var kinds = ['path', 'cycle', 'complete', 'star', 'grid'];
  var kbtn = {};
  kinds.forEach(function (k) {
    var b = el('button', 'vw-btn fcg-kind', row1); b.type = 'button'; b.textContent = T.names[k];
    b.setAttribute('aria-label', T.graph + ': ' + T.names[k]);
    b.onclick = function () { kind = k; var r = ranges[k]; m = Math.min(Math.max(m, r[0]), r[1]); reset(); };
    kbtn[k] = b;
  });
  var minus = el('button', 'vw-btn', row2); minus.type = 'button'; minus.textContent = '−'; minus.setAttribute('aria-label', T.size + ' −');
  var sizeLab = el('span', 'fcg-size', row2);
  var plus = el('button', 'vw-btn', row2); plus.type = 'button'; plus.textContent = '+'; plus.setAttribute('aria-label', T.size + ' +');
  var undoB = el('button', 'vw-btn', row2); undoB.type = 'button'; undoB.textContent = T.undo; undoB.setAttribute('aria-label', T.undo);
  var resetB = el('button', 'vw-btn', row2); resetB.type = 'button'; resetB.textContent = T.reset; resetB.setAttribute('aria-label', T.reset);
  minus.onclick = function () { if (m > ranges[kind][0]) { m--; reset(); } };
  plus.onclick = function () { if (m < ranges[kind][1]) { m++; reset(); } };
  undoB.onclick = function () { if (hist.length) { right[hist.pop()] = 0; msg = T.hint0; render(); } };
  resetB.onclick = reset;

  function reset() { G = build(kind, m); right = {}; hist = []; msg = T.hint0; render(); }
  function player(k) { return k % 2 === 0 ? T.A : T.B; }
  function click(v) {
    if (right[v]) return;
    if (!isLegal(G.n, G.adj, right, v)) { msg = T.bad; render(); return; }
    right[v] = 1; hist.push(v);
    msg = legalCount(G.n, G.adj, right) === 0 ? T.over(player(hist.length), player(hist.length + 1)) : T.ok;
    render();
  }
  function render() {
    kinds.forEach(function (k) { kbtn[k].setAttribute('aria-pressed', k === kind ? 'true' : 'false'); });
    sizeLab.textContent = (kind === 'grid' ? 'n=' : (kind === 'star' ? T.size + ' ' : 'n=')) + m;
    var nr = hist.length;
    stats.textContent = T.turn + ': ' + player(nr) + ' ｜ ' + T.left + ' ' + (G.n - nr) + ' ｜ ' + T.right + ' ' + nr + ' ｜ ' + T.legal + ' ' + legalCount(G.n, G.adj, right);
    hint.textContent = msg;
    draw();
  }
  function draw() {
    var w = stage.clientWidth || 400, h = stage.clientHeight || 300;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); svg.setAttribute('width', w); svg.setAttribute('height', h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var pad = 30, R = Math.max(12, Math.min(20, Math.min(w, h) / 16));
    var sz = Math.min(w - 2 * pad, h - 2 * pad);
    var ox = kind === 'path' || kind === 'grid' ? pad : (w - sz) / 2, sw = kind === 'path' || kind === 'grid' ? w - 2 * pad : sz;
    var oy = (h - sz) / 2;
    function P(i) { return [ox + G.pos[i][0] * sw, oy + G.pos[i][1] * sz]; }
    G.E.forEach(function (e) {
      var a = P(e[0]), b = P(e[1]), same = !!right[e[0]] === !!right[e[1]];
      var l = document.createElementNS(svgNS, 'line');
      l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]);
      l.setAttribute('class', 'fcg-edge' + (same ? (right[e[0]] ? ' fcg-edge-r' : '') : ' fcg-edge-x'));
      svg.appendChild(l);
    });
    for (var i = 0; i < G.n; i++) (function (i) {
      var p = P(i), g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'fcg-node' + (right[i] ? ' fcg-r' : ''));
      g.setAttribute('tabindex', right[i] ? '-1' : '0'); g.setAttribute('role', 'button');
      g.setAttribute('aria-label', T.vl(i, right[i]));
      var c = document.createElementNS(svgNS, 'circle'); c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', R);
      var t = document.createElementNS(svgNS, 'text'); t.setAttribute('x', p[0]); t.setAttribute('y', p[1]); t.textContent = i + 1;
      g.appendChild(c); g.appendChild(t);
      g.addEventListener('click', function () { click(i); });
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); click(i); } });
      svg.appendChild(g);
    })(i);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { if (G) draw(); }).observe(stage);
  window.__fcgCore = { isConnected: isConnected, isLegal: isLegal, build: build };
  reset();
})();
