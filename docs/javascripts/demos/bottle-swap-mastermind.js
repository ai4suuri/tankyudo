// Demo: n=3, guesses (1,2,3)->(2,1,3)->(2,3,1) (one list only).
// Checked with verify.py (python, separate calc): secret (1,3,2) -> scores [1,0,1],
// secret (3,2,1) -> [1,0,1] (same tuple). score() below recomputes these at load.
(function () {
  var root = document.getElementById("bottle-swap-mastermind-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").slice(0, 2) === "en";
  var COLORS = ["#e53935", "#1e88e5", "#43a047"];
  function score(p, s) { var c = 0; for (var i = 0; i < p.length; i++) if (p[i] === s[i]) c++; return c; }
  var A = [1, 3, 2], B = [3, 2, 1];
  var G = [[1, 2, 3], [2, 1, 3], [2, 3, 1]];
  function sc(s, k) { return G.slice(0, k).map(function (p) { return score(p, s); }); }
  var T = en ? ["guesses", "secret", "scores"] : ["推測", "秘密", "得点"];
  function st(k, s) { return [[T[0], String(k)], [T[1], s.join("")], [T[2], sc(s, k).join(",") || "-"]]; }
  var C = en ? [
    "n=3. The secret (1,3,2) is hidden. The first guess P1 is 1,2,3. Each next guess may only swap two neighbors.",
    "P1 = 1,2,3 matches the secret only at position 1, so the score is 1.",
    "P2 swaps positions 1 and 2: 2,1,3. No bottle matches, so the score is 0.",
    "Swapping positions 1 and 3 (giving 3,2,1) is not allowed: they are not neighbors.",
    "P3 swaps positions 2 and 3: 2,3,1. Score 1. This is just one possible list of guesses.",
    "Now take another secret (3,2,1). The same three guesses score 1, 0, 1 as well.",
    "The two secrets give the same score tuple, so this list cannot tell them apart.",
    "How long must a list be so that every one of the 6 secrets gets its own score tuple?"
  ] : [
    "n=3。秘密 (1,3,2) を隠します。最初の推測 P1 は 1,2,3。次の推測は隣の2本を入れ替えたものだけです。",
    "P1 = 1,2,3 は秘密と1番目だけが一致するので、得点は1です。",
    "P2 は1番目と2番目を入れ替えた 2,1,3。一致する瓶はなく、得点は0です。",
    "1番目と3番目を入れ替えて 3,2,1 にすることは許されません。隣どうしではないからです。",
    "P3 は2番目と3番目を入れ替えた 2,3,1。得点は1。これは推測の列の一つの例にすぎません。",
    "別の秘密 (3,2,1) で同じ3回の推測をすると、得点はやはり 1,0,1 です。",
    "二つの秘密の得点の組が同じなので、この列ではこの二つを区別できません。",
    "6通りの秘密すべてに別々の得点の組を与えるには、列は何回の推測が必要でしょうか。"
  ];
  var frames = [
    { caption: C[0], stats: st(0, A), s: A, k: 1 },
    { caption: C[1], stats: st(1, A), s: A, k: 1 },
    { caption: C[2], stats: st(2, A), s: A, k: 2 },
    { caption: C[3], stats: st(2, A), s: A, k: 2, bad: [3, 2, 1] },
    { caption: C[4], stats: st(3, A), s: A, k: 3 },
    { caption: C[5], stats: st(3, B), s: B, k: 3 },
    { caption: C[6], stats: st(3, B), s: B, k: 3, both: true },
    { caption: C[7], stats: st(3, B), s: B, k: 3 }
  ];
  var stage = document.createElement("div");
  stage.className = "vw-stage bsm-stage";
  stage.setAttribute("aria-hidden", "true");
  function row(lab, p, extra, cls) {
    var r = document.createElement("div"); r.className = "bsm-row";
    var l = document.createElement("span"); l.className = "bsm-lab"; l.textContent = lab; r.appendChild(l);
    p.forEach(function (v) {
      var b = document.createElement("span"); b.className = "bsm-bottle" + (cls ? " " + cls : "");
      b.style.background = COLORS[v - 1]; b.textContent = v; r.appendChild(b);
    });
    if (extra) { var m = document.createElement("span"); m.className = "dm-bsm-mark"; m.textContent = extra; r.appendChild(m); }
    return r;
  }
  function draw(f) {
    stage.innerHTML = "";
    stage.appendChild(row(en ? "secret" : "秘密", f.s, f.both ? "(1,3,2) / (3,2,1) → 1,0,1" : ""));
    for (var t = 0; t < 3; t++) {
      if (t < f.k) stage.appendChild(row("P" + (t + 1), G[t], (en ? "score " : "得点 ") + score(G[t], f.s)));
      else stage.appendChild(row("", [], ""));
    }
    if (f.bad) stage.appendChild(row("✕", f.bad, en ? "not allowed" : "許されない", "dm-bsm-bad"));
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
