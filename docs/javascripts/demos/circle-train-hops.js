// デモ：n=8, k=2 の環状線。乗車の例を一つずつ見せる（距離の表・D・μ は示さない）。
// 確かめたこと：各コマの経路は rideSeq で隣り合う駅が ±1/±2 (mod 8) の差であることを
// 読み込み時に検査（check.py の幅優先探索とは別の計算）。0→3 は差3で1回では不可。
(function () {
  var root = document.getElementById('circle-train-hops-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var N = 8, K = 2;
  function legal(a, b) { var d = ((b - a) % N + N) % N; return d === 1 || d === N - 1 || d === K || d === N - K; }
  function rideSeq(p) { for (var i = 1; i < p.length; i++) if (!legal(p[i - 1], p[i])) throw new Error('bad'); return p.length - 1; }
  var F = [
    { path: [0], ja: '駅が8つ、k=2。実線は1駅、点線は2駅の乗車でつながる駅どうしです。電車は駅0にいます。', en: '8 stations, k = 2. Solid lines join stations 1 apart, dashed lines join stations 2 apart. The train is at station 0.' },
    { path: [0, 1], ja: '時計回りに1駅：駅0から駅1へ。乗車は1回です。', en: 'One station clockwise: from 0 to 1. One ride.' },
    { path: [0, 2], ja: '時計回りに k=2 駅：駅0から駅2へ。これも1回です。', en: 'k = 2 stations clockwise: from 0 to 2. Also one ride.' },
    { path: [0, 6], ja: '反時計回りに2駅：駅0から駅6へ。逆向きにも進めます。', en: '2 stations counterclockwise: from 0 to 6. Rides go both ways.' },
    { path: [0], bad: [0, 3], ja: '駅0から駅3へ1回で行く乗り方はありません。進めるのは1駅か2駅だけです。', en: 'No single ride goes from 0 to 3: a ride moves only 1 or 2 stations.' },
    { path: [0, 2, 4], ja: '駅4への行き方の一つ：0→2→4 で2回。これは行き方の一例です。', en: 'One way to reach station 4: 0→2→4, two rides. This is just one route.' },
    { path: [0, 1, 2, 3, 4], ja: '同じ駅4へ 0→1→2→3→4 と行けば4回。行き方で回数は変わり、距離はその最小値です。', en: 'Going 0→1→2→3→4 takes four rides. Counts depend on the route; the distance is the minimum.' },
    { path: [0], ja: '駅0から各駅への距離を表にすると、最大の D と平均の μ が決まります。比 D/μ はいくつでしょう。', en: 'Tabulating distances from station 0 gives the largest, D, and the average, μ. What is D/μ here?', ms: 5000 }
  ];
  var frames = F.map(function (f) {
    var r = rideSeq(f.path), end = f.path[f.path.length - 1];
    return { path: f.path, bad: f.bad, caption: ja ? f.ja : f.en, ms: f.ms,
      stats: [[ja ? '現在の駅' : 'Station', String(end)], [ja ? '乗車回数' : 'Rides', String(r)]] };
  });
  var stage = document.createElement('div');
  stage.className = 'ctv dm-ctv-stage'; stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    var w = stage.clientWidth || 300, h = stage.clientHeight || 280, r = Math.min(w, h) / 2 - 22, cx = w / 2, cy = h / 2;
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    function P(i) { var a = 2 * Math.PI * i / N - Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    function line(a, b, cls) { var p = P(a), q = P(b), l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]);
      l.setAttribute('class', cls); svg.appendChild(l); }
    for (var i = 0; i < N; i++) { line(i, (i + 1) % N, 'ctv-arc'); line(i, (i + K) % N, 'ctv-chord'); }
    for (i = 1; i < fr.path.length; i++) line(fr.path[i - 1], fr.path[i], 'ctv-hl');
    if (fr.bad) line(fr.bad[0], fr.bad[1], 'ctv-bad');
    var end = fr.path[fr.path.length - 1];
    for (i = 0; i < N; i++) {
      var p = P(i), g = document.createElementNS(ns, 'g'), c = document.createElementNS(ns, 'circle'), t = document.createElementNS(ns, 'text');
      g.setAttribute('class', 'ctv-st' + (i === end ? ' ctv-pos' : ''));
      c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', 13);
      t.setAttribute('x', p[0]); t.setAttribute('y', p[1] + 4); t.textContent = i;
      g.appendChild(c); g.appendChild(t); svg.appendChild(g);
    }
    stage.innerHTML = ''; stage.appendChild(svg);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
