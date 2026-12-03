// デモ：12語の一覧で、まり→りんご→ごりら→らっぱ→ぱんだ→だるま と進む一つの対局（最善とは限らない）。
// 確かめたこと：各手は直前の末尾で始まる未使用の語（legal で確認）。「りんご」の後に「こ」で始まる語はなく
// 「ごりら」だけが言える。「だるま」の後、「ま」で始まる語は「まり」だけで、使用済みのため先手は言えない。
(function () {
  var root = document.getElementById('shiritori-first-word-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var WORDS = ['りんご', 'ごりら', 'らっぱ', 'ぱんだ', 'だるま', 'まり', 'りす', 'すいか', 'かめ', 'めだか', 'からす', 'すずめ'];
  function legal(w, hist) { return hist.indexOf(w) < 0 && (!hist.length || w.charAt(0) === hist[hist.length - 1].slice(-1)); }
  var J = [
    [[], null, '一覧は12語。直前の語の最後の文字で始まる、まだ言っていない語を交互に言います。', 'The list has 12 words. Players alternate, saying an unused word that starts with the last letter of the previous word.'],
    [['まり'], null, '先手は好きな語から始められます。ここでは「まり」を選んでみます（一つの例です）。', 'The first player may start with any word. Here, as one example, the first player says まり.'],
    [['まり'], null, '後手は「り」で始まる語を言います。「りす」と「りんご」が候補です。', 'The second player needs a word starting with り: りす or りんご.'],
    [['まり', 'りんご'], null, '後手は「りんご」を選びました。', 'The second player chooses りんご.'],
    [['まり', 'りんご'], 'からす', '次は「ご」で始まる語。「こ」とは別の文字なので、濁点のある「ごりら」だけが言えます。', 'Next must start with ご. It differs from こ, so only ごりら can be said.'],
    [['まり', 'りんご', 'ごりら'], null, '先手が「ごりら」。', 'The first player says ごりら.'],
    [['まり', 'りんご', 'ごりら', 'らっぱ'], null, '後手が「らっぱ」。', 'The second player says らっぱ.'],
    [['まり', 'りんご', 'ごりら', 'らっぱ', 'ぱんだ'], null, '先手が「ぱんだ」。', 'The first player says ぱんだ.'],
    [['まり', 'りんご', 'ごりら', 'らっぱ', 'ぱんだ', 'だるま'], null, '後手が「だるま」。次の先手は「ま」で始まる語が要ります。', 'The second player says だるま. The first player now needs a word starting with ま.'],
    [['まり', 'りんご', 'ごりら', 'らっぱ', 'ぱんだ', 'だるま'], 'まり', '「まり」はもう言ったので使えません。先手は言える語がなく負けです（この進め方では）。', 'まり was already said, so it cannot be used. The first player has no word and loses in this line of play.'],
    [[], null, 'この対局は一つの進め方にすぎません。どの最初の語なら先手が必ず勝てるでしょうか。', 'This was just one line of play. From which first words can the first player always win?']
  ];
  var frames = J.map(function (f) {
    var h = f[0], n = h.length ? WORDS.filter(function (w) { return legal(w, h); }).length : 12;
    return {
      hist: h, bad: f[1], caption: en ? f[3] : f[2],
      stats: [[en ? 'Said' : '言った語', String(h.length)], [en ? 'Can say next' : '次に言える語', String(n)]]
    };
  });
  var stage = document.createElement('div');
  stage.className = 'vw-stage shv-stage dm-shv-stage'; stage.setAttribute('aria-hidden', 'true');
  var histEl = document.createElement('div'); histEl.className = 'shv-hist';
  var grid = document.createElement('div'); grid.className = 'shv-grid';
  stage.appendChild(histEl); stage.appendChild(grid);
  var cells = WORDS.map(function (w) { var d = document.createElement('div'); d.className = 'shv-word'; d.textContent = w; grid.appendChild(d); return d; });
  function draw(f) {
    histEl.textContent = f.hist.length ? f.hist.join(' → ') : '—';
    cells.forEach(function (c, i) {
      var w = WORDS[i], used = f.hist.indexOf(w) >= 0, ok = legal(w, f.hist);
      c.className = 'shv-word' + (used ? ' shv-used' : ok ? ' shv-ok' : ' shv-no') + (w === f.bad ? ' dm-shv-bad' : '');
    });
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
