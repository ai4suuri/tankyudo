(function () {
  var root = document.getElementById("arrow-corridor-dimples-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var T = en ? {
    moves: "Moves", card: "Card", st: "Status", play: "playing", dead: "hit by the arrow", goal: "reached G",
    hint: "Move with the arrow keys or buttons. Red = in range. Bars over the board show the card.",
    n: "Length n", d: "Dimple gap", undo: "Undo", reset: "Reset",
    up: "Up", down: "Down", left: "Left", right: "Right", board: "Board"
  } : {
    moves: "手数", card: "札", st: "状態", play: "進行中", dead: "矢に当たった", goal: "ゴールに到達",
    hint: "矢印キーかボタンで駒を動かします。赤いマスが射程です。",
    n: "通路の長さ n", d: "くぼみの間隔", undo: "1手戻す", reset: "最初から",
    up: "上", down: "下", left: "左", right: "右", board: "盤"
  };
  // pure rules
  function floors(n, d) {
    var f = {}; f["2,1"] = 1;
    for (var c = 1; c <= n; c++) { f["1," + c] = 1; if ((c - 1) % d === 0) f["0," + c] = 1; }
    return f;
  }
  function step(n, d, s, dr, dc) {
    var r = s.r + dr, c = s.c + dc;
    if (!floors(n, d)[r + "," + c]) return null;
    var inr = r === 1;
    if (inr && s.t === 1) return { r: r, c: c, t: s.t, dead: true };
    var u = s.t ? (s.t + 1) % 6 : 0;
    if (inr && u === 0) u = 1;
    return { r: r, c: c, t: u, dead: false, goal: r === 1 && c === n };
  }
  var n = 4, d = 3, hist;
  function reset() { hist = [{ r: 2, c: 1, t: 0 }]; }
  reset();
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var stats = el("div", "vw-stats acd-stats"); stats.setAttribute("aria-live", "polite");
  var stage = el("div", "vw-stage acd-stage"); stage.tabIndex = 0; stage.setAttribute("aria-label", T.board);
  var hint = el("div", "vw-hint", T.hint);
  var ctr = el("div", "vw-controls");
  function btn(label, fn) { var b = el("button", "vw-btn", label); b.type = "button"; b.setAttribute("aria-label", label); b.onclick = fn; return b; }
  var r1 = el("div", "vw-row"), r2 = el("div", "vw-row"), r3 = el("div", "vw-row");
  function mv(dr, dc) { var s = hist[hist.length - 1]; if (s.dead || s.goal) return; var t = step(n, d, s, dr, dc); if (t) { hist.push(t); render(); } }
  [[T.up, -1, 0], [T.down, 1, 0], [T.left, 0, -1], [T.right, 0, 1]].forEach(function (a) { r1.appendChild(btn(a[0], function () { mv(a[1], a[2]); })); });
  r2.appendChild(btn(T.undo, function () { if (hist.length > 1) { hist.pop(); render(); } }));
  r2.appendChild(btn(T.reset, function () { reset(); render(); }));
  var nl = el("span", "acd-lab"), dl = el("span", "acd-lab");
  r3.appendChild(btn("n −", function () { if (n > 2) { n--; reset(); render(); } }));
  r3.appendChild(nl);
  r3.appendChild(btn("n +", function () { if (n < 12) { n++; reset(); render(); } }));
  r3.appendChild(btn("d −", function () { if (d > 2) { d--; reset(); render(); } }));
  r3.appendChild(dl);
  r3.appendChild(btn("d +", function () { if (d < 5) { d++; reset(); render(); } }));
  ctr.appendChild(r1); ctr.appendChild(r2); ctr.appendChild(r3);
  root.className += " acd-root";
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);
  stage.addEventListener("keydown", function (e) {
    var m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (m) { e.preventDefault(); mv(m[0], m[1]); }
  });
  function render() {
    var s = hist[hist.length - 1];
    stats.textContent = T.moves + ": " + (hist.length - 1) + "　" + T.card + ": " + s.t + "　" + T.st + ": " + (s.dead ? T.dead : s.goal ? T.goal : T.play);
    nl.textContent = "n=" + n; dl.textContent = "d=" + d;
    var W = stage.clientWidth || 400, cols = 14;
    var cs = Math.max(18, Math.min(40, Math.floor((W - 8) / cols)));
    var f = floors(n, d);
    stage.innerHTML = "";
    var g = el("div", "acd-grid");
    g.style.gridTemplateColumns = "repeat(" + (n + 2) + "," + cs + "px)";
    for (var r = 0; r < 3; r++) for (var c = 0; c < n + 2; c++) {
      var k = el("div", "acd-cell");
      k.style.width = k.style.height = cs + "px"; k.style.fontSize = Math.floor(cs * 0.5) + "px";
      if (r === 1 && c === 0) { k.className += " acd-bow"; k.textContent = "▶" + s.t; }
      else if (f[r + "," + c]) {
        k.className += " acd-floor" + (r === 1 ? " acd-range" : "");
        if (r === 2) k.textContent = "S";
        if (r === 1 && c === n) k.textContent = "G";
      } else k.className += " acd-wall";
      if (r === s.r && c === s.c) { var p = el("div", "acd-piece" + (s.dead ? " acd-deadp" : "")); k.appendChild(p); }
      g.appendChild(k);
    }
    stage.appendChild(g);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
