(function () {
  "use strict";
  var ID = "shelf-cleanup";
  // 中核の計算：削除したファイルの集合から、片付けられる部品を返す（純粋関数）
  function freedParts(s, files, deleted) {
    var used = new Array(s + 1).fill(false);
    files.forEach(function (f, i) { if (!deleted[i]) f.forEach(function (p) { used[p] = true; }); });
    var out = [];
    for (var p = 1; p <= s; p++) if (!used[p]) out.push(p);
    return out;
  }
  if (typeof module !== "undefined") module.exports = { freedParts: freedParts };
  if (typeof document === "undefined") return;
  function init() {
    var root = document.getElementById(ID + "-viewer");
    if (!root) return;
    var ja = (document.documentElement.lang || "ja").indexOf("en") !== 0;
    var T = ja ? {
      del: "削除したファイル j", freed: "片付けられる部品", parts: "部品",
      hint: "ファイルの行を押すと削除／復帰します。灰色の部品は片付けられます。",
      reset: "すべて戻す", ex: "例", rnd: "ランダム", file: "ファイル", delt: "削除", keep: "残す"
    } : {
      del: "Deleted files j", freed: "Parts cleared", parts: "Parts",
      hint: "Click a file row to delete/restore it. Grey parts can be cleared.",
      reset: "Restore all", ex: "Example", rnd: "Random", file: "File", delt: "deleted", keep: "kept"
    };
    var presets = [
      { s: 4, files: [[1, 2], [2, 3], [3, 4]] },
      { s: 6, files: [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]] },
      { s: 5, files: [[1, 2, 3], [3, 4], [4, 5], [1, 5], [2]] }
    ];
    var cur = { s: 4, files: [] }, deleted = [];
    function load(p) { cur = { s: p.s, files: p.files.map(function (f) { return f.slice(); }) }; deleted = cur.files.map(function () { return false; }); render(); }
    function random() {
      var s = 6, f = 5, files = [];
      for (var i = 0; i < f; i++) { var a = []; for (var p = 1; p <= s; p++) if (Math.random() < 0.35) a.push(p); if (!a.length) a.push(1 + Math.floor(Math.random() * s)); files.push(a); }
      for (var q = 1; q <= s; q++) if (!files.some(function (x) { return x.indexOf(q) >= 0; })) { var k = Math.floor(Math.random() * f); files[k].push(q); files[k].sort(function (a, b) { return a - b; }); }
      load({ s: s, files: files });
    }
    root.className = "vw sc-root";
    root.innerHTML = '<div class="vw-stats" aria-live="polite"></div><div class="vw-stage sc-stage"></div><div class="vw-hint">' + T.hint + '</div>' +
      '<div class="vw-controls"><div class="vw-row"></div></div>';
    var stats = root.querySelector(".vw-stats"), stage = root.querySelector(".vw-stage"), row = root.querySelector(".vw-row");
    function btn(label, fn) { var b = document.createElement("button"); b.className = "vw-btn"; b.textContent = label; b.setAttribute("aria-label", label); b.onclick = fn; row.appendChild(b); }
    btn(T.reset, function () { deleted = deleted.map(function () { return false; }); render(); });
    presets.forEach(function (p, i) { btn(T.ex + " " + (i + 1), function () { load(p); }); });
    btn(T.rnd, random);
    function render() {
      var fr = freedParts(cur.s, cur.files, deleted);
      var j = deleted.filter(Boolean).length;
      stats.textContent = T.del + ": " + j + " / " + cur.files.length + "　" + T.freed + ": " + fr.length;
      var cell = Math.max(22, Math.min(44, Math.floor((stage.clientWidth - 90) / cur.s)));
      var h = '<table class="sc-table" style="--sc-cell:' + cell + 'px"><tr><th></th>';
      for (var p = 1; p <= cur.s; p++) h += '<th class="sc-part' + (fr.indexOf(p) >= 0 ? " sc-freed" : "") + '">' + p + "</th>";
      h += "</tr>";
      cur.files.forEach(function (f, i) {
        h += '<tr class="sc-file' + (deleted[i] ? " sc-del" : "") + '" tabindex="0" role="button" data-i="' + i + '" aria-pressed="' + deleted[i] +
          '" aria-label="' + T.file + " " + (i + 1) + " {" + f.join(",") + "} " + (deleted[i] ? T.delt : T.keep) + '"><th>' + T.file.charAt(0) + (i + 1) + "</th>";
        for (var q = 1; q <= cur.s; q++) h += '<td>' + (f.indexOf(q) >= 0 ? '<span class="sc-dot"></span>' : "") + "</td>";
        h += "</tr>";
      });
      stage.innerHTML = h + "</table>";
    }
    stage.addEventListener("click", function (e) { var tr = e.target.closest("tr[data-i]"); if (!tr) return; var i = +tr.dataset.i; deleted[i] = !deleted[i]; render(); stage.querySelector('tr[data-i="' + i + '"]').focus(); });
    stage.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.dataset.i !== undefined) { e.preventDefault(); e.target.click(); } });
    new ResizeObserver(function () { render(); }).observe(stage);
    load(presets[0]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
