// しりとりビューワー：語を選んで交互に言う。一覧から語を除くこともできる。
// 中核の判定 canSay は check.py の規則（先頭＝直前の末尾、未使用、除いていない）と同じ。
(function () {
  var root = document.getElementById('shiritori-first-word-viewer');
  if (!root) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var WORDS = ['りんご', 'ごりら', 'らっぱ', 'ぱんだ', 'だるま', 'まり', 'りす', 'すいか', 'かめ', 'めだか', 'からす', 'すずめ'];
  var T = en ? {
    turn: 'To move', p: ['First', 'Second'], said: 'Said', left: 'Words in list',
    start: 'First player: pick any word to start.',
    next: function (c) { return 'Say a word that starts with 「' + c + '」. Grey words cannot be said.'; },
    lose: function (p) { return 'No word left to say: the ' + p + ' player loses.'; },
    rm: 'Remove mode: tap words to take them out of the list.',
    reset: 'Restart', undo: 'Undo', rmOn: 'Remove words', rmOff: 'Done removing'
  } : {
    turn: '番', p: ['先手', '後手'], said: '言った語', left: '一覧の語',
    start: '先手は好きな語を1つ選んで始めます。',
    next: function (c) { return '「' + c + '」で始まる語を選びます。灰色の語は言えません。'; },
    lose: function (p) { return '言える語がありません。' + p + 'の負けです。'; },
    rm: '除く語を選ぶ状態です。語を押すと一覧から外れます。',
    reset: '最初から', undo: '一手戻す', rmOn: '語を除く', rmOff: '除き終える'
  };
  function last(w) { return w.charAt(w.length - 1); }
  function canSay(w, hist, removed) {
    if (removed[w] || hist.indexOf(w) >= 0) return false;
    if (!hist.length) return true;
    return w.charAt(0) === last(hist[hist.length - 1]);
  }
  var hist = [], removed = {}, rmMode = false;
  root.innerHTML = '';
  var wrap = document.createElement('div'); wrap.className = 'shv-wrap';
  var stats = document.createElement('div'); stats.className = 'vw-stats'; stats.setAttribute('aria-live', 'polite');
  var stage = document.createElement('div'); stage.className = 'vw-stage shv-stage';
  var histEl = document.createElement('div'); histEl.className = 'shv-hist';
  var grid = document.createElement('div'); grid.className = 'shv-grid';
  stage.appendChild(histEl); stage.appendChild(grid);
  var hint = document.createElement('div'); hint.className = 'vw-hint';
  var controls = document.createElement('div'); controls.className = 'vw-controls';
  var row = document.createElement('div'); row.className = 'vw-row';
  function btn(label, fn) { var b = document.createElement('button'); b.className = 'vw-btn'; b.textContent = label; b.setAttribute('aria-label', label); b.onclick = fn; row.appendChild(b); return b; }
  btn(T.reset, function () { hist = []; render(); });
  btn(T.undo, function () { hist.pop(); render(); });
  var sw = document.createElement('button'); sw.className = 'vw-btn vw-swap';
  sw.innerHTML = '<span>' + T.rmOn + '</span><span>' + T.rmOff + '</span>';
  sw.onclick = function () { rmMode = !rmMode; hist = []; render(); };
  row.appendChild(sw);
  controls.appendChild(row);
  wrap.appendChild(stats); wrap.appendChild(stage); wrap.appendChild(hint); wrap.appendChild(controls);
  root.appendChild(wrap);
  var cells = WORDS.map(function (w) {
    var b = document.createElement('button'); b.className = 'shv-word'; b.textContent = w;
    b.onclick = function () {
      if (rmMode) { removed[w] = !removed[w]; render(); return; }
      if (canSay(w, hist, removed)) { hist.push(w); render(); }
    };
    grid.appendChild(b); return b;
  });
  function render() {
    var left = WORDS.filter(function (w) { return !removed[w]; }).length;
    var mover = T.p[hist.length % 2];
    stats.textContent = T.turn + ': ' + mover + ' ｜ ' + T.said + ': ' + hist.length + ' ｜ ' + T.left + ': ' + left;
    histEl.textContent = hist.length ? hist.join(' → ') : '—';
    var any = false;
    cells.forEach(function (b, i) {
      var w = WORDS[i], ok = canSay(w, hist, removed);
      if (ok) any = true;
      b.className = 'shv-word' + (removed[w] ? ' shv-removed' : hist.indexOf(w) >= 0 ? ' shv-used' : (!rmMode && !ok) ? ' shv-no' : ' shv-ok');
      var st = removed[w] ? (en ? 'removed' : '除いた') : hist.indexOf(w) >= 0 ? (en ? 'said' : '言った') : ok ? (en ? 'can say' : '言える') : (en ? 'cannot say' : '言えない');
      b.setAttribute('aria-label', w + ' ' + st);
    });
    sw.classList.toggle('shv-on', rmMode);
    sw.firstChild.style.visibility = rmMode ? 'hidden' : 'visible';
    sw.lastChild.style.visibility = rmMode ? 'visible' : 'hidden';
    hint.textContent = rmMode ? T.rm : !hist.length ? T.start : any ? T.next(last(hist[hist.length - 1])) : T.lose(mover);
  }
  render();
  if (window.ResizeObserver) new ResizeObserver(function () {}).observe(stage);
})();
