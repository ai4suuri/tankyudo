/* デモ：2行3列、上の行 1,2,1、下の行が伏せ。
 * 下の行の地雷の選び方を一つずつ当てはめ、各開いたマスの数と実際の地雷の数を比べる。
 * 確かめたこと：各コマの「合わない数」は clueCounts で計算し、test_demo.js と verify2.py（総当たり）で照合した。
 * 選び方 (左,中,右)：100→2個合わない、110→1、010→1、101→0、111→3、000→3。
 */
(function () {
  var TOP = [1, 2, 1];
  function clueCounts(m) { // m: 下の行 [0/1,0/1,0/1] → 各開いたマスの周りの地雷数
    return TOP.map(function (_, i) { var k = 0; for (var j = i - 1; j <= i + 1; j++) if (j >= 0 && j < 3 && m[j]) k++; return k; });
  }
  function badCount(m) { var c = clueCounts(m), n = 0; for (var i = 0; i < 3; i++) if (c[i] !== TOP[i]) n++; return n; }
  if (typeof module !== 'undefined') { module.exports = { clueCounts: clueCounts, badCount: badCount }; return; }
  var root = document.getElementById('minesweeper-mine-count-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var seq = [null, [0,0,0], [1,0,0], [1,1,0], [0,1,0], [1,0,1], [1,1,1], null];
  var capJa = [
    '上の行は開いたマスで 1,2,1。下の3マスは伏せてあり、地雷を置くかどうかを選びます。',
    '地雷なし。どの数も周りの地雷 0 個と合わず、赤くなります。',
    '左下に地雷。左の 1 は合いますが、中の 2 と右の 1 は合いません。',
    '中下にも地雷を足すと、左の 1 の周りが 2 個になり、合わなくなります。',
    '中下だけ。左と右の 1 は合いますが、中の 2 の周りは 1 個です。',
    '左下と右下。三つの数がすべて合いました。これは数に合う置き方の一つです。',
    '三つとも地雷。左右の 1 は周りが 2 個、中の 2 は 3 個になり、どれも合いません。',
    '下の3マスの選び方は全部で 8 通り。そのうち数がすべて合うのは何通りでしょうか。'
  ];
  var capEn = [
    'The top row is uncovered: 1, 2, 1. The three bottom cells are covered; we choose which get a mine.',
    'No mines. No number matches its 0 surrounding mines, so all turn red.',
    'Mine at bottom-left. The left 1 matches, but the middle 2 and right 1 do not.',
    'Adding a mine at bottom-middle gives the left 1 two mines around it, so it no longer matches.',
    'Only bottom-middle. Both 1s match, but the middle 2 sees just one mine.',
    'Bottom-left and bottom-right. All three numbers match: this is one placement that fits.',
    'All three are mines. Each 1 sees two mines and the 2 sees three, so none match.',
    'There are 8 ways to choose among the bottom three cells. How many make every number match?'
  ];
  var frames = seq.map(function (m, i) {
    var mm = m || [0, 0, 0];
    var mc = mm[0] + mm[1] + mm[2];
    return {
      m: mm, show: !!m,
      caption: (en ? capEn : capJa)[i],
      stats: [[en ? 'Mines' : '地雷の数', m ? String(mc) : '–'], [en ? 'Wrong numbers' : '合わない数', m ? String(badCount(mm)) : '–']]
    };
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage msc-stage';
  stage.setAttribute('aria-hidden', 'true');
  var grid = document.createElement('div');
  grid.className = 'msc-grid dm-msc-grid';
  stage.appendChild(grid);
  function draw(f) {
    var s = Math.max(36, Math.min(64, Math.floor((stage.clientWidth - 20) / 3)));
    grid.style.setProperty('--msc-s', s + 'px');
    grid.innerHTML = '';
    var cc = clueCounts(f.m);
    for (var i = 0; i < 6; i++) {
      var d = document.createElement('div');
      if (i < 3) {
        d.className = 'msc-cell msc-open' + (f.show && cc[i] !== TOP[i] ? ' msc-bad' : '');
        d.textContent = TOP[i];
      } else {
        var mine = f.m[i - 3];
        d.className = 'msc-cell msc-cov' + (mine ? ' msc-mine' : '');
        d.textContent = mine ? '●' : '';
      }
      grid.appendChild(d);
    }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
