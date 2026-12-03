/* Demo: one sample sequence A, B, A, A from (0,0) (just one of many sequences).
   Checked with verify.py (python, separate code): gains 16, 17, 16, 15;
   states (16,-16), (-1,1), (15,-15), (30,-30). Raw values: 17.47→17, 16.09→16, 14.62→15. */
(function () {
  var root = document.getElementById('elo-two-players-rounding-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  function gain(w, l) { return Math.floor(32 / (1 + Math.pow(10, (w - l) / 400)) + 0.5); }
  function raw(w, l) { return 32 / (1 + Math.pow(10, (w - l) / 400)); }
  var seq = ['A', 'B', 'A', 'A'], st = [[0, 0]];
  seq.forEach(function (w) {
    var s = st[st.length - 1], g = w === 'A' ? gain(s[0], s[1]) : gain(s[1], s[0]);
    st.push(w === 'A' ? [s[0] + g, s[1] - g] : [s[0] - g, s[1] + g]);
  });
  function f(x) { return x.toFixed(2); }
  var J = [
    'A と B が 0 点から始めます。勝者は 32÷(1+10^((勝者−敗者)/400)) を四捨五入した点を敗者からもらいます。',
    '1試合目は A の勝ち。同点なので 32÷2＝16 点を A がもらいます。',
    '2試合目は B の勝ち。B は 32 点低いので ' + f(raw(-16, 16)) + ' → ' + gain(-16, 16) + ' 点。低い方が勝つと多くもらえます。',
    '3試合目は A の勝ち。差 2 点で ' + f(raw(-1, 1)) + ' → ' + gain(-1, 1) + ' 点です。',
    '4試合目も A の勝ち。A が 30 点高いので ' + f(raw(15, -15)) + ' → 四捨五入で ' + gain(15, -15) + ' 点だけ。高い方が勝つともらえる点は減ります。',
    'これは勝敗の並びの一例です。並びを変えると、4試合後の高い方の点はどこまで上げられるでしょうか。'
  ];
  var E = [
    'A and B start at 0. The winner takes 32÷(1+10^((winner−loser)/400)) points from the loser, rounded.',
    'Game 1: A wins. Scores are equal, so A takes 32÷2 = 16.',
    'Game 2: B wins. B is 32 lower, so ' + f(raw(-16, 16)) + ' → ' + gain(-16, 16) + '. The lower player gains more by winning.',
    'Game 3: A wins. The gap is 2, so ' + f(raw(-1, 1)) + ' → ' + gain(-1, 1) + '.',
    'Game 4: A wins again. A is 30 higher, so ' + f(raw(15, -15)) + ' → only ' + gain(15, -15) + ' after rounding. The higher player gains less.',
    'This is just one sequence of results. By changing the order, how high can the higher score be after 4 games?'
  ];
  var frames = [0, 1, 2, 3, 4, 4].map(function (i, k) {
    var s = st[i];
    return { s: s, caption: (en ? E : J)[k],
      stats: [[en ? 'Games' : '試合', String(i)], ['A', String(s[0])], ['B', String(s[1])]] };
  });
  var stage = document.createElement('div');
  stage.className = 'elv-stage dm-elv-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(fr) {
    var W = stage.clientWidth || 400, R = 32;
    stage.innerHTML = '';
    var line = document.createElement('div'); line.className = 'elv-line'; stage.appendChild(line);
    function x(v) { return (20 + (v + R) / (2 * R) * (W - 40)) + 'px'; }
    [-32, 0, 32].forEach(function (v) {
      var t = document.createElement('div'); t.className = 'elv-tick'; t.style.left = x(v); t.textContent = v; stage.appendChild(t);
    });
    [['A', fr.s[0], 'elv-a'], ['B', fr.s[1], 'elv-b']].forEach(function (p) {
      var d = document.createElement('div'); d.className = 'elv-dot ' + p[2]; d.style.left = x(p[1]); d.textContent = p[0]; stage.appendChild(d);
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
