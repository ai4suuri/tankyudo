(function () {
  var root = document.getElementById("bottle-swap-mastermind-viewer");
  if (!root) return;
  var en = (document.documentElement.lang || "").slice(0, 2) === "en";
  var L = en ? {
    n: "n", T: "guesses T", ok: "identified", all: "all secrets distinguished",
    hint: "Swap neighbors to add guesses. Secrets with equal score tuples cannot be told apart.",
    minus: "fewer bottles", plus: "more bottles", undo: "Undo", reset: "Reset",
    swap: function (i) { return "swap positions " + i + " and " + (i + 1); }
  } : {
    n: "n", T: "推測 T", ok: "特定できる秘密", all: "すべて区別できる",
    hint: "隣を入れ替えて推測を足します。得点の組が同じ秘密どうしは区別できません。",
    minus: "瓶を減らす", plus: "瓶を増やす", undo: "1つ戻す", reset: "最初から",
    swap: function (i) { return i + "番目と" + (i + 1) + "番目を入れ替え"; }
  };
  var COLORS = ["#e53935", "#1e88e5", "#43a047", "#fdd835", "#8e24aa", "#fb8c00"];

  // pure: all permutations of 1..n
  function perms(n) {
    var out = [];
    (function rec(a, used) {
      if (a.length === n) { out.push(a.slice()); return; }
      for (var v = 1; v <= n; v++) if (!used[v]) { used[v] = 1; a.push(v); rec(a, used); a.pop(); used[v] = 0; }
    })([], {});
    return out;
  }
  function score(p, s) { var c = 0; for (var i = 0; i < p.length; i++) if (p[i] === s[i]) c++; return c; }
  // pure: number of secrets whose score tuple is unique
  function identified(seq, n) {
    var cnt = {}, S = perms(n), keys = S.map(function (s) {
      return seq.map(function (p) { return score(p, s); }).join(",");
    });
    keys.forEach(function (k) { cnt[k] = (cnt[k] || 0) + 1; });
    return { uniq: keys.filter(function (k) { return cnt[k] === 1; }).length, total: S.length };
  }

  var n = 3, seq;
  function reset() { var p = []; for (var i = 1; i <= n; i++) p.push(i); seq = [p]; }
  reset();

  root.innerHTML = "";
  var stats = el("div", "vw-stats"); stats.setAttribute("aria-live", "polite");
  var stage = el("div", "vw-stage bsm-stage");
  var hint = el("div", "vw-hint"); hint.textContent = L.hint;
  var ctr = el("div", "vw-controls");
  var r1 = el("div", "vw-row"), r2 = el("div", "vw-row bsm-swaps"), r3 = el("div", "vw-row");
  ctr.appendChild(r1); ctr.appendChild(r2); ctr.appendChild(r3);
  [stats, stage, hint, ctr].forEach(function (e) { root.appendChild(e); });
  var bm = btn("−", L.minus, function () { if (n > 2) { n--; reset(); build(); } });
  var nl = el("span", "bsm-n");
  var bp = btn("+", L.plus, function () { if (n < 6) { n++; reset(); build(); } });
  r1.appendChild(bm); r1.appendChild(nl); r1.appendChild(bp);
  r3.appendChild(btn(L.undo, L.undo, function () { if (seq.length > 1) { seq.pop(); render(); } }));
  r3.appendChild(btn(L.reset, L.reset, function () { reset(); render(); }));

  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function btn(txt, label, f) {
    var b = el("button", "vw-btn"); b.type = "button"; b.textContent = txt;
    b.setAttribute("aria-label", label); b.addEventListener("click", f); return b;
  }
  function build() {
    r2.innerHTML = "";
    for (var i = 1; i < n; i++) (function (i) {
      r2.appendChild(btn(i + "↔" + (i + 1), L.swap(i), function () {
        if (seq.length >= 40) return;
        var p = seq[seq.length - 1].slice(); var t = p[i - 1]; p[i - 1] = p[i]; p[i] = t;
        seq.push(p); render();
      }));
    })(i);
    render();
  }
  function render() {
    nl.textContent = "n = " + n;
    var r = identified(seq, n);
    stats.textContent = L.T + " = " + seq.length + "　" + L.ok + " " + r.uniq + " / " + r.total +
      (r.uniq === r.total ? "　✓ " + L.all : "");
    draw();
  }
  function draw() {
    stage.innerHTML = "";
    var h = stage.clientHeight || 300, rowH = 30, max = Math.max(1, Math.floor((h - 8) / rowH));
    var start = Math.max(0, seq.length - max);
    for (var t = start; t < seq.length; t++) {
      var row = el("div", "bsm-row"), lab = el("span", "bsm-lab");
      lab.textContent = "P" + (t + 1); row.appendChild(lab);
      seq[t].forEach(function (v) {
        var b = el("span", "bsm-bottle"); b.style.background = COLORS[v - 1]; b.textContent = v; row.appendChild(b);
      });
      stage.appendChild(row);
    }
  }
  if (window.ResizeObserver) new ResizeObserver(draw).observe(stage);
  build();
})();
