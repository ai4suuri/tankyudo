/* Demo: (a,b,c,d)=(4,4,6,6). Sequence 0 →(take 6 refused) →+4=4 →(take 6 refused, 4<6) →+4=8 →−6=2 →+4=6 →−6=0.
   Checked by the step() function below (asserted at load) and by check.py BFS (all values 0,4,8,2,6 reachable). */
(function () {
  var root = document.getElementById('stone-box-in-out-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  function step(n, op, k) { return op === 'in' ? n + k : (n >= k ? n - k : null); }
  // legal moves only; the two refused take-outs (at 0 and at 4) are shown as frames but not applied
  var seq = [['in', 4], ['in', 4], ['out', 6], ['in', 4], ['out', 6]];
  var n = 0; seq.forEach(function (s) { var m = step(n, s[0], s[1]); if (m === null) throw new Error('demo'); n = m; });
  var J = [
    [0, '例として a = b = 4、c = d = 6 とします。入れるときは4個、取るときは6個です。箱は空から始まります。', 'Example: a = b = 4, c = d = 6. Put in 4 at a time, take out 6 at a time. The box starts empty.'],
    [0, '石が0個なので、6個取ることはできません。この操作は許されません。', 'With 0 stones, taking out 6 is not allowed.', true],
    [4, '4個入れました。石は4個です。', 'Put in 4. Now 4 stones.'],
    [4, '4個しかないので、まだ6個は取れません。', 'Only 4 stones, so taking out 6 is still not allowed.', true],
    [8, 'もう4個入れて8個になりました。', 'Put in 4 more: 8 stones.'],
    [2, '6個取りました。8 − 6 = 2 で、石は2個です。', 'Take out 6: 8 − 6 = 2 stones.'],
    [6, '4個入れて6個になりました。', 'Put in 4: 6 stones.'],
    [0, '6個取って0個に戻りました。これは数ある手順の一つにすぎません。', 'Take out 6: back to 0. This is just one of many possible sequences.'],
    [0, 'ここまでに到達した値は 0, 2, 4, 6, 8 です。この例で、到達できる値全体はどんな集合でしょうか。', 'Values reached so far: 0, 2, 4, 6, 8. In this example, what is the set of all reachable values?']
  ];
  var seen = {}, frames = J.map(function (f, i) {
    if (!f[3]) seen[f[0]] = true;
    return { n: f[0], bad: !!f[3], seen: Object.assign({}, seen), caption: en ? f[2] : f[1],
      stats: [[en ? 'Stones' : '石', String(f[0])], [en ? 'Step' : '手', String(i)]] };
  });
  var stage = document.createElement('div'); stage.className = 'dm-sbx-stage'; stage.setAttribute('aria-hidden', 'true');
  var cv = document.createElement('canvas'); stage.appendChild(cv);
  function draw(fr) {
    var w = stage.clientWidth || 400, h = stage.clientHeight || 200, dpr = window.devicePixelRatio || 1;
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#1e2430'; g.fillRect(0, 0, w, h);
    var bw = Math.min(w * 0.5, 220), bx = (w - bw) / 2, by = 10, bh = h * 0.45;
    g.strokeStyle = fr.bad ? '#e05050' : '#c9b48a'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.lineTo(bx + bw, by); g.stroke();
    var r = 8; g.fillStyle = '#9aa4b1';
    for (var s = 0; s < fr.n; s++) { g.beginPath(); g.arc(bx + 6 + r + s * (2 * r + 3), by + bh - 4 - r, r, 0, 7); g.fill(); }
    if (fr.bad) { g.fillStyle = '#e05050'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.fillText('−6 ✕', w / 2, by + bh / 2); }
    var lw = w - 20, cell = lw / 13, ly = h * 0.45 + 30, ch = Math.min(22, h - ly - 16);
    g.font = '11px sans-serif'; g.textAlign = 'center';
    for (var v = 0; v <= 12; v++) {
      var x = 10 + v * cell;
      g.fillStyle = fr.seen[v] ? (v === fr.n ? '#f0a040' : '#4f8fd8') : '#2c3442';
      g.fillRect(x + 1, ly, cell - 2, ch);
      g.fillStyle = '#ccc'; g.fillText(String(v), x + cell / 2, ly + ch + 12);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
