// In-page editor of the draft build. Not shipped in the public build (hooks/stage.py).
//
// hooks/editor.py splits the page source into top-level Markdown blocks, puts
// <!--pe:N--> in front of the rendered output of block N, and embeds the source
// as JSON (#pe-data). Here each group of rendered elements is wrapped so that a
// click turns it into its source text. Edited blocks are previewed with marked +
// KaTeX (an approximation of the real build). "Save" sends the whole page to
// `mkdocs serve`, which writes it to its source file in the local checkout and
// rebuilds (hooks/editor.py, on_serve). Committing and merging is left to git.
//
// Unsaved edits, including text typed into a block not yet applied, are kept
// in localStorage per source file, so a reload (a server restart, a rebuild
// after another file changed) does not lose them. On load they are put back on
// the blocks whose source is unchanged; edits whose block has changed since are
// kept aside and can be copied from the bar.
(() => {
  const dataEl = document.getElementById("pe-data");
  const toggle = document.getElementById("pe-toggle");
  const article = document.querySelector("article.md-content__inner");
  if (!dataEl || !toggle || !article) return;

  const data = JSON.parse(dataEl.textContent);
  const en = data.lang === "en";
  const served = location.protocol === "http:" || location.protocol === "https:";
  const T = en
    ? {
        empty: "(not shown on the page)", ok: "Apply", cancel: "Cancel",
        hint: "⌘/Ctrl+Enter to apply, Esc to cancel. Markdown and $…$ math as in the source.",
        status0: "Click a paragraph, table or formula to edit its source.",
        statusN: (n) => `${n} part(s) changed, not saved yet. The changed parts are a preview.`,
        save: "Save to source", revert: "Discard changes", done: "Finish editing",
        confirmRevert: "Discard all changes on this page?",
        leave: "Changes on this page have not been saved.",
        noServer: "Saving works only on pages opened with mkdocs serve (http://127.0.0.1:8000/).",
        down: "Could not reach the server. Start it with ./edit.sh and save again; the changes are kept in this browser.",
        restored: (n) => `${n} unsaved change(s) from before the reload were restored. Save them to keep them in the source.`,
        lost: (n) => `${n} unsaved change(s) could not be restored because the source has changed since. Copy them and redo them by hand.`,
        copyLost: "Copy unrestored drafts", copied: "Copied to the clipboard.",
        failed: "Not saved",
        stale: `docs/${data.path} has changed since this page was built (e.g. after git pull). Reload the page and edit again.`,
        saved: `Saved to docs/${data.path}. The page is rebuilt and reloaded; commit with git.`,
      }
    : {
        empty: "（ページには表示されない部分）", ok: "確定", cancel: "取り消す",
        hint: "⌘/Ctrl+Enter で確定、Esc で取り消し。原稿と同じ Markdown と $…$ の数式で書きます。",
        status0: "段落・表・数式を押すと、その部分の原稿を直せます。",
        statusN: (n) => `${n} か所を変更し、まだ保存していません。変更した部分の表示は仮のものです。`,
        save: "原稿に保存", revert: "変更を捨てる", done: "編集を終える",
        confirmRevert: "このページの変更をすべて捨てますか？",
        leave: "このページの変更はまだ保存されていません。",
        noServer: "保存できるのは mkdocs serve で開いたページ（http://127.0.0.1:8000/）だけです。",
        down: "サーバーにつながりませんでした。./edit.sh で起動してから、もう一度保存してください。変更はこのブラウザに残っています。",
        restored: (n) => `読み込み直す前の未保存の変更 ${n} か所を戻しました。原稿に残すには保存してください。`,
        lost: (n) => `未保存の変更 ${n} か所は、その後に原稿が変わったため戻せませんでした。コピーして手で直してください。`,
        copyLost: "戻せなかった下書きをコピー", copied: "クリップボードにコピーしました。",
        failed: "保存できませんでした",
        stale: `このページを作った後に docs/${data.path} が変わっています（git pull の後など）。ページを読み込み直してから直してください。`,
        saved: `docs/${data.path} に保存しました。ページは作り直されて読み込み直されます。commit は git で行います。`,
      };

  const original = data.blocks.slice();
  const current = data.blocks.slice();
  const shownHTML = {};
  const pending = {}; // block index -> text typed into its open input, not applied yet
  let lost = []; // stored edits whose block has changed in the source since
  let restored = false;
  const KEY = `pe-draft:${data.path}`;
  const MATH = [
    { left: "$$", right: "$$", display: true },
    { left: "$", right: "$", display: false },
    { left: "\\(", right: "\\)", display: false },
    { left: "\\[", right: "\\]", display: true },
  ];

  // Wrap the rendered output of each source block.
  const wrappers = [];
  let wrap = null;
  for (const node of Array.from(article.childNodes)) {
    const m = node.nodeType === Node.COMMENT_NODE && /^pe:(\d+)$/.exec(node.data);
    if (m) {
      wrap = document.createElement("div");
      wrap.className = "pe-block";
      wrap.dataset.pe = m[1];
      wrap.dataset.peEmpty = T.empty;
      node.replaceWith(wrap);
      wrappers[+m[1]] = wrap;
    } else if (node.nodeType === Node.ELEMENT_NODE && node.matches(".footnote, .pz-notice")) {
      // footnotes are collected at the end of the page, and the notice under the
      // source of a problem page is added by hooks/problems.py: not part of any block
      wrap = null;
    } else if (wrap) {
      wrap.appendChild(node);
    }
  }
  wrappers.forEach((w) => { if (!w.textContent.trim()) w.classList.add("pe-empty"); });

  const changed = () => current.reduce((n, s, i) => n + (s !== original[i] ? 1 : 0), 0);
  const source = () => data.prefix + current.join("");
  const trailing = (s) => /\s*$/.exec(s)[0];
  // The source of block i after replacing its text with what was typed.
  function settle(i, typed) {
    const text = typed.replace(/\s+$/, "");
    const tail = trailing(original[i]) || (i < original.length - 1 ? "\n\n" : "\n");
    const next = text ? text + (/\n\n$/.test(tail) || i === original.length - 1 ? tail : "\n\n") : "";
    return next.replace(/\s+$/, "") === original[i].replace(/\s+$/, "") ? original[i] : next;
  }

  // Keep every unsaved edit in this browser, keyed by the block's source text on disk.
  function persist() {
    const edits = [];
    current.forEach((s, i) => {
      const text = i in pending ? settle(i, pending[i]) : s;
      if (text !== original[i]) edits.push({ orig: original[i], text });
    });
    try {
      if (edits.length || lost.length) localStorage.setItem(KEY, JSON.stringify({ edits, lost }));
      else localStorage.removeItem(KEY);
    } catch {}
  }
  const escapeHTML = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // Approximate rendering of one block: marked for Markdown, KaTeX for math, admonitions by hand.
  function render(md) {
    if (!window.marked) return `<pre>${escapeHTML(md)}</pre>`;
    const adm = /^[!?]{3}\+?\s+(\w+)(?:\s+"([^"]*)")?\n([\s\S]*)$/.exec(md);
    if (adm) {
      const body = adm[3].replace(/^ {4}/gm, "");
      const title = adm[2] !== undefined ? adm[2] : adm[1][0].toUpperCase() + adm[1].slice(1);
      return `<div class="admonition ${adm[1]}"><p class="admonition-title">${escapeHTML(title)}</p>${render(body)}</div>`;
    }
    const math = [];
    const hold = (s) => `PEMATH${math.push(s) - 1}X`;
    const text = md
      .replace(/\$\$[\s\S]+?\$\$/g, hold)
      .replace(/\\\([\s\S]+?\\\)|\\\[[\s\S]+?\\\]/g, hold)
      .replace(/\$[^$\n]+?\$/g, hold);
    return window.marked.parse(text).replace(/PEMATH(\d+)X/g, (_, i) => escapeHTML(math[+i]));
  }

  function show(i) {
    const w = wrappers[i];
    if (current[i] === original[i]) {
      w.innerHTML = shownHTML[i];
    } else {
      w.innerHTML = render(current[i].trim());
      if (window.renderMathInElement) window.renderMathInElement(w, { delimiters: MATH });
    }
    w.classList.toggle("pe-changed", current[i] !== original[i]);
    w.classList.toggle("pe-empty", !w.textContent.trim());
    w.classList.remove("pe-open");
    delete pending[i];
    persist();
    updateBar();
  }

  function open(i) {
    const w = wrappers[i];
    if (!w.classList.contains("pe-changed")) shownHTML[i] = w.innerHTML;
    w.classList.add("pe-open");
    w.classList.remove("pe-empty");
    w.innerHTML = "";
    const area = document.createElement("textarea");
    area.className = "pe-area";
    area.value = current[i].replace(/\s+$/, "");
    area.spellcheck = false;
    const row = document.createElement("div");
    row.className = "pe-row";
    const ok = button(T.ok, true);
    const cancel = button(T.cancel);
    const hint = document.createElement("span");
    hint.className = "pe-hint";
    hint.textContent = T.hint;
    row.append(ok, cancel, hint);
    row.addEventListener("click", (e) => e.stopPropagation()); // the block is re-rendered under the click
    w.append(area, row);
    const fit = () => { area.style.height = "auto"; area.style.height = area.scrollHeight + 4 + "px"; };
    area.addEventListener("input", () => { fit(); pending[i] = area.value; persist(); });
    const apply = () => {
      current[i] = settle(i, area.value);
      show(i);
    };
    w.peApply = apply;
    ok.addEventListener("click", apply);
    cancel.addEventListener("click", () => show(i));
    area.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); show(i); }
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); apply(); }
    });
    fit();
    area.focus();
  }

  function button(label, primary) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pe-btn" + (primary ? " pe-primary" : "");
    b.textContent = label;
    return b;
  }

  // Edit mode and the bottom bar.
  let bar = null;
  let status = null;
  let saveBtn = null;
  let lostBtn = null;
  let note = "";
  function updateBar() {
    if (!bar) return;
    const n = changed();
    const parts = [];
    if (!served) parts.push(T.noServer);
    else if (n) parts.push(restored ? T.restored(n) : T.statusN(n));
    if (lost.length) parts.push(T.lost(lost.length));
    status.textContent = parts.join(" ") || note || T.status0;
    saveBtn.disabled = n === 0 || !served;
    lostBtn.hidden = !lost.length;
  }
  function buildBar() {
    bar = document.createElement("div");
    bar.className = "pe-bar";
    bar.hidden = true;
    status = document.createElement("span");
    status.className = "pe-status";
    status.setAttribute("role", "status");
    saveBtn = button(T.save, true);
    saveBtn.addEventListener("click", save);
    lostBtn = button(T.copyLost);
    lostBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lost.map((e) => e.text.trim()).join("\n\n---\n\n"));
        status.textContent = T.copied;
      } catch {}
    });
    const revert = button(T.revert);
    revert.addEventListener("click", () => {
      if ((!changed() && !lost.length) || !confirm(T.confirmRevert)) return;
      lost = [];
      restored = false;
      original.forEach((s, i) => { if (current[i] !== s) { current[i] = s; show(i); } });
      persist();
      updateBar();
    });
    const done = button(T.done);
    done.addEventListener("click", () => setMode(false));
    bar.append(status, saveBtn, lostBtn, revert, done);
    document.body.append(bar);
  }
  function setMode(on) {
    if (!bar) buildBar();
    document.body.classList.toggle("pe-on", on);
    toggle.setAttribute("aria-pressed", String(on));
    bar.hidden = !on;
    if (!on) wrappers.forEach((w) => { if (w.classList.contains("pe-open")) w.peApply(); });
    try { sessionStorage.setItem("pe-on", on ? "1" : ""); } catch {}
    updateBar();
  }
  toggle.addEventListener("click", () => setMode(!document.body.classList.contains("pe-on")));
  try { if (sessionStorage.getItem("pe-on")) setMode(true); } catch {} // kept across the reload after saving

  article.addEventListener("click", (e) => {
    if (!document.body.classList.contains("pe-on")) return;
    const w = e.target.closest(".pe-block");
    if (!w || w.classList.contains("pe-open")) return;
    e.preventDefault();
    open(+w.dataset.pe);
  });

  window.addEventListener("beforeunload", (e) => {
    if (changed() || Object.keys(pending).length) { e.preventDefault(); e.returnValue = T.leave; }
  });

  // Put back the edits kept from before the last reload.
  let draft = null;
  try { draft = JSON.parse(localStorage.getItem(KEY) || "null"); } catch {}
  if (draft) {
    const used = new Set();
    for (const e of draft.edits || []) {
      if (original.includes(e.text)) continue; // already in the source (saved)
      const i = original.findIndex((s, j) => s === e.orig && !used.has(j) && wrappers[j]);
      if (i < 0) { lost.push(e); continue; }
      used.add(i);
      shownHTML[i] = wrappers[i].innerHTML;
      current[i] = e.text;
      show(i);
      restored = true;
    }
    lost.push(...(draft.lost || []));
    persist();
    if (restored || lost.length) setMode(true);
  }

  // The saved text becomes the new baseline, so later edits are compared with the file on disk.
  function markSaved(message) {
    wrappers.forEach((w, i) => {
      if (current[i] !== original[i]) { shownHTML[i] = w.innerHTML; w.classList.remove("pe-changed"); }
      original[i] = current[i];
    });
    note = message;
    restored = false;
    persist();
    updateBar();
  }

  async function save() {
    saveBtn.disabled = true;
    let res;
    try {
      res = await fetch(new URL("__portal_edit__", location.href), {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Portal-Edit": "1" },
        body: JSON.stringify({ path: data.path, base: data.prefix + original.join(""), text: source() }),
      });
    } catch {
      res = null;
    }
    if (res && res.ok) return markSaved(T.saved);
    note = "";
    updateBar();
    const info = res && (res.headers.get("Content-Type") || "").startsWith("application/json")
      ? await res.json().catch(() => null) : null;
    status.textContent = res && res.status === 409 ? T.stale : info ? `${T.failed}: ${info.message}` : served && !res ? T.down : T.noServer;
  }
})();
