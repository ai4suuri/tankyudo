/* デモ：n=4、くぼみ間隔3の盤で、一つの手順（ゴールに着かず矢に当たる手順）をたどる。
   確かめたこと：step() で S→上→(右は当たる)→上→下→下→上→右→右 の札の値が
   0→1, (右なら負け), 2, 3, 4, 5, 0→1, 当たり となることを node で確認し、check.py の規則と一致。 */
(function () {
  var root = document.getElementById("arrow-corridor-dimples-demo");
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var n = 4, d = 3;
  function isFloor(r, c) { return (r === 2 && c === 1) || (r === 1 && c >= 1 && c <= n) || (r === 0 && c >= 1 && c <= n && (c - 1) % d === 0); }
  function step(s, dr, dc) {
    var r = s.r + dr, c = s.c + dc;
    if (!isFloor(r, c)) return null;
    var inr = r === 1;
    if (inr && s.t === 1) return { r: r, c: c, t: 1, dead: true };
    var u = s.t ? (s.t + 1) % 6 : 0;
    if (inr && u === 0) u = 1;
    return { r: r, c: c, t: u, dead: false };
  }
  var s0 = { r: 2, c: 1, t: 0 }, s1 = step(s0, -1, 0), bad = step(s1, 0, 1), s2 = step(s1, -1, 0),
    s3 = step(s2, 1, 0), s4 = step(s3, 1, 0), s5 = step(s4, -1, 0), s6 = step(s5, 0, 1), s7 = step(s6, 0, 1);
  var J = [
    "n=4、くぼみは1マス目の上。赤い通路は全部が矢の射程です。札は最初0。",
    "上へ動いて射程に入りました。札が0の台は、射程に入った手で札が1になります。",
    "ここで右へ動くと、札が1なので矢に当たって負けです。この手は選べません。",
    "代わりに上のくぼみへ。射程の外です。札は0でないので1増えて2。",
    "通路の1マス目へ戻ります。札は1ではないので安全で、札は3に。",
    "下のスタートへ。射程の外です。札は4に。",
    "また上へ。札は5で安全、札は5から0に戻ります…ではなく、増えて5になります。",
    "右へ。札5を1増やすと0に戻り、射程にいるので札はすぐ1になります。",
    "さらに右へ動くと、札が1なので矢に当たりました。この手順は失敗です。",
    "これは一つの手順にすぎません。最少の手数と、その手数の手順の数は？"
  ];
  J[6] = "また通路へ。札は4なので安全で、札は5に。";
  var E = [
    "n=4, dimple above cell 1. The red corridor is all in range. The card starts at 0.",
    "Moving up enters the range. A card-0 crossbow gets card 1 on the move you enter its range.",
    "Moving right now would be fatal: the card is 1, so the arrow hits. Not allowed.",
    "Instead go up into the dimple, out of range. The card is nonzero, so it rises to 2.",
    "Back down to corridor cell 1. The card is not 1, so it is safe; card becomes 3.",
    "Down to the start, out of range. Card becomes 4.",
    "Up into the corridor again. Card 4 is safe; it becomes 5.",
    "Right. Card 5 wraps to 0, and since we are in range it is set to 1 at once.",
    "Moving right again with card 1: the arrow hits. This walk fails.",
    "This is just one walk. What is the fewest number of moves, and how many walks achieve it?"
  ];
  var L = en ? E : J;
  var K = en ? ["Moves", "Card", "Status"] : ["手数", "札", "状態"];
  var ok = en ? "safe" : "無事", ng = en ? "hit" : "当たり";
  var seq = [[s0, 0, null], [s1, 1, null], [s1, 1, bad], [s2, 2, null], [s3, 3, null], [s4, 4, null], [s5, 5, null], [s6, 6, null], [s7, 7, null], [s0, 0, null]];
  var frames = seq.map(function (q, i) {
    var s = q[2] || q[0], dead = !!s.dead;
    return { caption: L[i], stats: [[K[0], String(q[1] + (q[2] ? 1 : 0))], [K[1], String(s.t)], [K[2], dead ? ng : ok]], s: s, ghost: q[2] ? q[0] : null };
  });
  var stage = document.createElement("div");
  stage.className = "vw-stage acd-stage";
  stage.setAttribute("aria-hidden", "true");
  function draw(f) {
    var W = stage.clientWidth || 400, cs = Math.max(18, Math.min(40, Math.floor((W - 8) / 14)));
    stage.innerHTML = "";
    var g = document.createElement("div");
    g.className = "acd-grid";
    g.style.gridTemplateColumns = "repeat(" + (n + 2) + "," + cs + "px)";
    for (var r = 0; r < 3; r++) for (var c = 0; c < n + 2; c++) {
      var k = document.createElement("div");
      k.className = "acd-cell";
      k.style.width = k.style.height = cs + "px"; k.style.fontSize = Math.floor(cs * 0.5) + "px";
      if (r === 1 && c === 0) { k.className += " acd-bow"; k.textContent = "▶" + f.s.t; }
      else if (isFloor(r, c)) { k.className += " acd-floor" + (r === 1 ? " acd-range" : ""); if (r === 2) k.textContent = "S"; if (r === 1 && c === n) k.textContent = "G"; }
      else k.className += " acd-wall";
      if (f.ghost && r === f.ghost.r && c === f.ghost.c) { var gp = document.createElement("div"); gp.className = "acd-piece dm-acd-ghost"; k.appendChild(gp); }
      if (r === f.s.r && c === f.s.c) { var p = document.createElement("div"); p.className = "acd-piece" + (f.s.dead ? " acd-deadp" : ""); k.appendChild(p); }
      g.appendChild(k);
    }
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
