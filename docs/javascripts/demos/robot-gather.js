/* Demo: 3x3 room with center wall, goal bottom-right, the word "uldr" (one arbitrary word, not a solution).
   Checked with python3 (verify.py, separate code): occupied cells after u,l,d,r = 6,5,4,4;
   after "uldr" robots sit on (0,2),(1,0),(2,1),(2,2) -> not all on the goal. Same values are computed here by step(). */
(function () {
  var root = document.getElementById('robot-gather-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var G = ['...', '.#.', '...'], GOAL = [2, 2], DIR = { u: [-1, 0], d: [1, 0], l: [0, -1], r: [0, 1] };
  function step(cnt, c) {
    var out = cnt.map(function (r) { return r.map(function () { return 0; }); });
    for (var r = 0; r < 3; r++) for (var q = 0; q < 3; q++) if (cnt[r][q]) {
      var nr = r + DIR[c][0], nq = q + DIR[c][1];
      if (nr < 0 || nq < 0 || nr > 2 || nq > 2 || G[nr][nq] === '#') { nr = r; nq = q; }
      out[nr][nq] += cnt[r][q];
    }
    return out;
  }
  function occ(c) { var k = 0; c.forEach(function (r) { r.forEach(function (v) { if (v) k++; }); }); return k; }
  var c0 = G.map(function (r) { return r.split('').map(function (ch) { return ch === '.' ? 1 : 0; }); });
  var seq = [c0], w = 'uldr';
  for (var i = 0; i < 4; i++) seq.push(step(seq[i], w[i]));
  var J = [
    '3×3の部屋の中央が壁です。8つの空きマスに1台ずつ、計8台が別々の部屋にいます。重ねて1枚に描き、数字はそのマスにいる台数です。',
    '金色の枠がゴールです。全員に同じ命令を送り、壁や外周にぶつかる向きのロボットはその場にとどまります。',
    'u を送りました。上の段の3台は外周にぶつかって動けず、そこへ下から来た台と重なります。',
    'l を送りました。左の列の台は動けません。中央の壁の右にいる台も、壁にぶつかってとどまります。',
    'd を送りました。真ん中の段の右端にいた台は、下へ進めます。',
    'r を送りました。今度はロボットのいるマスの数が減りませんでした。',
    'uldr を実行し終えました。ゴール以外にもロボットが残っているので、この命令列では条件を満たしません。',
    'これは試しに選んだ一つの命令列にすぎません。全員をゴールに集める命令列のうち、最も短いものの長さはいくつでしょうか。'
  ];
  var E = [
    'A 3×3 room with a wall in the center. One robot on each of the 8 empty cells, each in its own room. Drawn overlaid; numbers are robot counts.',
    'The gold frame is the goal. Every robot gets the same command; a robot that would hit a wall or the border stays put.',
    'Sent u. The three robots in the top row hit the border and stay; robots from below join them.',
    'Sent l. Robots in the left column cannot move; the robot right of the center wall is blocked too.',
    'Sent d. The robot at the right end of the middle row moves down.',
    'Sent r. This time the number of occupied cells did not drop.',
    'Finished uldr. Robots remain off the goal, so this word does not satisfy the condition.',
    'This is just one word chosen for illustration. What is the length of the shortest word that gathers everyone on the goal?'
  ];
  var idx = [0, 0, 1, 2, 3, 4, 4, 4];
  var frames = idx.map(function (k, f) {
    var c = seq[k];
    return { cnt: c, word: w.slice(0, k), caption: (ja ? J : E)[f],
      stats: [[ja ? '命令列' : 'Word', w.slice(0, k) || '—'], [ja ? 'ロボットのいるマス' : 'Occupied cells', String(occ(c))]] };
  });
  var stage = document.createElement('div'); stage.className = 'dm-rb-stage'; stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    var h = stage.clientHeight || 260, cs = Math.max(30, Math.min(80, Math.floor((h - 40) / 3)));
    var b = document.createElement('div'); b.className = 'rb-board'; b.style.gridTemplateColumns = 'repeat(3,' + cs + 'px)';
    for (var r = 0; r < 3; r++) for (var q = 0; q < 3; q++) {
      var d = document.createElement('div');
      d.className = 'rb-cell' + (G[r][q] === '#' ? ' rb-wall' : '') + (r === GOAL[0] && q === GOAL[1] ? ' rb-goal' : '');
      d.style.width = d.style.height = cs + 'px';
      if (fr.cnt[r][q]) { var s = document.createElement('span'); s.className = 'rb-bot'; s.textContent = fr.cnt[r][q]; d.appendChild(s); }
      b.appendChild(d);
    }
    var wd = document.createElement('div'); wd.className = 'rb-word'; wd.textContent = fr.word || ' ';
    stage.innerHTML = ''; stage.appendChild(b); stage.appendChild(wd);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
