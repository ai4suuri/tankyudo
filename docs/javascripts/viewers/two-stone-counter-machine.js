(function () {
  var root = document.getElementById("two-stone-counter-machine-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var T = en ? {
    steps: "Moves", at: "Next", end: "Halted", box: "Box",
    hint: "Set m and n, then run the machine one move at a time. A check takes 2 stones (or the last 1).",
    step: "1 move", run: "Run to end", reset: "Reset", dec: "decrease", inc: "increase"
  } : {
    steps: "手数", at: "次", end: "終了", box: "箱",
    hint: "m と n を決めて1手ずつ動かします。「調べる」は石を2個（1個なら1個）取り出します。",
    step: "1手進める", run: "最後まで", reset: "最初に戻す", dec: "減らす", inc: "増やす"
  };

  // 純粋な関数：状態 {r, pc, steps, done} から1手進めた状態を返す
  // pc: A, B, C は「調べる」, B0/B3/C1 は「入れる」
  function step(s) {
    if (s.done) return s;
    var r = s.r.slice(), pc = s.pc, done = false;
    function test(i) { if (r[i] === 0) return false; r[i] -= Math.min(2, r[i]); return true; }
    if (pc === "A") { if (test(2)) pc = "B"; else done = true; }
    else if (pc === "B") pc = test(1) ? "B0" : "C";
    else if (pc === "B0") { r[0]++; pc = "B3"; }
    else if (pc === "B3") { r[3]++; pc = "B"; }
    else if (pc === "C") pc = test(3) ? "C1" : "A";
    else if (pc === "C1") { r[1]++; pc = "C"; }
    return { r: r, pc: pc, steps: s.steps + 1, done: done };
  }
  function init(m, n) { return { r: [0, m, n, 0], pc: "A", steps: 0, done: false }; }
  window.__bxStep = step; window.__bxInit = init;

  var m = 1, n = 1, st = init(m, n);
  root.classList.add("bx-root");
  root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage bx-stage"></div>' +
    '<div class="vw-hint"></div><div class="vw-controls"></div>';
  var stats = root.querySelector(".vw-stats"), stage = root.querySelector(".vw-stage");
  root.querySelector(".vw-hint").textContent = T.hint;
  var ctr = root.querySelector(".vw-controls");
  function btn(row, label, aria, fn) {
    var b = document.createElement("button"); b.type = "button"; b.className = "vw-btn";
    b.textContent = label; b.setAttribute("aria-label", aria); b.addEventListener("click", fn); row.appendChild(b); return b;
  }
  function row() { var d = document.createElement("div"); d.className = "vw-row"; ctr.appendChild(d); return d; }
  var r1 = row();
  var lm = document.createElement("span"), ln = document.createElement("span");
  lm.className = ln.className = "bx-val";
  btn(r1, "−", "m " + T.dec, function () { if (m > 0) { m--; reset(); } });
  r1.appendChild(lm);
  btn(r1, "+", "m " + T.inc, function () { if (m < 9) { m++; reset(); } });
  btn(r1, "−", "n " + T.dec, function () { if (n > 0) { n--; reset(); } });
  r1.appendChild(ln);
  btn(r1, "+", "n " + T.inc, function () { if (n < 9) { n++; reset(); } });
  var r2 = row();
  btn(r2, T.step, T.step, function () { st = step(st); render(); });
  btn(r2, T.run, T.run, function () { var k = 0; while (!st.done && k++ < 100000) st = step(st); render(); });
  btn(r2, T.reset, T.reset, reset);
  function reset() { st = init(m, n); render(); }

  var LABEL = en ? { A: "(A) check box 2", B: "(B) check box 1", B0: "(B) put in box 0", B3: "(B) put in box 3", C: "(C) check box 3", C1: "(C) put in box 1" }
    : { A: "(A) 箱2を調べる", B: "(B) 箱1を調べる", B0: "(B) 箱0に入れる", B3: "(B) 箱3に入れる", C: "(C) 箱3を調べる", C1: "(C) 箱1に入れる" };
  window.__bxLabel = LABEL;

  function render() {
    lm.textContent = "m=" + m; ln.textContent = "n=" + n;
    stats.textContent = T.steps + " " + st.steps + " ・ " + (st.done ? T.end : T.at + " " + LABEL[st.pc]);
    drawBoxes(stage, st.r, st.done ? null : st.pc, T.box);
  }
  function drawBoxes(el, r, pc, boxWord) {
    var act = pc ? { A: 2, B: 1, B0: 0, B3: 3, C: 3, C1: 1 }[pc] : -1;
    var w = el.clientWidth || 400;
    var size = Math.max(5, Math.min(12, Math.floor((w / 4 - 30) / 7)));
    var html = "";
    for (var i = 0; i < 4; i++) {
      var dots = "", k = Math.min(r[i], 40);
      for (var j = 0; j < k; j++) dots += '<span class="bx-stone" style="width:' + size + "px;height:" + size + 'px"></span>';
      html += '<div class="bx-box' + (i === act ? " bx-act" : "") + '"><div class="bx-name">' + boxWord + i +
        '</div><div class="bx-pile">' + dots + (r[i] > 40 ? "…" : "") + '</div><div class="bx-count">' + r[i] + "</div></div>";
    }
    el.innerHTML = html;
  }
  window.__bxDraw = drawBoxes;
  new ResizeObserver(function () { render(); }).observe(stage);
  render();
})();
