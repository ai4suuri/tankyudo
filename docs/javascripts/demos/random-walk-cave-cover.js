// Demo: one sample walk on a row of 3 rooms (X=3, Y=Z=1), path 0→1→0→1→2.
// Checked: each move goes to a face-neighbor (|Δ|=1, inside 0..2); visited counts 1,2,2,2,3;
// all rooms visited first at t=4 in THIS trial only (not the expectation). Room 0 has 1 neighbor, room 1 has 2.
(function () {
  var root = document.getElementById('random-walk-cave-cover-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var path = [0, 1, 0, 1, 2];
  function visitedUpTo(i) { var s = {}; for (var k = 0; k <= i; k++) s[path[k]] = 1; return s; }
  var J = [
    '部屋が一列に3つの洞窟です。ロボット（●）は時刻0に左端の部屋にいて、この部屋は訪問済み（青）です。',
    '左端の部屋のとなりは1つだけなので、ロボットは必ずまん中へ移ります。時刻1、訪問済みは2部屋です。',
    'まん中のとなりは左右の2つで、それぞれ確率1/2です。この試行では左へ戻りました。',
    '時刻2。すでに訪れた部屋に戻っても、訪問済みの数は増えません。',
    '左端からはまた必ずまん中へ。時刻3、訪問済みは2部屋のままです。',
    'まん中で今度は右が選ばれました。時刻4で右端に着き、3部屋すべてを訪れました。',
    'これは偶然の試行の一つにすぎず、試行ごとに秒数は変わります。この秒数の期待値はいくつでしょうか。'
  ];
  var E = [
    'A row of 3 rooms. At time 0 the robot (●) is in the left end room, which counts as visited (blue).',
    'The left end room has only one neighbor, so the robot must move to the middle. Time 1: 2 rooms visited.',
    'The middle room has two neighbors, each with probability 1/2. In this trial it went back left.',
    'Time 2. Returning to an already visited room does not increase the visited count.',
    'From the left end it must again move to the middle. Time 3: still 2 rooms visited.',
    'This time the middle picked right. At time 4 it reaches the right end and all 3 rooms are visited.',
    'This is just one random trial; the number of seconds varies from trial to trial. What is its expected value?'
  ];
  var C = en ? E : J;
  var tL = en ? 'Time' : '時刻', vL = en ? 'Visited' : '訪問済み';
  // frame -> path index
  var idx = [0, 1, 2, 2, 3, 4, 4];
  var frames = idx.map(function (i, f) {
    var v = Object.keys(visitedUpTo(i)).length;
    return { caption: C[f], stats: [[tL, String(i)], [vL, v + ' / 3']], i: i, choice: f === 2 || f === 5 };
  });
  var stage = document.createElement('div');
  stage.className = 'dm-rwc-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    var s = visitedUpTo(fr.i), p = path[fr.i];
    var prev = fr.i > 0 ? path[fr.i - 1] : null;
    var h = '<div class="dm-rwc-row">';
    for (var r = 0; r < 3; r++) {
      var cls = 'dm-rwc-cell' + (s[r] ? ' dm-rwc-seen' : '') + (fr.choice && prev === 1 && r !== 1 ? ' dm-rwc-opt' : '');
      h += '<div class="' + cls + '">' + (r === p ? '<span class="dm-rwc-bot">●</span>' : '') +
        (fr.choice && prev === 1 && r !== 1 ? '<span class="dm-rwc-p">1/2</span>' : '') + '</div>';
    }
    stage.innerHTML = h + '</div>';
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
