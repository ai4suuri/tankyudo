/* 弱い探索木のデモ（n=3）
 * 各コマの判定（弱い：はい/いいえ、普通の二分探索木：はい/いいえ）は下の純粋な関数 judge で計算し、
 * verify.py（python）の判定とも手で照らした：
 *  左右に子を持つ形 [根,左,右]=[2,1,3] 弱○ BST○ / [1,2,3] 弱○ BST× / [3,2,1] 弱× / [3,1,2] 弱○ BST×
 *  左へ一列の形 [1,3,2] 弱○ BST× / 右へ一列の形 [1,3,2] 弱○ BST×
 * 総数（問いの答え）はどのコマにも出さない。
 */
(function () {
  var root = document.getElementById('weak-search-tree-count-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

  // 形：前順の頂点 {l,r}、位置 {x,d}
  var BOTH = { nodes: [{ l: 1, r: 2 }, { l: -1, r: -1 }, { l: -1, r: -1 }], pos: [{ x: 1, d: 0 }, { x: 0, d: 1 }, { x: 2, d: 1 }] };
  var LEFT = { nodes: [{ l: 1, r: -1 }, { l: 2, r: -1 }, { l: -1, r: -1 }], pos: [{ x: 2, d: 0 }, { x: 1, d: 1 }, { x: 0, d: 2 }] };
  var RIGHT = { nodes: [{ l: -1, r: 1 }, { l: -1, r: 2 }, { l: -1, r: -1 }], pos: [{ x: 0, d: 0 }, { x: 1, d: 1 }, { x: 2, d: 2 }] };

  function judge(nodes, lab) {
    var weak = true, bst = true, bad = [];
    function sub(i) {
      if (i < 0) return [];
      var a = sub(nodes[i].l), b = sub(nodes[i].r), v = lab[i];
      if (a.length && b.length && Math.max.apply(null, a) > Math.min.apply(null, b)) { weak = false; bad.push(i); }
      if (a.some(function (x) { return x > v; }) || b.some(function (x) { return x < v; })) bst = false;
      return a.concat(b, [v]);
    }
    sub(0);
    return { weak: weak, bst: weak && bst, bad: bad };
  }

  var J = en ? ['weak tree', 'ordinary BST', 'n'] : ['弱い探索木', '普通の二分探索木', 'n'];
  var Y = en ? 'yes' : 'はい', N = en ? 'no' : 'いいえ', Q = '—';
  var spec = [
    [BOTH, [null, null, null], 'まず形を一つ選びます。根と、左の子・右の子の3頂点です。ここに 1, 2, 3 を1つずつ書きます。',
      'Pick one shape: a root with a left child and a right child. We write 1, 2, 3 on them, one each.'],
    [BOTH, [2, 1, 3], '根に2、左に1、右に3。左の下(1)は右の下(3)より小さいので条件を満たします。普通の二分探索木にもなっています。',
      'Root 2, left 1, right 3. The left part (1) is below the right part (3), so it is a weak tree. It is also an ordinary BST.'],
    [BOTH, [1, 2, 3], '根を1にしました。根の数には条件がないので、左2・右3なら弱い探索木です。普通の二分探索木ではありません。',
      'Now the root is 1. The root\'s own number is free, so left 2 / right 3 still works. It is not an ordinary BST.'],
    [BOTH, [3, 2, 1], '左に2、右に1。左の下の数が右の下の数より大きいので、条件を破ります（赤）。これは数えません。',
      'Left 2, right 1. The left part has a larger number than the right part, so the rule fails (red). Not counted.'],
    [BOTH, [3, 1, 2], '根を3にして左1・右2なら、また条件を満たします。普通の二分探索木ではありません。',
      'Root 3 with left 1 and right 2 satisfies the rule again. It is not an ordinary BST.'],
    [LEFT, [1, 3, 2], '別の形：左の子だけが続く一列。子が片方しかない頂点では条件はないので、この書き方も弱い探索木です。',
      'Another shape: a chain of left children. A vertex with only one child has no condition, so this is a weak tree too.'],
    [RIGHT, [1, 3, 2], '右の子だけが続く一列は、左の一列とは別の形として数えます。同じ数の並びでも別の木です。',
      'A chain of right children is a different shape from the left chain, so this is a different tree.'],
    [BOTH, [null, null, null], '形と数の書き方の組は全部で何通りあるでしょうか。普通の二分探索木の個数と比べてみましょう。',
      'How many pairs of shape and numbering are there in all? Compare with the number of ordinary BSTs.']
  ];
  var frames = spec.map(function (s) {
    var full = s[1].every(function (v) { return v !== null; });
    var r = full ? judge(s[0].nodes, s[1]) : null;
    return {
      shape: s[0], lab: s[1], bad: r ? r.bad : [],
      caption: en ? s[3] : s[2],
      stats: [[J[2], '3'], [J[0], r ? (r.weak ? Y : N) : Q], [J[1], r ? (r.bst ? Y : N) : Q]]
    };
  });

  var stage = document.createElement('div');
  stage.className = 'vw-stage wst-stage dm-wst-stage';
  stage.setAttribute('aria-hidden', 'true');
  var SVGNS = 'http://www.w3.org/2000/svg';
  function draw(f) {
    var W = stage.clientWidth || 400, H = stage.clientHeight || 260, r = 20;
    stage.innerHTML = '';
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('class', 'wst-svg');
    function px(p) { return { x: (p.x + 0.5) * W / 3, y: r + 10 + p.d * (H - 2 * r - 20) / 2 }; }
    var sh = f.shape;
    sh.nodes.forEach(function (nd, i) {
      [nd.l, nd.r].forEach(function (c) {
        if (c < 0) return;
        var a = px(sh.pos[i]), b = px(sh.pos[c]);
        var ln = document.createElementNS(SVGNS, 'line');
        ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y); ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
        ln.setAttribute('class', 'wst-edge'); svg.appendChild(ln);
      });
    });
    sh.nodes.forEach(function (nd, i) {
      var p = px(sh.pos[i]);
      var g = document.createElementNS(SVGNS, 'g');
      g.setAttribute('class', 'wst-node dm-wst-node' + (f.bad.indexOf(i) >= 0 ? ' wst-bad' : ''));
      var c = document.createElementNS(SVGNS, 'circle'); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', r);
      var t = document.createElementNS(SVGNS, 'text'); t.setAttribute('x', p.x); t.setAttribute('y', p.y);
      t.textContent = f.lab[i] === null ? '?' : f.lab[i];
      g.appendChild(c); g.appendChild(t); svg.appendChild(g);
    });
    stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
