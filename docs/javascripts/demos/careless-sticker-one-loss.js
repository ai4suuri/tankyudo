// Demo: n=3, p=1/2, one hand-picked run of the one-loss rule (one possible run only).
// Each frame's holding is recomputed by applyRound() from the scripted draw/loss choices,
// and checked (console.assert) against the holdings written in the captions.
// The run completes at round 7; this is a single sample, not the expected value
// (exact expected value from verify.py is a different number and is not shown).
(function () {
  var root = document.getElementById('careless-sticker-one-loss-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var N = 'ABC';
  function applyRound(S, draw, lose) { // pure; lose = index or -1
    var s = S.slice(); s[draw] = true; if (lose >= 0) { if (!s[lose]) throw 'bad'; s[lose] = false; } return s;
  }
  // scripted rounds: [draw, lose]
  var script = [[0, 0], [1, -1], [1, -1], [2, 1], [0, -1], [1, 2], [2, -1]];
  var cap = ja ? [
    'シールは A・B・C の3種類、p=1/2。毎ラウンド、1枚もらった後、確率1/2で手元から1枚だけなくします。',
    'ラウンド1：A をもらいました。続けてなくしごとが起き、手元の A がなくなりました。手元は空です。',
    'ラウンド2：B をもらいました。なくしごとは起きませんでした。手元は B。',
    'ラウンド3：また B が出ました。すでに持っているので何も変わりません。なくしごともなし。',
    'ラウンド4：C をもらって B・C。なくしごとが起き、2枚のうち B の1枚だけがなくなりました。',
    'ラウンド5：A をもらって A・C。なくしごとは起きませんでした。',
    'ラウンド6：B をもらい一瞬3種類そろいますが、なくしごとで C を失いました。判定はなくした後なので未完成です。',
    'ラウンド7：C をもらい、なくしごともなし。3種類がそろい、この1回の試行では T=7 です。',
    'T は試すたびに変わります。たくさん試したときの T の平均（期待値）は、n と p でどう変わるでしょうか。'
  ] : [
    'Three types A, B, C, and p=1/2. Each round you get one sticker, then with probability 1/2 you lose exactly one held sticker.',
    'Round 1: you get A. A loss happens and the only sticker, A, is lost. Nothing is held.',
    'Round 2: you get B. No loss happens. You hold B.',
    'Round 3: B again. You already have it, so nothing changes. No loss.',
    'Round 4: you get C and hold B, C. A loss happens; only one of the two, B, is lost.',
    'Round 5: you get A and hold A, C. No loss happens.',
    'Round 6: you get B, briefly holding all three, but a loss removes C. The check comes after the loss, so not complete.',
    'Round 7: you get C and nothing is lost. All three are held: in this one run, T=7.',
    'T changes from run to run. How does the average (expected value) of T depend on n and p?'
  ];
  var L = ja ? { r: 'ラウンド', h: '手元', e: '出来事' } : { r: 'Round', h: 'Held', e: 'Event' };
  var frames = [], S = [false, false, false];
  frames.push({ S: S.slice(), round: 0, draw: -1, lose: -1, caption: cap[0], stats: [[L.r, '0'], [L.h, '0/3'], [L.e, '—']] });
  script.forEach(function (x, i) {
    S = applyRound(S, x[0], x[1]);
    var ev = (ja ? '+' : '+') + N[x[0]] + (x[1] >= 0 ? ' −' + N[x[1]] : '');
    frames.push({ S: S.slice(), round: i + 1, draw: x[0], lose: x[1], caption: cap[i + 1],
      stats: [[L.r, String(i + 1)], [L.h, S.filter(Boolean).length + '/3'], [L.e, ev]] });
  });
  console.assert(frames[4].S.join() === 'false,false,true' && frames[7].S.every(Boolean) && !frames[6].S[2], 'demo check');
  var last = frames[frames.length - 1];
  frames.push({ S: last.S.slice(), round: 7, draw: -1, lose: -1, caption: cap[8], ms: 5000, stats: [[L.r, '7'], [L.h, '3/3'], [L.e, '—']] });
  var stage = document.createElement('div');
  stage.className = 'vw-stage ccl-stage dm-ccl-stage'; stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var row = document.createElement('div'); row.className = 'ccl-cards';
    for (var i = 0; i < 3; i++) {
      var c = document.createElement('div');
      c.className = 'ccl-card' + (f.S[i] ? ' ccl-held' : '') + (f.draw === i ? ' ccl-drawn' : '') + (f.lose === i ? ' ccl-lost' : '');
      c.textContent = N[i]; row.appendChild(c);
    }
    stage.appendChild(row);
  }
  root.classList.add('ccl-root');
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
