/* デモ：部品 1〜6、ファイル {1,2},{2,3},{3,4},{4,5},{5,6}。
   F2→F4→F3 の順に削除する一つの手順を見せる。
   確かめたこと（node verify.js、全探索と照合）：
   j=1 {F2}→0個、j=2 {F2,F4}→0個、j=3 {F2,F3,F4}→2個（部品3,4）。
   いずれもその j での最大値より小さい（最大値はページに出さない）。 */
(function () {
  "use strict";
  var S = 6, FILES = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]];
  function freedParts(s, files, del) {
    var out = [];
    for (var p = 1; p <= s; p++) if (!files.some(function (f, i) { return !del[i] && f.indexOf(p) >= 0; })) out.push(p);
    return out;
  }
  if (typeof module !== "undefined") module.exports = { freedParts: freedParts, S: S, FILES: FILES };
  if (typeof document === "undefined") return;
  function init() {
    var root = document.getElementById("shelf-cleanup-demo");
    if (!root || !window.pzDemo) return;
    var ja = (document.documentElement.lang || "ja").indexOf("en") !== 0;
    var D = function (a) { return FILES.map(function (_, i) { return a.indexOf(i) >= 0; }); };
    var raw = [
      { del: [], hl: null, ja: "部品 1〜6 とファイル F1〜F5。点はファイルが使う部品です。どのファイルにも使われなくなった部品は片付けられます。", en: "Parts 1–6 and files F1–F5. Dots mark the parts a file uses. A part used by no remaining file can be cleared." },
      { del: [1], hl: null, ja: "F2 {2,3} を削除します。j = 1 です。", en: "Delete F2 {2,3}. Now j = 1." },
      { del: [1], hl: 2, ja: "部品 2 は F1 がまだ使い、部品 3 は F3 がまだ使うので、どちらも片付けられません。", en: "Part 2 is still used by F1 and part 3 by F3, so neither can be cleared." },
      { del: [1, 3], hl: null, ja: "続けて F4 {4,5} を削除します。j = 2 ですが、部品 4 と 5 もまだ別のファイルが使っています。", en: "Next delete F4 {4,5}. Now j = 2, but parts 4 and 5 are still used by other files." },
      { del: [1, 2, 3], hl: null, ja: "F3 {3,4} も削除します。j = 3 で、部品 3 と 4 を使うファイルがなくなりました。", en: "Also delete F3 {3,4}. Now j = 3, and no file uses parts 3 and 4 any more." },
      { del: [1, 2, 3], hl: 3, ja: "片付けられる部品は 3 と 4 の 2 個です。これは削除の選び方の一つにすぎません。", en: "Two parts, 3 and 4, can be cleared. This is just one way of choosing files to delete." },
      { del: [], hl: null, ja: "問い：各 j で、どの j 個を削除すれば片付く部品が最も多くなるでしょうか。その最大値は j とともにどう並ぶでしょうか。", en: "Question: for each j, which j files clear the most parts? How do these maxima line up as j grows?" }
    ];
    var frames = raw.map(function (r) {
      var del = D(r.del), fr = freedParts(S, FILES, del);
      return { del: del, freed: fr, hl: r.hl, caption: ja ? r.ja : r.en,
        stats: [[ja ? "削除 j" : "Deleted j", String(r.del.length)], [ja ? "片付く部品" : "Cleared", String(fr.length)]] };
    });
    var stage = document.createElement("div");
    stage.className = "vw-stage sc-stage dm-sc-stage";
    stage.setAttribute("aria-hidden", "true");
    function draw(f) {
      var h = '<table class="sc-table" style="--sc-cell:40px"><tr><th></th>';
      for (var p = 1; p <= S; p++) h += '<th class="sc-part' + (f.freed.indexOf(p) >= 0 ? " sc-freed" : "") + (f.hl === p ? " dm-sc-hl" : "") + '">' + p + "</th>";
      h += "</tr>";
      FILES.forEach(function (fl, i) {
        h += '<tr class="sc-file dm-sc-file' + (f.del[i] ? " sc-del" : "") + '"><th>F' + (i + 1) + "</th>";
        for (var q = 1; q <= S; q++) h += "<td>" + (fl.indexOf(q) >= 0 ? '<span class="sc-dot"></span>' : "") + "</td>";
        h += "</tr>";
      });
      stage.innerHTML = h + "</table>";
    }
    window.pzDemo(root, { stage: stage, frames: frames, draw: draw });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
