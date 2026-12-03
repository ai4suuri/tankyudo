(function () {
  "use strict";
  var root = document.getElementById("happy-vertex-random-path-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var T = en ? {
    n: "Dots", turn: "Turn", happy: "Happy dots", games: "Games", avg: "Your average",
    red: "Red (you)", blue: "Blue", done: "Done",
    hint0: "Click an uncolored dot to color it red. Blue then colors a random uncolored dot.",
    hintEnd: "All dots are colored. Happy dots are marked with a ring.",
    minus: "Fewer dots", plus: "More dots", reset: "New game", clear: "Reset average",
    dot: function (i, c) { return "Dot " + i + (c === "R" ? ", red" : c === "B" ? ", blue" : ", uncolored"); }
  } : {
    n: "点の数", turn: "手番", happy: "うれしい点", games: "回数", avg: "あなたの平均",
    red: "アカ（あなた）", blue: "アオ", done: "終了",
    hint0: "塗られていない点を押すと赤に塗ります。続いてアオがでたらめに1点を青に塗ります。",
    hintEnd: "すべて塗られました。うれしい点には輪が付いています。",
    minus: "点を減らす", plus: "点を増やす", reset: "新しく始める", clear: "平均を消す",
    dot: function (i, c) { return "点" + i + (c === "R" ? "、赤" : c === "B" ? "、青" : "、未塗り"); }
  };

  // pure: happy dots of a fully/partially colored path (only red dots whose neighbors are red)
  function happyList(s) {
    var out = [];
    for (var i = 0; i < s.length; i++) {
      if (s[i] !== "R") continue;
      if (i > 0 && s[i - 1] !== "R") continue;
      if (i < s.length - 1 && s[i + 1] !== "R") continue;
      out.push(i);
    }
    return out;
  }

  var n = 5, s = [], games = 0, total = 0, busy = false;
  root.className = "hvp-root";
  root.innerHTML = '<div class="vw-stats hvp-stats" aria-live="polite"></div>' +
    '<div class="vw-stage hvp-stage"></div>' +
    '<div class="vw-hint hvp-hint"></div>' +
    '<div class="vw-controls"><div class="vw-row">' +
    '<button class="vw-btn" data-a="minus">−</button>' +
    '<button class="vw-btn" data-a="plus">+</button>' +
    '<button class="vw-btn" data-a="reset"></button>' +
    '<button class="vw-btn" data-a="clear"></button></div></div>';
  var stats = root.querySelector(".hvp-stats"), stage = root.querySelector(".hvp-stage"), hint = root.querySelector(".hvp-hint");
  var btn = {};
  Array.prototype.forEach.call(root.querySelectorAll("button"), function (b) {
    btn[b.dataset.a] = b; b.setAttribute("aria-label", T[b.dataset.a]);
    if (b.dataset.a === "reset" || b.dataset.a === "clear") b.textContent = T[b.dataset.a];
    b.addEventListener("click", function () { act(b.dataset.a); });
  });
  function free() { var f = []; for (var i = 0; i < n; i++) if (s[i] === ".") f.push(i); return f; }
  function newGame() { s = []; for (var i = 0; i < n; i++) s.push("."); busy = false; render(); }
  function act(a) {
    if (a === "minus" && n > 1) { n--; newGame(); }
    else if (a === "plus" && n < 10) { n++; newGame(); }
    else if (a === "reset") newGame();
    else if (a === "clear") { games = 0; total = 0; render(); }
  }
  function finishIfDone() {
    if (free().length === 0) { games++; total += happyList(s).length; }
  }
  function play(i) {
    if (busy || s[i] !== ".") return;
    s[i] = "R"; finishIfDone(); render();
    var f = free();
    if (!f.length) return;
    busy = true;
    setTimeout(function () {
      var f2 = free(); s[f2[Math.floor(Math.random() * f2.length)]] = "B";
      busy = false; finishIfDone(); render();
    }, 350);
  }
  function render() {
    var f = free(), end = f.length === 0;
    var hp = end ? happyList(s) : [];
    stats.textContent = T.n + " " + n + " ・ " + T.turn + " " + (end ? T.done : busy ? T.blue : T.red) +
      " ・ " + T.happy + " " + (end ? hp.length : "—") + " ・ " + T.games + " " + games +
      " ・ " + T.avg + " " + (games ? (total / games).toFixed(2) : "—");
    hint.textContent = end ? T.hintEnd : T.hint0;
    btn.minus.disabled = n <= 1; btn.plus.disabled = n >= 10;
    draw(hp);
  }
  function draw(hp) {
    var w = stage.clientWidth || 400;
    var gap = Math.min(56, (w - 20) / Math.max(n, 1));
    var r = Math.max(10, Math.min(20, gap * 0.36));
    var h = 120, y = 60, x0 = (w - gap * (n - 1)) / 2;
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", w); svg.setAttribute("height", h); svg.setAttribute("class", "hvp-svg");
    for (var i = 0; i < n - 1; i++) {
      var l = document.createElementNS(NS, "line");
      l.setAttribute("x1", x0 + i * gap); l.setAttribute("x2", x0 + (i + 1) * gap);
      l.setAttribute("y1", y); l.setAttribute("y2", y); l.setAttribute("class", "hvp-edge");
      svg.appendChild(l);
    }
    for (var j = 0; j < n; j++) {
      if (hp.indexOf(j) >= 0) {
        var ring = document.createElementNS(NS, "circle");
        ring.setAttribute("cx", x0 + j * gap); ring.setAttribute("cy", y); ring.setAttribute("r", r + 5);
        ring.setAttribute("class", "hvp-ring"); svg.appendChild(ring);
      }
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", x0 + j * gap); c.setAttribute("cy", y); c.setAttribute("r", r);
      c.setAttribute("class", "hvp-dot " + (s[j] === "R" ? "hvp-red" : s[j] === "B" ? "hvp-blue" : "hvp-free"));
      c.setAttribute("tabindex", s[j] === "." ? "0" : "-1");
      c.setAttribute("role", "button");
      c.setAttribute("aria-label", T.dot(j + 1, s[j]));
      (function (k) {
        c.addEventListener("click", function () { play(k); });
        c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(k); } });
      })(j);
      svg.appendChild(c);
      var t = document.createElementNS(NS, "text");
      t.setAttribute("x", x0 + j * gap); t.setAttribute("y", y + r + 22); t.setAttribute("class", "hvp-label");
      t.textContent = j + 1; svg.appendChild(t);
    }
    stage.innerHTML = ""; stage.appendChild(svg);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(stage);
  newGame();
})();
