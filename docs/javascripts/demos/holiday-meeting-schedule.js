// Demo: triangle, k=3, F=4, one (deliberately poor) schedule AB,BC,holiday,AB,BC,holiday,AC.
// Checked: current gap of AC after day d (computed by curGap) = 1,2,3,4,5,6,0 for d=1..7;
// days 3,6 are holidays since 3%3==0, 6%3==0. The run days 1..4 has no AC, so F=4 is broken.
// Does NOT show the smallest F (that is the question).
(function () {
  var root = document.getElementById('holiday-meeting-schedule-demo');
  if (!root || !window.pzDemo) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var N = 9, K = 3, PAIRS = ['AB', 'BC', 'AC'];
  var plan = [0, 1, -1, 0, 1, -1, 2]; // pair index per day 1..7
  function curGap(meet, e, upto) { var g = 0; for (var d = 0; d < upto; d++) g = meet[d] === e ? 0 : g + 1; return g; }
  function mk(upto, extra) {
    var m = plan.slice(0, upto);
    return { upto: upto, meet: m, extra: extra || null };
  }
  var J = [
    ['A, B, C の3組 AB・BC・AC。k=3 なので3日目、6日目、…は休日。約束は F=4：どの連続4日にも会う日があること。', 'Pairs AB, BC, AC. With k=3, days 3, 6, … are holidays. Promise F=4: every 4 consecutive days must contain a meeting.', mk(0)],
    ['1日目：AB が会います。A と B はこの日ほかの人とは会えません。', 'Day 1: AB meets. A and B cannot meet anyone else that day.', mk(1)],
    ['2日目：BC が会います。', 'Day 2: BC meets.', mk(2)],
    ['3日目は休日。誰も会えませんが、日数には数えます。', 'Day 3 is a holiday. Nobody meets, but the day still counts.', mk(3)],
    ['4日目に AB と AC を両方入れたいところですが、A が2組に出ることになるので許されません。', 'On day 4 we would like both AB and AC, but A would be in two meetings, so this is not allowed.', mk(3, [0, 2])],
    ['4日目：AB だけが会います。1〜4日目に AC が一度も会っていません。F=4 の約束が破れました。', 'Day 4: only AB meets. AC has not met on days 1–4, so the F=4 promise is broken.', mk(4)],
    ['5日目：BC。6日目は休日。AC の空きはさらにのびます。', 'Day 5: BC. Day 6 is a holiday. AC\'s gap keeps growing.', mk(6)],
    ['7日目：やっと AC が会い、空きは0に戻ります。これは一つの予定の例にすぎません。', 'Day 7: AC finally meets and its gap resets. This is just one possible schedule.', mk(7)],
    ['予定を工夫すると、どこまで小さい F で3組とも守り続けられるでしょうか。', 'With a cleverer schedule, how small can F be while all three pairs keep their promise forever?', mk(7)]
  ];
  var frames = J.map(function (j) {
    var f = j[2];
    var day = f.upto, gap = curGap(f.meet, 2, f.upto);
    f.caption = en ? j[1] : j[0];
    f.stats = [[en ? 'Day' : '日', String(day)], ['F', '4'], [en ? 'AC gap' : 'AC の空き', String(gap)]];
    return f;
  });
  var stage = document.createElement('div'); stage.className = 'vw-stage hm-stage';
  stage.setAttribute('aria-hidden', 'true');
  function draw(f) {
    stage.innerHTML = '';
    var w = stage.clientWidth || 400, cell = Math.max(16, Math.min(34, Math.floor((w - 40) / N)));
    var g = document.createElement('div'); g.className = 'hm-grid';
    g.style.gridTemplateColumns = '30px repeat(' + N + ', ' + cell + 'px)';
    g.appendChild(document.createElement('div'));
    for (var d = 0; d < N; d++) { var h = document.createElement('div'); h.className = 'hm-head'; h.textContent = (d + 1) % K === 0 ? (en ? 'H' : '休') : String(d + 1); g.appendChild(h); }
    PAIRS.forEach(function (p, e) {
      var lab = document.createElement('div'); lab.className = 'hm-lab';
      var broken = e === 2 && f.upto >= 4 && f.upto < 7;
      if (broken) lab.classList.add('hm-bad');
      lab.textContent = p; g.appendChild(lab);
      for (var d = 0; d < N; d++) {
        var c = document.createElement('div'); c.className = 'hm-cell dm-hm-cell';
        c.style.width = c.style.height = cell + 'px';
        if ((d + 1) % K === 0) c.classList.add('hm-hol');
        if (d < f.upto && f.meet[d] === e) c.classList.add('hm-on');
        if (f.extra && d === 3 && f.extra.indexOf(e) >= 0) c.classList.add('dm-hm-try');
        if (broken && d < 4) c.classList.add('dm-hm-win');
        g.appendChild(c);
      }
    });
    stage.appendChild(g);
  }
  window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
})();
