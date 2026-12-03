(function () {
  var root = document.getElementById('physical-majority-ring-signature-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').toLowerCase().indexOf('ja') === 0;
  var T = ja ? {
    msg: 'メッセージ', you: 'あなた', box: '箱', maj: '多数', rooms: '一致した部屋',
    ok: '署名できている', ng: '署名できていない', people: '人数 s',
    roomsN: '部屋 N', shake: 'ほかの箱を振る', reset: '自分の箱を表に',
    hint: 'メッセージのマスと自分の箱（鍵あり）のマスを押すと硬貨が返ります。ほかの箱は振ることしかできません。',
    cell: function (r, k, v) { return r + ' 部屋' + k + '：' + (v ? '裏(1)' : '表(0)'); }
  } : {
    msg: 'Message', you: 'You', box: 'Box', maj: 'Majority', rooms: 'Rooms matching',
    ok: 'signed', ng: 'not signed', people: 'People s',
    roomsN: 'Rooms N', shake: 'Shake other boxes', reset: 'Set my box to heads',
    hint: 'Click message cells or your own (unlocked) box to flip coins. Other boxes can only be shaken.',
    cell: function (r, k, v) { return r + ' room ' + k + ': ' + (v ? 'tails (1)' : 'heads (0)'); }
  };

  // pure core
  function majority(boxes, k) {
    var t = 0; for (var i = 0; i < boxes.length; i++) t += boxes[i][k];
    return 2 * t > boxes.length ? 1 : 0;
  }
  function matchCount(boxes, m) {
    var c = 0; for (var k = 0; k < m.length; k++) if (majority(boxes, k) === m[k]) c++;
    return c;
  }
  function rnd() { return Math.random() < 0.5 ? 0 : 1; }

  var s = 3, N = 4, m, boxes; // boxes[s-1] is yours
  function init() {
    m = []; boxes = [];
    for (var k = 0; k < N; k++) m.push(rnd());
    for (var i = 0; i < s; i++) { var b = []; for (k = 0; k < N; k++) b.push(i === s - 1 ? 0 : rnd()); boxes.push(b); }
  }
  init();

  root.className += ' mrs';
  root.innerHTML = '';
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage mrs-stage');
  var hint = el('div', 'vw-hint'); hint.textContent = T.hint;
  var ctr = el('div', 'vw-controls');
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);

  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function btn(label, fn) { var b = el('button', 'vw-btn'); b.type = 'button'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = fn; return b; }

  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  var sLab = el('span', 'mrs-lab'), nLab = el('span', 'mrs-lab');
  r1.appendChild(btn('s −', function () { if (s > 3) { s -= 2; init(); draw(); } }));
  r1.appendChild(sLab);
  r1.appendChild(btn('s +', function () { if (s < 7) { s += 2; init(); draw(); } }));
  r1.appendChild(btn('N −', function () { if (N > 1) { N--; init(); draw(); } }));
  r1.appendChild(nLab);
  r1.appendChild(btn('N +', function () { if (N < 6) { N++; init(); draw(); } }));
  r2.appendChild(btn(T.shake, function () { for (var i = 0; i < s - 1; i++) for (var k = 0; k < N; k++) boxes[i][k] = rnd(); draw(); }));
  r2.appendChild(btn(T.reset, function () { for (var k = 0; k < N; k++) boxes[s - 1][k] = 0; draw(); }));
  ctr.appendChild(r1); ctr.appendChild(r2);

  function coin(v, label, onClick, extra) {
    var c = el(onClick ? 'button' : 'div', 'mrs-coin ' + (v ? 'mrs-t' : 'mrs-h') + (extra ? ' ' + extra : ''));
    c.textContent = v;
    c.setAttribute('aria-label', label);
    if (onClick) { c.type = 'button'; c.onclick = onClick; } else c.setAttribute('role', 'img');
    return c;
  }
  function row(name, cls) { var r = el('div', 'mrs-row ' + (cls || '')); var n = el('div', 'mrs-name'); n.textContent = name; r.appendChild(n); return r; }

  function draw() {
    sLab.textContent = T.people + ' = ' + s; nLab.textContent = T.roomsN + ' = ' + N;
    var w = stage.clientWidth || 400;
    var size = Math.max(24, Math.min(44, Math.floor((w - 90) / N) - 6, Math.floor(300 / (s + 3)) - 6));
    stage.style.setProperty('--mrs-size', size + 'px');
    stage.innerHTML = '';
    var r = row(T.msg, 'mrs-msg');
    m.forEach(function (v, k) { r.appendChild(coin(v, T.cell(T.msg, k, v), function () { m[k] ^= 1; draw(); })); });
    stage.appendChild(r);
    for (var i = 0; i < s; i++) {
      var mine = i === s - 1;
      var nm = mine ? T.you + ' 🔑' : T.box + ' ' + String.fromCharCode(65 + i) + ' 🔒';
      r = row(nm, mine ? 'mrs-mine' : '');
      boxes[i].forEach(function (v, k) {
        var ii = i;
        r.appendChild(coin(v, T.cell(nm, k, v), mine ? function () { boxes[ii][k] ^= 1; draw(); } : null));
      });
      stage.appendChild(r);
    }
    r = row(T.maj, 'mrs-majrow');
    for (var k = 0; k < N; k++) { var mj = majority(boxes, k); r.appendChild(coin(mj, T.cell(T.maj, k, mj), null, mj === m[k] ? 'mrs-good' : 'mrs-bad')); }
    stage.appendChild(r);
    var c = matchCount(boxes, m);
    stats.textContent = T.rooms + ': ' + c + ' / ' + N + ' — ' + (c === N ? T.ok : T.ng);
  }
  if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(stage);
  draw();
})();
