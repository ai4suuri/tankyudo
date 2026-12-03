/* Demo: rules on a 2x3 board.
   Verified (xcheck.js, two independent region/rectangle computations):
   000000 -> 1 region, rectangle; 100000, 100400, 120400 -> 1 region, not a rectangle;
   300010 -> 3 regions (half-cell triangle, 1x1 square, 3.5-cell region), only the square is a rectangle.
   None of the shown boards is a valid painting other than the all-white one. */
(function () {
  function start() {
    var root = document.getElementById('shakashaka-count-demo');
    if (!root || !window.pzDemo || !window.skShaka) return;
    var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
    var L = en ? ['White regions', 'Rectangles', 'Valid'] : ['白い領域', '長方形', '正しい'];
    var Y = en ? 'yes' : 'はい', N = en ? 'no' : 'いいえ';
    var C = en ? [
      'A 2×3 board, all white. Outside is a black wall. The whole white part is one region, and it is a rectangle.',
      'Paint the top-left half of cell (1,1) black. The single white region now has a cut corner: not a rectangle.',
      'Also paint the bottom-left half of cell (2,1). Still one region, still not a rectangle.',
      'Also paint the top-right half of cell (1,2). The region is still not a rectangle, so this painting is not valid.',
      'Another painting. White pieces that touch only at a corner point are separate regions: here there are 3.',
      'The 1×1 white square on the lower left is a rectangle. The small white triangle above it is not.',
      'Back to the blank 2×3 board. How many valid paintings does it have, and how does the count change with m and n?'
    ] : [
      '2行3列の盤で、全部白の状態です。盤の外は黒い壁です。白い部分は一つの領域で、長方形です。',
      '左上のマスの左上半分を黒にします。白い領域は角が欠け、長方形ではなくなります。',
      '左下のマスの左下半分も黒にします。領域は一つのままで、長方形ではありません。',
      '上段中央のマスの右上半分も黒にします。まだ長方形でないので、正しい塗り方ではありません。',
      '別の塗り方です。点だけで接する白い部分は別の領域とみなすので、白い領域は3つです。',
      '左下の1マスの白い正方形は長方形です。その上の小さな白い三角形は長方形ではありません。',
      '何も塗らない2行3列の盤に戻ります。正しい塗り方は何通りあり、m, n でどう変わるでしょうか。'
    ];
    var B = ['000000', '100000', '100400', '120400', '300010', '300010', '000000'];
    var frames = B.map(function (s, i) {
      var g = s.split('').map(Number), R = window.skShaka.regions(g, 2, 3);
      var k = R.filter(function (r) { return r.rect; }).length;
      return { g: g, focus: i === 5, caption: C[i], stats: [[L[0], R.length], [L[1], k], [L[2], k === R.length ? Y : N]] };
    });
    var stage = document.createElement('div');
    stage.className = 'sk-stage dm-sk-stage';
    stage.setAttribute('aria-hidden', 'true');
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'sk-svg');
    stage.appendChild(svg);
    window.pzDemo(root, {
      stage: stage, frames: frames,
      draw: function (f) {
        window.skShaka.draw(svg, f.g, 2, 3, {
          mark: !f.focus,
          focus: f.focus ? function (R) { for (var i = 0; i < R.length; i++) if (R[i].rect) return i; return -1; } : null
        });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
