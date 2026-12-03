(function () {
  var root = document.getElementById("guillotine-cut-2x3-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").indexOf("en") === 0;
  var T = en ? {
    pieces: "Pieces", good: "2×3 pieces", size: "Sheet",
    hint: "Pick a direction, then click a cell: the piece holding it is cut along the line just before that cell.",
    v: "Vertical cut", h: "Horizontal cut", reset: "Reset", rows: "Rows", cols: "Cols", undo: "Undo",
    cell: function (r, c) { return "row " + (r + 1) + ", column " + (c + 1); }
  } : {
    pieces: "紙片", good: "2×3の紙片", size: "紙",
    hint: "切る向きを選んでマスを押すと、そのマスを含む紙片が、マスの手前の線で端から端まで切れます。",
    v: "縦に切る", h: "横に切る", reset: "やり直す", rows: "縦", cols: "横", undo: "一つ戻す",
    cell: function (r, c) { return (r + 1) + "行" + (c + 1) + "列"; }
  };
  // pure core: cut piece list
  function cut(pieces, r, c, vertical) {
    for (var i = 0; i < pieces.length; i++) {
      var p = pieces[i];
      if (r >= p.r && r < p.r + p.h && c >= p.c && c < p.c + p.w) {
        var out = pieces.slice(0, i).concat(pieces.slice(i + 1));
        if (vertical) { var k = c - p.c; if (k < 1) return null;
          out.push({ r: p.r, c: p.c, h: p.h, w: k }, { r: p.r, c: c, h: p.h, w: p.w - k }); }
        else { var m = r - p.r; if (m < 1) return null;
          out.push({ r: p.r, c: p.c, h: m, w: p.w }, { r: r, c: p.c, h: p.h - m, w: p.w }); }
        return out;
      }
    }
    return null;
  }
  function isGood(p) { return (p.h === 2 && p.w === 3) || (p.h === 3 && p.w === 2); }
  var L = 5, W = 5, vertical = true, pieces, hist;
  function init() { pieces = [{ r: 0, c: 0, h: L, w: W }]; hist = []; }
  init();
  root.className += " vw gc";
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage gc-stage"></div>' +
    '<div class="vw-hint">' + T.hint + '</div><div class="vw-controls">' +
    '<div class="vw-row"><button class="vw-btn vw-swap gc-mode"><span>' + T.v + '</span><span>' + T.h + '</span></button>' +
    '<button class="vw-btn gc-undo">' + T.undo + '</button><button class="vw-btn gc-reset">' + T.reset + '</button></div>' +
    '<div class="vw-row"><label>' + T.rows + ' <select class="gc-L"></select></label> <label>' + T.cols +
    ' <select class="gc-W"></select></label></div></div>';
  var stats = root.querySelector(".vw-stats"), stage = root.querySelector(".vw-stage");
  var selL = root.querySelector(".gc-L"), selW = root.querySelector(".gc-W"), mode = root.querySelector(".gc-mode");
  for (var n = 2; n <= 9; n++) { selL.add(new Option(n, n)); selW.add(new Option(n, n)); }
  selL.value = L; selW.value = W;
  selL.setAttribute("aria-label", T.rows); selW.setAttribute("aria-label", T.cols);
  function setMode() { mode.setAttribute("data-state", vertical ? "0" : "1");
    mode.setAttribute("aria-label", vertical ? T.v : T.h); }
  setMode();
  mode.onclick = function () { vertical = !vertical; setMode(); draw(); };
  root.querySelector(".gc-reset").onclick = function () { init(); draw(); };
  root.querySelector(".gc-undo").onclick = function () { if (hist.length) { pieces = hist.pop(); draw(); } };
  selL.onchange = function () { L = +selL.value; init(); draw(); };
  selW.onchange = function () { W = +selW.value; init(); draw(); };
  function draw() {
    var g = pieces.filter(isGood).length;
    stats.textContent = T.size + " " + L + "×" + W + " ・ " + T.pieces + " " + pieces.length + " ・ " + T.good + " " + g;
    var box = stage.clientWidth || 400, hgt = stage.clientHeight || 300;
    var s = Math.floor(Math.min(box / W, hgt / L));
    var html = '<div class="gc-board" style="width:' + s * W + 'px;height:' + s * L + 'px">';
    pieces.forEach(function (p) {
      html += '<div class="gc-piece' + (isGood(p) ? " gc-good" : "") + '" style="left:' + p.c * s + 'px;top:' + p.r * s +
        'px;width:' + p.w * s + 'px;height:' + p.h * s + 'px"></div>';
    });
    for (var r = 0; r < L; r++) for (var c = 0; c < W; c++)
      html += '<button class="gc-cell gc-' + (vertical ? "v" : "h") + '" data-r="' + r + '" data-c="' + c + '" aria-label="' +
        T.cell(r, c) + '" style="left:' + c * s + 'px;top:' + r * s + 'px;width:' + s + 'px;height:' + s + 'px"></button>';
    stage.innerHTML = html + "</div>";
  }
  stage.addEventListener("click", function (e) {
    var b = e.target.closest(".gc-cell"); if (!b) return;
    var nx = cut(pieces, +b.dataset.r, +b.dataset.c, vertical);
    if (nx) { hist.push(pieces); pieces = nx; draw();
      var q = stage.querySelector('[data-r="' + b.dataset.r + '"][data-c="' + b.dataset.c + '"]'); if (q) q.focus(); }
  });
  new ResizeObserver(draw).observe(stage);
  draw();
})();
