// 入れ子の迷路のデモ（迷路M の上で規則を一歩ずつ見せる）
// 確かめたこと：各コマの位置（今いる通路と入った箱の列）は viewer.js の step() と同じ規則で
// 下の apply() により計算し、手で追った結果（A.4→{4,B.1}, B.1→{1,2,C.3,D.1}, Bから2で出る→{D.3,B.2},
// D.3→{3,5,A.2,C.5}, d=2 では C.5 に入れない, 3 で D から出る→{D.3,B.2}）と一致する。
// 見せる手順は脱出の手順ではなく、規則を説明するための一例にすぎない。
(function () {
  var root = document.getElementById('recursive-maze-depth-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var WIRES = [['start', 'A.4'], ['4', 'B.1'], ['1', '2', 'C.3', 'D.1'], ['3', '5', 'A.2', 'C.5'], ['D.3', 'B.2']];
  function wireOf(p) { for (var k = 0; k < WIRES.length; k++) if (WIRES[k].indexOf(p) >= 0) return k; return -1; }
  function apply(st, p) {
    if (p.indexOf('.') > 0) return { w: wireOf(p.split('.')[1]), s: st.s.concat([p[0]]) };
    var X = st.s[st.s.length - 1];
    return { w: wireOf(X + '.' + p), s: st.s.slice(0, -1) };
  }
  var s0 = { w: 0, s: [] }, s1 = apply(s0, 'A.4'), s2 = apply(s1, 'B.1'), s3 = apply(s2, '2'), s4 = apply(s3, 'D.3'), s6 = apply(s4, '3');
  var C = en ? [
    'Maze M: dashed rows are passages. You start on the passage with "start". Box pins X.i let you enter; outer pins i let you leave.',
    'Enter box A at A.4. Inside A you stand on the passage of outer pin 4. One box entered.',
    'From that passage, enter box B at B.1. Now you are inside A, then B: two boxes.',
    'Reach outer pin 2 and leave. You leave the last box entered, B, and return to the passage of B.2.',
    'Enter box D at D.3. You stand on the passage of outer pin 3, inside A, then D.',
    'With limit d = 2, entering C at C.5 is forbidden: two boxes are already entered.',
    'Leaving at outer pin 3 exits D (the last box entered), back to the passage of D.3.',
    'This was just one try. For d = 1, 2, 3, can you escape from start to the outside?'
  ] : [
    '迷路M です。点線の行が通路で、start の通路から始めます。箱の出入口 X.i から入り、外枠の出入口 i から出ます。',
    'A.4 から箱A に入ります。A の中の、外枠の出入口4の通路に立ちます。入っている箱は1個です。',
    'その通路の B.1 から箱B に入ります。A の中の B の中にいて、入っている箱は2個です。',
    '外枠の出入口2 から出ます。出るのは最後に入った B で、B.2 の通路に戻ります。',
    'D.3 から箱D に入ります。A の中の D の中で、外枠の出入口3の通路に立ちます。',
    '上限 d=2 なら、ここで C.5 から箱C には入れません。すでに2個の箱に入っているからです。',
    '外枠の出入口3 から出ると、最後に入った D から出て、D.3 の通路に戻ります。',
    'これは試しの一例です。d=1, 2, 3 のそれぞれで、start から外へ脱出できるでしょうか。'
  ];
  var L = en ? ['Moves', 'Boxes', 'Inside'] : ['手数', '箱の数', '位置'];
  var out = en ? 'outer' : '外';
  var spec = [[s0, 0, null, null], [s1, 1, 'A.4', null], [s2, 2, 'B.1', null], [s3, 3, '2', null],
    [s4, 4, 'D.3', null], [s4, 4, null, 'C.5'], [s6, 5, '3', null], [s6, 5, null, null]];
  var frames = spec.map(function (f, i) {
    return { st: f[0], hl: f[2], no: f[3], caption: C[i],
      stats: [[L[0], String(f[1])], [L[1], String(f[0].s.length)], [L[2], [out].concat(f[0].s).join('›')]] };
  });
  var stage = document.createElement('div');
  stage.className = 'rm-stage dm-rm-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    stage.innerHTML = '';
    WIRES.forEach(function (ws, k) {
      var row = document.createElement('div');
      row.className = 'rm-wire' + (k === fr.st.w ? ' rm-cur' : '');
      ws.forEach(function (p) {
        var c = document.createElement('span');
        c.className = 'rm-pt' + (p.indexOf('.') > 0 ? ' rm-box' : p === 'start' ? ' rm-start' : ' rm-outer') +
          (p === fr.hl ? ' rm-hl' : '') + (p === fr.no ? ' rm-hl rm-no' : '');
        c.textContent = p;
        row.appendChild(c);
      });
      stage.appendChild(row);
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
