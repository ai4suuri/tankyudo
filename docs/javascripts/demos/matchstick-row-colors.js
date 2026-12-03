// Demo for matchstick-row-colors. Example: c=2, n=3, sticks {1-1, 1-2, 2-2}.
// Checked: frame states computed by pointColors() below; the full placement 1-1,1-2,2-2 gives
// points 1,1,2,2 (also produced by check.py, which lists (1,1,2,2) for this set). Only one
// sequence is shown; the total number for this set is not shown.
(function () {
  var root = document.getElementById('matchstick-row-colors-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var COL = ['#d0342c', '#2f62c9'];
  function pointColors(slots) {
    var pts = [], bad = -1, i;
    for (i = 0; i <= slots.length; i++) pts.push(0);
    slots.forEach(function (s, i) {
      if (!s) return;
      [[i, s[0]], [i + 1, s[1]]].forEach(function (q) {
        if (pts[q[0]] && pts[q[0]] !== q[1]) bad = q[0]; else pts[q[0]] = q[1];
      });
    });
    return { pts: pts, bad: bad };
  }
  var F = [
    { s: [null, null, null], tray: [1, 1, 1],
      ja: '3つの置き場所と4つの無色の点。棒は 1-1・1-2・2-2 の3本。各点で、触れる棒の端の色がそろわなければなりません。',
      en: 'Three slots and four uncolored points. Sticks: 1-1, 1-2, 2-2. At each point, the touching stick ends must share one color.' },
    { s: [[1, 1], null, null], tray: [0, 1, 1],
      ja: '1-1 を1番に置きます。左の2点の色が 1 に決まりました。',
      en: 'Put 1-1 in slot 1. The two left points become color 1.' },
    { s: [[1, 1], [2, 1], null], tray: [0, 0, 1],
      ja: '1-2 を 2-1 の向きで2番に置くと、2番目の点で色1と色2がぶつかります。この置き方は許されません。',
      en: 'Put 1-2 in slot 2 facing as 2-1: colors 1 and 2 meet at the second point. This placement is not allowed.' },
    { s: [[1, 1], [1, 2], null], tray: [0, 0, 1],
      ja: '向きを逆にして 1-2 にすると、色がそろいます。3番目の点は色2になります。',
      en: 'Flip it to 1-2 and the colors match. The third point becomes color 2.' },
    { s: [[1, 1], [1, 2], [2, 2]], tray: [0, 0, 0],
      ja: '2-2 を3番に置いて完成。点の色の列は 1,1,2,2 です。これは置き方の一つにすぎません。',
      en: 'Put 2-2 in slot 3 and all slots are filled. The point colors read 1,1,2,2. This is just one placement.' , ms: 4000 },
    { s: [[1, 2], [1, 1], null], tray: [0, 0, 1],
      ja: '別の試し：1-2 を1番、1-1 を2番に置くと、2番目の点で色2と色1がぶつかり、続けられません。',
      en: 'Another try: 1-2 in slot 1 and 1-1 in slot 2. Colors 2 and 1 meet at the second point, so this fails.' },
    { s: [null, null, null], tray: [1, 1, 1],
      ja: 'この3本で、現れうる点の色の列は何通りあるでしょうか。左右反転した列は別に数えます。',
      en: 'With these three sticks, how many point-color sequences can appear? A reversed sequence counts separately.', ms: 4000 }
  ];
  var names = [['1-1', 1, 1], ['1-2', 1, 2], ['2-2', 2, 2]];
  var frames = F.map(function (f) {
    var pc = pointColors(f.s), placed = f.s.filter(Boolean).length;
    var st = pc.bad >= 0 ? (en ? 'clash' : '色が合わない') : (placed === 3 ? (en ? 'valid' : '成立') : (en ? 'filling' : '途中'));
    return { caption: en ? f.en : f.ja, ms: f.ms, s: f.s, tray: f.tray, pc: pc,
      stats: [[en ? 'placed' : '置いた棒', placed + '/3'], [en ? 'state' : '状態', st]] };
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage mrc-stage dm-mrc-stage';
  stage.setAttribute('aria-hidden', 'true');
  function stick(a, b) {
    var s = document.createElement('span'); s.className = 'mrc-stick';
    s.innerHTML = '<span class="mrc-end" style="background:' + COL[a - 1] + '"></span><span class="mrc-wood"></span><span class="mrc-end" style="background:' + COL[b - 1] + '"></span>';
    return s;
  }
  function draw(f) {
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'mrc-row';
    for (var i = 0; i <= 3; i++) {
      var p = document.createElement('span'); p.className = 'mrc-pt' + (f.pc.bad === i ? ' dm-mrc-bad' : '');
      if (f.pc.pts[i] && f.pc.bad !== i) p.style.background = COL[f.pc.pts[i] - 1];
      row.appendChild(p);
      if (i < 3) {
        var sl = document.createElement('span'); sl.className = 'mrc-slot dm-mrc-slot';
        if (f.s[i]) sl.appendChild(stick(f.s[i][0], f.s[i][1]));
        row.appendChild(sl);
      }
    }
    stage.appendChild(row);
    var tray = document.createElement('div'); tray.className = 'mrc-tray'; tray.style.marginTop = '24px';
    names.forEach(function (n, k) {
      var t = document.createElement('span'); t.className = 'mrc-tbtn dm-mrc-tbtn' + (f.tray[k] ? '' : ' mrc-used');
      t.appendChild(stick(n[1], n[2])); tray.appendChild(t);
    });
    stage.appendChild(tray);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
