/* 二本ずつ消す逃亡ゲームのビューワー。読み手が逃亡者と妨害者の両方を操作する。
   勝敗の判定（出口へ行けるか）だけを行い、最善手は示さない。
   中核の関数 canReach は solve.py の reach と同じ判定で、図A・B・Cの初期状態で
   「出口へ行ける」ことを確かめている。 */
(function () {
  var root = document.getElementById('escape-two-cuts-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || 'ja').indexOf('en') !== 0;
  var T = ja ? {
    round: 'ラウンド', left: '残りの道', turn: '手番',
    fug: '逃亡者', nem: '妨害者', over: '終了',
    hMove: '黒い点（逃亡者）の隣の点を押して、道を1本たどって移ります。',
    hCut: function (n) { return '消す道を押します（このラウンドはあと' + n + '本）。'; },
    winF: '出口に着きました。この対局は逃亡者の勝ちです。',
    winN: '出口へ行けなくなりました。この対局は妨害者の勝ちです。',
    stuck: '動ける道がありません。この対局は妨害者の勝ちです。',
    reset: 'やり直す', graph: '図', vtx: '点', edge: '道', exit: '出口', start: 'スタート'
  } : {
    round: 'Round', left: 'Roads left', turn: 'Turn',
    fug: 'Fugitive', nem: 'Blocker', over: 'Over',
    hMove: 'Click a point next to the black one to move the fugitive along one road.',
    hCut: function (n) { return 'Click roads to delete (' + n + ' more this round).'; },
    winF: 'An exit is reached. The fugitive wins this play.',
    winN: 'No exit can be reached any more. The blocker wins this play.',
    stuck: 'No road to move along. The blocker wins this play.',
    reset: 'Restart', graph: 'Graph ', vtx: 'point', edge: 'road', exit: 'exit', start: 'start'
  };
  // 図：点の座標（0..1）、出口、道
  var G = {
    A: { p: { r: [.5, .12], p: [.25, .5], q: [.75, .5], x1: [.1, .88], x2: [.38, .88], x3: [.62, .88], x4: [.9, .88] },
         x: ['x1', 'x2', 'x3', 'x4'], e: [['r', 'p'], ['r', 'q'], ['p', 'x1'], ['p', 'x2'], ['q', 'x3'], ['q', 'x4']] },
    B: (function () {
      var p = { r: [.5, .08] }, e = [], x = [];
      p.a = [.25, .36]; p.b = [.75, .36]; e.push(['r', 'a'], ['r', 'b']);
      var mid = ['c', 'd', 'f', 'g'];
      mid.forEach(function (v, i) { p[v] = [.125 + .25 * i, .62]; e.push([i < 2 ? 'a' : 'b', v]); });
      for (var i = 0; i < 8; i++) { var id = 'x' + (i + 1); p[id] = [.0625 + .125 * i, .92]; x.push(id); e.push([mid[i >> 1], id]); }
      return { p: p, x: x, e: e };
    })(),
    C: { p: { r: [.5, .12], a: [.25, .5], b: [.75, .5], x1: [.25, .88], x2: [.6, .88], x3: [.9, .88] },
         x: ['x1', 'x2', 'x3'], e: [['r', 'a'], ['r', 'b'], ['a', 'x1'], ['b', 'x2'], ['b', 'x3']] }
  };
  // 純粋な関数：pos から残った道 alive で出口に行けるか
  function canReach(g, alive, pos) {
    var seen = {}, st = [pos]; seen[pos] = 1;
    while (st.length) {
      var v = st.pop();
      if (g.x.indexOf(v) >= 0) return true;
      g.e.forEach(function (e, i) {
        if (!alive[i]) return;
        var w = e[0] === v ? e[1] : e[1] === v ? e[0] : null;
        if (w && !seen[w]) { seen[w] = 1; st.push(w); }
      });
    }
    return false;
  }
  var key = 'A', g, alive, pos, phase, round, need, msg;
  function start(k) {
    key = k; g = G[k]; alive = g.e.map(function () { return true; });
    pos = 'r'; phase = 'move'; round = 0; need = 0; msg = null; render();
  }
  function count() { return alive.filter(Boolean).length; }
  function move(w) {
    if (phase !== 'move') return;
    var ok = g.e.some(function (e, i) { return alive[i] && ((e[0] === pos && e[1] === w) || (e[1] === pos && e[0] === w)); });
    if (!ok) return;
    pos = w; round++;
    if (g.x.indexOf(w) >= 0) { phase = 'over'; msg = T.winF; }
    else { phase = 'cut'; need = Math.min(2, count()); if (!need) after(); }
    render();
  }
  function after() {
    if (!canReach(g, alive, pos)) { phase = 'over'; msg = T.winN; return; }
    var any = g.e.some(function (e, i) { return alive[i] && (e[0] === pos || e[1] === pos); });
    if (!any) { phase = 'over'; msg = T.stuck; return; }
    phase = 'move';
  }
  function cut(i) {
    if (phase !== 'cut' || !alive[i]) return;
    alive[i] = false; need--;
    if (need === 0) after();
    render();
  }
  root.classList.add('nm-root');
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage nm-stage"></div>' +
    '<div class="vw-hint nm-hint"></div><div class="vw-controls"><div class="vw-row nm-r1"></div><div class="vw-row nm-r2"></div></div>';
  var stats = root.querySelector('.vw-stats'), stage = root.querySelector('.vw-stage'), hint = root.querySelector('.vw-hint');
  ['A', 'B', 'C'].forEach(function (k) {
    var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = T.graph + k;
    b.setAttribute('aria-label', T.graph + k); b.onclick = function () { start(k); };
    root.querySelector('.nm-r1').appendChild(b);
  });
  var rb = document.createElement('button'); rb.className = 'vw-btn'; rb.textContent = T.reset;
  rb.setAttribute('aria-label', T.reset); rb.onclick = function () { start(key); };
  root.querySelector('.nm-r2').appendChild(rb);
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function keyAct(node, f) {
    node.setAttribute('tabindex', '0'); node.setAttribute('role', 'button');
    node.addEventListener('click', f);
    node.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(); } });
  }
  function render() {
    stats.textContent = T.round + ' ' + round + ' ・ ' + T.left + ' ' + count() + ' ・ ' + T.turn + ' ' +
      (phase === 'move' ? T.fug : phase === 'cut' ? T.nem : T.over);
    hint.textContent = msg || (phase === 'move' ? T.hMove : T.hCut(need));
    root.querySelectorAll('.nm-r1 .vw-btn').forEach(function (b, i) { b.setAttribute('aria-pressed', 'ABC'[i] === key); });
    var W = stage.clientWidth || 400, H = stage.clientHeight || 300, R = Math.max(8, Math.min(14, W / 40));
    var svg = el('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, class: 'nm-svg' });
    function xy(v) { var c = g.p[v]; return [R + c[0] * (W - 2 * R), R + c[1] * (H - 2 * R)]; }
    g.e.forEach(function (e, i) {
      var a = xy(e[0]), b = xy(e[1]);
      var line = el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'nm-edge' + (alive[i] ? '' : ' nm-gone') });
      svg.appendChild(line);
      if (alive[i] && phase === 'cut') {
        var hit = el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'nm-hit' });
        hit.setAttribute('aria-label', T.edge + ' ' + e[0] + '–' + e[1]);
        keyAct(hit, function () { cut(i); });
        svg.appendChild(hit);
      }
    });
    Object.keys(g.p).forEach(function (v) {
      var c = xy(v), isX = g.x.indexOf(v) >= 0;
      var cl = 'nm-node' + (isX ? ' nm-exit' : '') + (v === pos ? ' nm-fug' : '');
      var nb = phase === 'move' && g.e.some(function (e, i) { return alive[i] && ((e[0] === pos && e[1] === v) || (e[1] === pos && e[0] === v)); });
      if (nb) cl += ' nm-can';
      var circ = el('circle', { cx: c[0], cy: c[1], r: R, class: cl });
      if (nb) {
        circ.setAttribute('aria-label', (isX ? T.exit : T.vtx) + ' ' + v);
        keyAct(circ, function () { move(v); });
      }
      svg.appendChild(circ);
    });
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  start('A');
})();
