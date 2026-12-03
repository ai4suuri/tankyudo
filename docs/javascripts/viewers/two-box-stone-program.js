/* Two boxes of stones: program viewer.
   Core: allInstr(m), stepState(prog, st) are pure. Checked against check.py
   (python, separate code): instruction counts per slot 4+3(m+1) give 10, 169, 4096 programs. */
(function () {
  var root = document.getElementById('two-box-stone-program-viewer');
  if (!root) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var CAP = 500, MAXM = 4;
  var T = ja ? {
    steps: '実行命令数', box: '箱', st: '状態', run: '実行中', halt: '止まった', loop: '500で止まらない',
    hint: '命令を押すと種類が順に変わります。1歩ずつ、または最後まで実行できます。',
    step: '1歩', all: '最後まで', reset: '最初から', mm: 'm を減らす', mp: 'm を増やす', instr: '命令',
    inc: function (r) { return '箱' + r + 'に入れる'; }, dec: function (r) { return '箱' + r + 'から取る'; },
    jz: function (r, q) { return '箱' + r + 'が空なら→' + q; }, j: function (q) { return '→' + q + 'へ跳ぶ'; }, stop: '止まる'
  } : {
    steps: 'Steps', box: 'Box', st: 'State', run: 'running', halt: 'stopped', loop: 'no stop by 500',
    hint: 'Click an instruction to cycle its kind. Run one step or to the end.',
    step: 'Step', all: 'Run all', reset: 'Reset', mm: 'Decrease m', mp: 'Increase m', instr: 'Instruction',
    inc: function (r) { return 'put in box ' + r; }, dec: function (r) { return 'take from box ' + r; },
    jz: function (r, q) { return 'if box ' + r + ' empty →' + q; }, j: function (q) { return 'jump →' + q; }, stop: 'stop'
  };
  function allInstr(m) {
    var L = [], r, q;
    for (r = 0; r < 2; r++) L.push(['I', r]);
    for (r = 0; r < 2; r++) L.push(['D', r]);
    for (r = 0; r < 2; r++) for (q = 0; q <= m; q++) L.push(['Z', r, q]);
    for (q = 0; q <= m; q++) L.push(['J', q]);
    return L;
  }
  function stepState(prog, s) {
    var m = prog.length; if (s.pc >= m) return s;
    var x = prog[s.pc], c = s.c.slice(), pc = s.pc;
    if (x[0] === 'I') { c[x[1]]++; pc++; }
    else if (x[0] === 'D') { c[x[1]] = Math.max(0, c[x[1]] - 1); pc++; }
    else if (x[0] === 'Z') { pc = c[x[1]] === 0 ? x[2] : pc + 1; }
    else pc = x[1];
    return { pc: pc, c: c, n: s.n + 1 };
  }
  function label(x) {
    return x[0] === 'I' ? T.inc(x[1]) : x[0] === 'D' ? T.dec(x[1]) : x[0] === 'Z' ? T.jz(x[1], x[2]) : T.j(x[1]);
  }
  var m = 2, idx = [0, 0, 0, 0], s;
  function prog() { var L = allInstr(m), p = []; for (var i = 0; i < m; i++) p.push(L[idx[i] % L.length]); return p; }
  function reset() { s = { pc: 0, c: [0, 0], n: 0 }; }
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  root.classList.add('tbx-root');
  var stats = el('div', 'vw-stats'); stats.setAttribute('aria-live', 'polite');
  var stage = el('div', 'vw-stage tbx-stage');
  var hint = el('div', 'vw-hint', T.hint);
  var ctr = el('div', 'vw-controls');
  root.appendChild(stats); root.appendChild(stage); root.appendChild(hint); root.appendChild(ctr);
  var list = el('div', 'tbx-list'), boxes = el('div', 'tbx-boxes');
  stage.appendChild(list); stage.appendChild(boxes);
  function btn(txt, aria, f) { var b = el('button', 'vw-btn', txt); b.type = 'button'; b.setAttribute('aria-label', aria); b.onclick = f; return b; }
  var r1 = el('div', 'vw-row'), r2 = el('div', 'vw-row');
  var mLab = el('span', 'tbx-m');
  r1.appendChild(btn('−', T.mm, function () { if (m > 1) { m--; reset(); draw(); } }));
  r1.appendChild(mLab);
  r1.appendChild(btn('+', T.mp, function () { if (m < MAXM) { m++; reset(); draw(); } }));
  r2.appendChild(btn(T.step, T.step, function () { if (s.pc < m && s.n < CAP) s = stepState(prog(), s); draw(); }));
  r2.appendChild(btn(T.all, T.all, function () { var p = prog(); while (s.pc < m && s.n < CAP) s = stepState(p, s); draw(); }));
  r2.appendChild(btn(T.reset, T.reset, function () { reset(); draw(); }));
  ctr.appendChild(r1); ctr.appendChild(r2);
  var rows = [];
  for (var i = 0; i <= MAXM; i++) (function (i) {
    var row = el('button', 'tbx-ins'); row.type = 'button';
    row.onclick = function () { if (i < m) { idx[i] = (idx[i] + 1) % allInstr(m).length; reset(); draw(); } };
    list.appendChild(row); rows.push(row);
  })(i);
  var bx = [0, 1].map(function (r) { var b = el('div', 'tbx-box'); boxes.appendChild(b); return b; });
  function draw() {
    var p = prog();
    mLab.textContent = 'm = ' + m;
    for (var i = 0; i <= MAXM; i++) {
      var row = rows[i];
      row.style.visibility = i <= m ? 'visible' : 'hidden';
      row.classList.toggle('tbx-cur', i === s.pc);
      if (i < m) { row.textContent = i + ': ' + label(p[i]); row.disabled = false; row.setAttribute('aria-label', T.instr + ' ' + i + ': ' + label(p[i])); }
      else { row.textContent = i + ': ' + T.stop; row.disabled = true; row.setAttribute('aria-label', i + ': ' + T.stop); }
    }
    bx.forEach(function (b, r) {
      b.innerHTML = '';
      b.appendChild(el('div', 'tbx-bname', T.box + ' ' + r));
      var n = s.c[r], st = el('div', 'tbx-st');
      for (var k = 0; k < Math.min(n, 12); k++) st.appendChild(el('span', 'tbx-stone'));
      if (n > 12) st.appendChild(el('span', 'tbx-more', '+' + (n - 12)));
      b.appendChild(st);
    });
    var state = s.pc >= m ? T.halt : s.n >= CAP ? T.loop : T.run;
    stats.textContent = T.steps + ' ' + s.n + ' · ' + T.box + '0=' + s.c[0] + ' · ' + T.box + '1=' + s.c[1] + ' · ' + state;
  }
  new ResizeObserver(function () {
    root.style.setProperty('--tbx-fs', (stage.clientWidth < 400 ? 13 : 15) + 'px');
  }).observe(stage);
  reset(); draw();
})();
