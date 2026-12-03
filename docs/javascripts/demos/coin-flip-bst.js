/*
 * 例で見るデモ：増加列 1,2,3,4 を、あるコインの出方（2のとき裏、3のとき表、4のとき裏→表）で入れる。
 * 確かめたこと（test_demo.js で、ここの純粋な関数による木を手計算の木と照らした）：
 *  - 2 を入れて裏 → 根 1 に着き何もしない。深さの合計 0+1 = 1（1/2）
 *  - 3 を入れた直後 1→2→3 の一本道、合計 3（3/3）。表で 3 を持ち上げ 1→3、3 の左に 2、合計 0+1+2 = 3（3/3）
 *  - 4 を入れた直後 3 の右、合計 5（5/4）。裏で 3 へ、表で 3 を持ち上げ：根 3、左 1、1 の右 2、右 4、合計 4（4/4）
 * この出方は一つにすぎず、問いの期待値（すべての出方の平均）はデモに出さない。
 */
(function () {
  var root = document.getElementById('coin-flip-bst-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  function clone(t) { return { p: Object.assign({}, t.p), l: Object.assign({}, t.l), r: Object.assign({}, t.r), root: t.root }; }
  function insert(t, x) {
    t = clone(t);
    if (t.root == null) { t.root = x; t.p[x] = null; return t; }
    var c = t.root;
    for (;;) {
      if (x < c) { if (t.l[c] == null) { t.l[c] = x; break; } c = t.l[c]; }
      else { if (t.r[c] == null) { t.r[c] = x; break; } c = t.r[c]; }
    }
    t.p[x] = c; return t;
  }
  function rotateUp(t, v) {
    t = clone(t);
    var u = t.p[v], g = t.p[u], b;
    if (t.l[u] === v) { b = t.r[v]; t.l[u] = b; t.r[v] = u; } else { b = t.l[v]; t.r[u] = b; t.l[v] = u; }
    if (b != null) t.p[b] = u;
    t.p[u] = v; t.p[v] = g;
    if (g == null) t.root = v; else if (t.l[g] === u) t.l[g] = v; else t.r[g] = v;
    return t;
  }
  function depth(t, x) { var d = 0; while (t.p[x] != null) { x = t.p[x]; d++; } return d; }
  function sumDepth(t) { var s = 0; Object.keys(t.p).forEach(function (k) { s += depth(t, +k); }); return s; }

  var C = en ? [
    'Insert 1,2,3,4 in increasing order with p=1/2. Each insertion flips coins from the new node: tail moves up, head lifts that node.',
    'Insert 1. The first number becomes the root, and no coin is flipped.',
    'Insert 2. It is larger than 1, so it hangs as the right child of 1. Coin flipping starts at the new node 2.',
    'At 2 the coin shows tail, so we move to the parent 1. That is the root, so nothing changes this time.',
    'Insert 3. It goes right of 1, then right of 2. The tree is now a straight path 1, 2, 3.',
    'At 3 the coin shows head: 3 is lifted one level. 2 becomes the left child of 3, and the order is kept.',
    'Insert 4. It goes right of 1, then right of 3. Coin flipping starts at the new node 4.',
    'At 4 the coin shows tail, so we move to the parent 3. It is not the root, so we flip again.',
    'At 3 the coin shows head: 3 is lifted above 1. Its left child 2 is reattached as the right child of 1.',
    'This was only one way the coins can fall. The question asks for the average depth averaged over all coin outcomes.'
  ] : [
    '1,2,3,4 を増加列として p=1/2 で入れます。入れるたびに新しい節からコインを投げ、裏なら親へ、表ならその節を持ち上げます。',
    '1 を入れます。最初の数は根になり、コインは投げません。',
    '2 を入れます。1 より大きいので 1 の右の子になります。新しい節 2 からコインを投げます。',
    '2 で裏が出たので親の 1 へ移ります。1 は根なので、今回は何もしません。',
    '3 を入れます。1 の右、2 の右へ進みます。木は 1, 2, 3 の一本道です。',
    '3 で表が出たので 3 を1段持ち上げます。2 は 3 の左の子になり、大小の並びは保たれます。',
    '4 を入れます。1 の右、3 の右へ進みます。新しい節 4 からコインを投げます。',
    '4 で裏が出たので親の 3 へ移ります。3 は根ではないので、もう一度投げます。',
    '3 で表が出たので 3 を 1 の上へ持ち上げます。3 の左の子だった 2 は 1 の右の子に付け替わります。',
    'これはコインの出方の一つにすぎません。問いは、すべての出方についての深さの平均の期待値です。'
  ];
  var L = en ? ['Inserted', 'Coin flips', 'Average depth'] : ['入れた数', 'コインの回数', '深さの平均'];

  var E = { p: {}, l: {}, r: {}, root: null };
  var t1 = insert(E, 1), t2 = insert(t1, 2), t3 = insert(t2, 3), t3r = rotateUp(t3, 3);
  var t4 = insert(t3r, 4), t4r = rotateUp(t4, 3);
  var spec = [
    [E, null, 0, 0], [t1, null, 1, 0], [t2, 2, 2, 0], [t2, null, 2, 1], [t3, 3, 3, 1], [t3r, null, 3, 2],
    [t4, 4, 4, 2], [t4, 3, 4, 3], [t4r, null, 4, 4], [t4r, null, 4, 4]
  ];
  var frames = spec.map(function (s, i) {
    var n = Object.keys(s[0].p).length;
    return {
      caption: C[i], tree: s[0], cur: s[1], ms: i === 0 || i === 9 ? 5000 : undefined,
      stats: [[L[0], s[2] + '/4'], [L[1], String(s[3])], [L[2], n ? sumDepth(s[0]) + '/' + n : '–']]
    };
  });
  window.__coinBstDemo = { frames: frames, sumDepth: sumDepth };

  var stage = document.createElement('div');
  stage.className = 'cbv-stage dm-cbv-stage';
  stage.setAttribute('aria-hidden', 'true');
  var NS = 'http://www.w3.org/2000/svg';
  function draw(f) {
    var W = stage.clientWidth || 400, H = stage.clientHeight || 240, t = f.tree;
    stage.innerHTML = '';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    stage.appendChild(svg);
    var dx = (W - 20) / 4, rows = 3, rad = Math.max(8, Math.min(16, dx / 3, (H - 30) / 8));
    function xy(v) { return [10 + dx * (v - 0.5), 14 + rad + depth(t, v) * (H - 28 - 2 * rad) / rows]; }
    Object.keys(t.p).forEach(function (k) {
      var v = +k, pa = t.p[v]; if (pa == null) return;
      var a = xy(v), b = xy(pa), ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', a[0]); ln.setAttribute('y1', a[1]); ln.setAttribute('x2', b[0]); ln.setAttribute('y2', b[1]);
      ln.setAttribute('class', 'cbv-edge'); svg.appendChild(ln);
    });
    Object.keys(t.p).forEach(function (k) {
      var v = +k, a = xy(v);
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', a[0]); c.setAttribute('cy', a[1]); c.setAttribute('r', rad);
      c.setAttribute('class', 'cbv-node' + (v === f.cur ? ' cbv-cur' : ''));
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', a[0]); tx.setAttribute('y', a[1] + rad * 0.38); tx.setAttribute('class', 'cbv-label');
      tx.setAttribute('font-size', rad * 1.1); tx.textContent = v;
      svg.append(c, tx);
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
