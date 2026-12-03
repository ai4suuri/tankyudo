/* Demo: two m=3 programs.
   A = [put box0, if box0 empty ->0, take box0]: stops after 3 steps (pc 0,1,2 -> 3).
   B = [put box0, take box0, if box0 empty ->0]: after 3 steps returns to pc 0 with boxes (0,0) -> repeats forever.
   Traces produced by the pure function step() below; cross-checked with check.py run() (python):
   A gives 3, B gives None (no stop within 500). Neither is claimed to be the maximum. */
(function () {
  var root = document.getElementById('two-box-stone-program-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  function step(p, s) {
    var x = p[s.pc], c = s.c.slice(), pc = s.pc;
    if (x[0] === 'I') { c[x[1]]++; pc++; }
    else if (x[0] === 'D') { c[x[1]] = Math.max(0, c[x[1]] - 1); pc++; }
    else if (x[0] === 'Z') pc = c[x[1]] === 0 ? x[2] : pc + 1;
    else pc = x[1];
    return { pc: pc, c: c, n: s.n + 1 };
  }
  function lab(x) {
    if (ja) return x[0] === 'I' ? '箱' + x[1] + 'に入れる' : x[0] === 'D' ? '箱' + x[1] + 'から取る' : x[0] === 'Z' ? '箱' + x[1] + 'が空なら→' + x[2] : '→' + x[1] + 'へ跳ぶ';
    return x[0] === 'I' ? 'put in box ' + x[1] : x[0] === 'D' ? 'take from box ' + x[1] : x[0] === 'Z' ? 'if box ' + x[1] + ' empty →' + x[2] : 'jump →' + x[1];
  }
  var A = [['I', 0], ['Z', 0, 0], ['D', 0]], B = [['I', 0], ['D', 0], ['Z', 0, 0]];
  var C = ja ? [
    '命令3個のプログラム。番号0から実行し、番号3に来たら止まります。箱は最初どちらも空です。',
    '命令0：箱0に石を1個入れて、次の命令1へ進みます。',
    '命令1：箱0は空ではないので、0へは跳ばずに次の命令2へ進みます。',
    '命令2：箱0から1個取って次へ。番号3に来たので止まります。実行命令数は3です。',
    '別のプログラム。命令1と2の順を入れ替えたものです。最初から実行します。',
    '命令0：箱0に石を1個入れて次へ。',
    '命令1：箱0から1個取って次へ。箱0は空に戻りました。',
    '命令2：箱0が空なので番号0へ跳びます。跳ぶ命令も1と数えます。',
    '番号0・箱がどちらも空という最初と同じ状態に戻ったので、同じことを繰り返し、止まりません。',
    '命令 m 個のすべてのプログラムで、止まるものの実行命令数の最大 B(m) はどうなるでしょう。'
  ] : [
    'A program of 3 instructions. Run from number 0; reaching number 3 means stop. Both boxes start empty.',
    'Instruction 0: put one stone in box 0 and go on to instruction 1.',
    'Instruction 1: box 0 is not empty, so no jump to 0; go on to instruction 2.',
    'Instruction 2: take one stone from box 0 and go on. We reach number 3 and stop: 3 steps.',
    'Another program: instructions 1 and 2 swapped. Run from the start.',
    'Instruction 0: put one stone in box 0 and go on.',
    'Instruction 1: take one stone from box 0 and go on. Box 0 is empty again.',
    'Instruction 2: box 0 is empty, so jump to number 0. A jump counts as one step.',
    'We are back at number 0 with both boxes empty, the starting state, so it repeats and never stops.',
    'Over all programs of m instructions, what is B(m), the most steps among those that stop?'
  ];
  var frames = [], k = 0;
  [A, B].forEach(function (p, pi) {
    var s = { pc: 0, c: [0, 0], n: 0 };
    frames.push({ p: p, s: s });
    for (var t = 0; t < 3; t++) { s = step(p, s); frames.push({ p: p, s: s }); }
    if (pi === 1) frames.push({ p: p, s: s, again: true });
  });
  frames.push({ p: B, s: { pc: 0, c: [0, 0], n: 0 } });
  frames.forEach(function (f, i) {
    f.caption = C[i];
    var stt = f.s.pc >= 3 ? (ja ? '止まった' : 'stopped') : f.again ? (ja ? '止まらない' : 'no stop') : (ja ? '実行中' : 'running');
    f.stats = [[ja ? '実行命令数' : 'Steps', String(f.s.n)], [ja ? '箱0 / 箱1' : 'Box 0 / 1', f.s.c[0] + ' / ' + f.s.c[1]], [ja ? '状態' : 'State', stt]];
  });
  frames[8].ms = 4000;
  var stage = document.createElement('div');
  stage.className = 'vw-stage tbx-stage dm-tbx-stage';
  stage.setAttribute('aria-hidden', 'true');
  root.classList.add('tbx-root');
  function draw(f) {
    stage.innerHTML = '';
    var list = document.createElement('div'); list.className = 'tbx-list';
    for (var i = 0; i <= 3; i++) {
      var r = document.createElement('div'); r.className = 'tbx-ins';
      if (i === f.s.pc) r.className += ' tbx-cur';
      r.textContent = i + ': ' + (i < 3 ? lab(f.p[i]) : (ja ? '止まる' : 'stop'));
      list.appendChild(r);
    }
    var bx = document.createElement('div'); bx.className = 'tbx-boxes';
    [0, 1].forEach(function (r) {
      var b = document.createElement('div'); b.className = 'tbx-box';
      var nm = document.createElement('div'); nm.className = 'tbx-bname'; nm.textContent = (ja ? '箱 ' : 'Box ') + r;
      var st = document.createElement('div'); st.className = 'tbx-st';
      for (var k = 0; k < f.s.c[r]; k++) { var e = document.createElement('span'); e.className = 'tbx-stone'; st.appendChild(e); }
      b.appendChild(nm); b.appendChild(st); bx.appendChild(b);
    });
    stage.appendChild(list); stage.appendChild(bx);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
