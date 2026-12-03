/* Demo: T={0,1,3}, L=3. Checked (check.py / overlap() below):
   copy at 0 = {0,1,3}; trials covering cell 2: shift 2 -> {2,3,5} meets at 3,
   shift 1 -> {1,2,4} meets at 1, shift -1 -> {-1,0,2} meets at 0. All three overlap.
   This shows only that one first choice fails; it says nothing about the answer for L=3. */
(function () {
  var root = document.getElementById('stamp-line-cover-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = [0, 1, 3], L = 3, LO = -4, HI = 8;
  function set(s) { return T.map(function (t) { return s + t; }); }
  function overlap(a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }
  var J = [
    ['型紙 T={0,1,3}。覆う区間は長さ3の {0,1,2}（枠で囲んだマス）です。', 'Template T={0,1,3}. The target is the interval {0,1,2} of length 3 (framed cells).'],
    ['T をずらしたコピーを置きます。まず 0 だけずらしたコピー {0,1,3} を置きました。', 'Place a shifted copy of T. First, the copy shifted by 0: {0,1,3}.'],
    ['マス 0 と 1 が覆われました。マス 3 は区間の外ですが、はみ出してよい規則です。', 'Cells 0 and 1 are covered. Cell 3 lies outside the interval, which is allowed.'],
    ['まだマス 2 が残っています。マス 2 を含むコピーは、ずらし幅 2, 1, −1 の3通りです。', 'Cell 2 is still uncovered. Copies containing cell 2 use shift 2, 1, or −1.'],
    ['ずらし幅 2 のコピー {2,3,5} はマス 3 で前のコピーと重なるので置けません。', 'The copy {2,3,5} (shift 2) shares cell 3 with the first copy, so it is not allowed.'],
    ['ずらし幅 1 のコピー {1,2,4} はマス 1 で重なるので置けません。', 'The copy {1,2,4} (shift 1) shares cell 1, so it is not allowed.'],
    ['ずらし幅 −1 のコピー {−1,0,2} はマス 0 で重なるので置けません。', 'The copy {−1,0,2} (shift −1) shares cell 0, so it is not allowed.'],
    ['最初のコピーをこの位置に置くと行き詰まりました。これは一つの置き方を試しただけです。', 'With the first copy here we are stuck. This is only one way of starting.'],
    ['最初のコピーの位置を変えれば、長さ3を覆えるでしょうか。L を変えるとどうでしょう。', 'Could another first position cover length 3? And what happens for other L?']
  ];
  var plan = [[[], null], [[0], null], [[0], null], [[0], null], [[0], 2], [[0], 1], [[0], -1], [[0], null], [[], null]];
  var frames = plan.map(function (p, i) {
    var placed = [].concat.apply([], p[0].map(set));
    var tr = p[1] === null ? [] : set(p[1]);
    var cov = placed.filter(function (x) { return x >= 0 && x < L; }).length;
    return {
      caption: J[i][en ? 1 : 0], placed: placed, trial: tr, bad: overlap(placed, tr),
      stats: [[en ? 'Copies' : 'コピー', String(p[0].length)], [en ? 'Covered' : '覆ったマス', cov + '/' + L]]
    };
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage slc-stage dm-slc';
  stage.setAttribute('aria-hidden', 'true');
  var line = document.createElement('div'); line.className = 'slc-line'; stage.appendChild(line);
  function draw(f) {
    var n = HI - LO + 1, w = Math.max(14, Math.min(40, Math.floor((stage.clientWidth - 4) / n) || 30));
    line.style.setProperty('--slc-w', w + 'px');
    line.innerHTML = '';
    for (var x = LO; x <= HI; x++) {
      var c = document.createElement('div');
      var cls = 'slc-cell' + (x >= 0 && x < L ? ' slc-in-r' : '');
      if (f.bad.indexOf(x) >= 0) cls += ' slc-bad';
      else if (f.placed.indexOf(x) >= 0) cls += ' slc-c0';
      else if (f.trial.indexOf(x) >= 0) cls += ' slc-c2';
      c.className = cls; c.textContent = x;
      line.appendChild(c);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
