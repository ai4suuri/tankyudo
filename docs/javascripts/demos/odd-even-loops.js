// Demo for odd-even-loops. Example: the original rule 3x+1 from x=6 (not 3x-1, so no answer is shown).
// Verified (node, and check.py with python): 6,3,10,5,16,8,4,2,1 then 4 repeats; loop {4,2,1} length 3.
// With a hypothetical small limit M=12, the start 6 would be cut off at 16.
(function () {
  var root = document.getElementById('odd-even-loops-demo');
  if (!root || !window.pzDemo) return;
  var ja = (document.documentElement.lang || '').toLowerCase().indexOf('ja') === 0;
  function step(x) { return x % 2 === 0 ? x / 2 : 3 * x + 1; }
  var seq = [6]; while (seq.indexOf(step(seq[seq.length - 1])) < 0) seq.push(step(seq[seq.length - 1]));
  var rep = step(seq[seq.length - 1]), loopFrom = seq.indexOf(rep); // rep=4, loopFrom=6
  if (seq.join() !== '6,3,10,5,16,8,4,2,1' || rep !== 4) return;
  var L = ja ? { n: '手数', x: '今の数', s: '状態', run: '進行中', loop: '繰り返し', cut: '打ち切り' }
             : { n: 'Steps', x: 'Current', s: 'Status', run: 'running', loop: 'repeat', cut: 'cut off' };
  var frames = [];
  function F(k, extra, cj, ce, st) {
    frames.push({ k: k, extra: extra || null, loop: st === 'loop', cut: st === 'cut',
      caption: ja ? cj : ce, stats: [[L.n, String(k)], [L.x, String(extra ? extra : seq[k])], [L.s, L[st]]] });
  }
  F(0, 0, '比べるための元の規則 3x+1 で、6 から始めます。偶数なら半分、奇数なら 3x+1 にします。',
    'For comparison we use the original rule 3x+1, starting at 6. Even: halve. Odd: 3x+1.', 'run');
  F(1, 0, '6 は偶数なので 2 で割って 3 になります。', '6 is even, so halve it: 3.', 'run');
  F(2, 0, '3 は奇数なので 3×3+1=10 になります。', '3 is odd, so 3×3+1 = 10.', 'run');
  F(3, 0, '10 は偶数なので 5 になります。', '10 is even, so 5.', 'run');
  F(4, 0, '5 は奇数なので 16 になります。数は大きくなることもあります。', '5 is odd, so 16. Numbers can grow.', 'run');
  F(4, 0, 'もし上限が M=12 なら、16 は M を超えるので、出発点 6 は「打ち切り」と記録されます（ここだけの仮の M）。',
    'If the limit were M=12, 16 exceeds M, so start 6 would be recorded as cut off (a hypothetical M for this frame only).', 'cut');
  F(6, 0, 'M=10^7 に戻して続けます。16→8→4 と半分が続きます。', 'Back to M=10^7: 16→8→4, halving.', 'run');
  F(8, 0, '4→2→1。1 は奇数なので次は 3×1+1=4 です。', '4→2→1. 1 is odd, so next is 3×1+1 = 4.', 'run');
  F(8, 4, '4 はすでに出た数です。ここから 4,2,1 が繰り返され、これがループです。',
    '4 has appeared before. From here 4,2,1 repeats: this is a loop.', 'loop');
  F(8, 4, '3x−1 では、出発点ごとにどのループに入るでしょうか。下で試せます。',
    'Under 3x−1, which loop does each start enter? Try it below.', 'loop');
  frames[frames.length - 2].ms = 3500;

  var stage = document.createElement('div');
  stage.className = 'vw-stage oel-stage dm-oel-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    for (var i = 0; i <= f.k; i++) {
      var c = document.createElement('span'); c.className = 'oel-chip'; c.textContent = seq[i];
      if (f.loop && i >= loopFrom) c.classList.add('oel-loop');
      if (i === f.k && !f.extra) c.classList.add('oel-last');
      if (f.cut && i === f.k) c.classList.add('dm-oel-cut');
      stage.appendChild(c);
    }
    if (f.extra) { var e = document.createElement('span'); e.className = 'oel-chip oel-loop oel-last'; e.textContent = '→ ' + f.extra; stage.appendChild(e); }
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
