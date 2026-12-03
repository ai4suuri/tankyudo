(function () {
  "use strict";
  // 中核の計算：輪（n 点）で、選んだ点の集まり S から塗られる点を返す（最短の道はすべて）
  function covered(n, S) {
    var d = function (a, b) { var x = ((a - b) % n + n) % n; return Math.min(x, n - x); };
    var c = new Array(n).fill(false);
    S.forEach(function (a) {
      c[a] = true;
      S.forEach(function (b) {
        for (var v = 0; v < n; v++) if (d(a, v) + d(v, b) === d(a, b)) c[v] = true;
      });
    });
    return c;
  }
  if (typeof module !== "undefined") { module.exports = { covered: covered }; return; }

  var root = document.getElementById("cycle-interval-game-viewer");
  if (!root) return;
  var ja = (document.documentElement.lang || "").indexOf("ja") === 0;
  var T = ja ? {
    sel: "選んだ点", turn: "番", alice: "アリス", bob: "ボブ", n: "点の数",
    first: "先手", reset: "やり直す", undo: "一手戻す", end: "終了",
    hint: "まだ塗られていない点を押して選びます。塗られた点は選べません。",
    over: "すべて塗られました。選んだ点の総数を数えましょう。",
    pt: "点"
  } : {
    sel: "Chosen", turn: "to move", alice: "Alice", bob: "Bob", n: "Points",
    first: "First", reset: "Reset", undo: "Undo", end: "Over",
    hint: "Click an unpainted point to choose it. Painted points cannot be chosen.",
    over: "Every point is painted. Count how many points were chosen.",
    pt: "point"
  };
  var n = 6, firstAlice = true, S = [];
  root.classList.add("cig-root");
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage cig-stage"></div>' +
    '<div class="vw-hint"></div><div class="vw-controls">' +
    '<div class="vw-row"><button class="vw-btn" data-a="nm">−</button><span class="cig-n"></span><button class="vw-btn" data-a="np">+</button></div>' +
    '<div class="vw-row"><button class="vw-btn vw-swap" data-a="first"><span class="cig-s1"></span><span class="cig-s2"></span></button>' +
    '<button class="vw-btn" data-a="undo"></button><button class="vw-btn" data-a="reset"></button></div></div>';
  var stats = root.querySelector(".vw-stats"), stage = root.querySelector(".vw-stage"), hint = root.querySelector(".vw-hint");
  var q = function (a) { return root.querySelector('[data-a="' + a + '"]'); };
  q("nm").setAttribute("aria-label", T.n + " −1"); q("np").setAttribute("aria-label", T.n + " +1");
  q("undo").textContent = T.undo; q("reset").textContent = T.reset;
  var s1 = root.querySelector(".cig-s1"), s2 = root.querySelector(".cig-s2");

  function mover() { return (S.length % 2 === 0) === firstAlice ? T.alice : T.bob; }
  function render() {
    var c = covered(n, S), done = c.every(Boolean);
    stats.textContent = T.sel + ": " + S.length + " ／ " + (done ? T.end : mover() + " " + T.turn);
    hint.textContent = done ? T.over : T.hint;
    root.querySelector(".cig-n").textContent = T.n + " " + n;
    s1.textContent = T.first + ": " + (firstAlice ? T.alice : T.bob);
    s2.textContent = T.first + ": " + (firstAlice ? T.bob : T.alice);
    s1.style.visibility = "visible"; s2.style.visibility = "hidden";
    var w = stage.clientWidth || 300, h = stage.clientHeight || 260, size = Math.min(w, h);
    var R = size * 0.38, cx = w / 2, cy = h / 2, r = Math.max(10, Math.min(18, size * 0.35 / n * 2));
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", w); svg.setAttribute("height", h);
    var P = [];
    for (var i = 0; i < n; i++) { var t = -Math.PI / 2 + 2 * Math.PI * i / n; P.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); }
    for (i = 0; i < n; i++) {
      var j = (i + 1) % n, ln = document.createElementNS(ns, "line");
      ln.setAttribute("x1", P[i][0]); ln.setAttribute("y1", P[i][1]); ln.setAttribute("x2", P[j][0]); ln.setAttribute("y2", P[j][1]);
      ln.setAttribute("class", "cig-edge"); svg.appendChild(ln);
    }
    for (i = 0; i < n; i++) {
      var g = document.createElementNS(ns, "g"), k = S.indexOf(i);
      var cl = "cig-node" + (c[i] ? " cig-painted" : "") + (k >= 0 ? (((k % 2 === 0) === firstAlice) ? " cig-a" : " cig-b") : "");
      g.setAttribute("class", cl);
      if (!c[i] && !done) { g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); }
      g.setAttribute("aria-label", T.pt + " " + (i + 1) + (k >= 0 ? " (" + (k + 1) + ")" : ""));
      var ci = document.createElementNS(ns, "circle");
      ci.setAttribute("cx", P[i][0]); ci.setAttribute("cy", P[i][1]); ci.setAttribute("r", r);
      g.appendChild(ci);
      if (k >= 0) {
        var tx = document.createElementNS(ns, "text");
        tx.setAttribute("x", P[i][0]); tx.setAttribute("y", P[i][1]); tx.textContent = (k + 1);
        g.appendChild(tx);
      }
      (function (v, ok) {
        if (!ok) return;
        g.addEventListener("click", function () { S.push(v); render(); });
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); S.push(v); render(); } });
      })(i, !c[i] && !done);
      svg.appendChild(g);
    }
    stage.innerHTML = ""; stage.appendChild(svg);
  }
  q("nm").onclick = function () { if (n > 3) { n--; S = []; render(); } };
  q("np").onclick = function () { if (n < 16) { n++; S = []; render(); } };
  q("first").onclick = function () { firstAlice = !firstAlice; S = []; render(); };
  q("undo").onclick = function () { S.pop(); render(); };
  q("reset").onclick = function () { S = []; render(); };
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
