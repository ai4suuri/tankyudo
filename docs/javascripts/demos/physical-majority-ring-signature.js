/* Demo: s=3, N=4, m=(1,0,1,1).
 * After shaking: A=(1,0,0,1), B=(0,0,1,1). Signer sets own box to (1,0,1,1) — one possible way.
 * Checked (majority() below, and separately in check.py): majorities become (1,0,1,1) = m, 4/4 rooms.
 * Intermediate counts computed by matchCount() in this file at load time (no hand-typed numbers). */
(function () {
  var root = document.getElementById('physical-majority-ring-signature-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').toLowerCase().indexOf('ja') === 0;
  function majority(bx, k) { var t = 0; bx.forEach(function (b) { t += b[k]; }); return 2 * t > bx.length ? 1 : 0; }
  function matchCount(bx, m) { var c = 0; for (var k = 0; k < m.length; k++) if (majority(bx, k) === m[k]) c++; return c; }
  var m = [1, 0, 1, 1];
  var A0 = [0, 1, 1, 0], B0 = [1, 1, 0, 0], P0 = [0, 0, 0, 0];
  var A = [1, 0, 0, 1], B = [0, 0, 1, 1];
  var L = ja ? { msg: 'メッセージ', maj: '多数', you: 'P 🔑', A: 'A 🔒', B: 'B 🔒', X: '箱 ', rooms: '一致した部屋', step: 'コマ' }
             : { msg: 'Message', maj: 'Majority', you: 'P 🔑', A: 'A 🔒', B: 'B 🔒', X: 'Box ', rooms: 'Rooms matching', step: 'Step' };
  var C = ja ? [
    '3人（A・B・署名者P）、部屋は4つ。各部屋で3枚の多い方の面がメッセージ 1,0,1,1 に合えば署名です。',
    'P は A の箱を振ります。鍵がないので、硬貨はでたらめな向きになるだけです。',
    '続いて B の箱も振ります。A と B の硬貨はこれで決まりました。',
    'P は A の箱を開けて並べ直すことはできません。南京錠の鍵を持っていないからです。',
    'P は自分の箱だけを開けます。いまは全部表(0)です。',
    '部屋0は A が1、B が0。P が1を置くと、多い方が1になり m_0 と合います。',
    '残りの部屋1〜3にも m と同じ面を置きます。これは並べ方の一つにすぎません。',
    '4部屋すべてで多い方の面がメッセージと一致し、署名ができました。',
    '箱の順番を混ぜて差し出します。持ち主の名前は伏せ、箱1〜3と呼びます。',
    '見る人はメッセージを知っています。この3箱から P の箱をどのくらい当てられるでしょうか。'
  ] : [
    '3 people (A, B, signer P), 4 rooms. It is a signature if in each room the majority face of the 3 coins matches 1,0,1,1.',
    'P shakes A\'s box. Without the key, this only leaves its coins in random positions.',
    'Next P shakes B\'s box. The coins of A and B are now fixed.',
    'P cannot open A\'s box to rearrange it: P does not have that padlock\'s key.',
    'P opens only their own box. Right now every coin is heads (0).',
    'In room 0, A has 1 and B has 0. If P places 1, the majority becomes 1, matching m_0.',
    'P places the same face as m in rooms 1–3 too. This is just one possible way to arrange them.',
    'In all 4 rooms the majority face matches the message: the boxes sign it.',
    'The boxes are handed over in shuffled order. Owners are hidden; we call them boxes 1–3.',
    'The observer knows the message. How well can they guess P\'s box among these three?'
  ];
  var P6 = [1, 0, 0, 0];
  var S = [
    { rows: [['A', A0], ['B', B0], ['P', P0]] },
    { rows: [['A', A], ['B', B0], ['P', P0]], hl: 'A' },
    { rows: [['A', A], ['B', B], ['P', P0]], hl: 'B' },
    { rows: [['A', A], ['B', B], ['P', P0]], lock: 'A' },
    { rows: [['A', A], ['B', B], ['P', P0]], hl: 'P' },
    { rows: [['A', A], ['B', B], ['P', P6]], hl: 'P' },
    { rows: [['A', A], ['B', B], ['P', m.slice()]], hl: 'P' },
    { rows: [['A', A], ['B', B], ['P', m.slice()]], maj: true },
    { rows: [['1', A], ['2', m.slice()], ['3', B]], hidden: true },
    { rows: [['1', A], ['2', m.slice()], ['3', B]], hidden: true, maj: true }
  ];
  var frames = S.map(function (f, i) {
    var bx = f.rows.map(function (r) { return r[1]; });
    f.caption = C[i];
    f.stats = [[L.rooms, matchCount(bx, m) + ' / 4'], [L.step, (i + 1) + ' / ' + S.length]];
    return f;
  });
  var stage = document.createElement('div');
  stage.className = 'mrs-stage dm-mrs-stage';
  stage.setAttribute('aria-hidden', 'true');
  root.className += ' mrs';
  function coin(v, extra) { var c = document.createElement('div'); c.className = 'mrs-coin ' + (v ? 'mrs-t' : 'mrs-h') + (extra ? ' ' + extra : ''); c.textContent = v; return c; }
  function row(name, cls) { var r = document.createElement('div'); r.className = 'mrs-row ' + (cls || ''); var n = document.createElement('div'); n.className = 'mrs-name'; n.textContent = name; r.appendChild(n); return r; }
  function draw(f) {
    var w = stage.clientWidth || 400;
    stage.style.setProperty('--mrs-size', Math.max(24, Math.min(40, Math.floor((w - 90) / 4) - 6)) + 'px');
    stage.innerHTML = '';
    var r = row(L.msg, 'mrs-msg'); m.forEach(function (v) { r.appendChild(coin(v)); }); stage.appendChild(r);
    var bx = [];
    f.rows.forEach(function (rw) {
      var nm = f.hidden ? L.X + rw[0] : (rw[0] === 'P' ? L.you : L[rw[0]]);
      var e = row(nm, rw[0] === 'P' && !f.hidden ? 'mrs-mine' : '');
      if (f.hl === rw[0]) e.className += ' dm-mrs-hl';
      if (f.lock === rw[0]) e.className += ' dm-mrs-lock';
      rw[1].forEach(function (v) { e.appendChild(coin(v)); });
      bx.push(rw[1]); stage.appendChild(e);
    });
    r = row(L.maj, 'mrs-majrow');
    for (var k = 0; k < 4; k++) { var mj = majority(bx, k); r.appendChild(coin(mj, f.maj ? (mj === m[k] ? 'mrs-good' : 'mrs-bad') : '')); }
    stage.appendChild(r);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
