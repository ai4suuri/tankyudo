// One-screen layout of a problem page.
//
// A problem page marks its sections with heading ids: `## 問題 {#statement}`,
// `{#demo}`, `{#viewer}`, `{#questions}`, `{#source}`. The Markdown stays a
// plain sequence of sections (so the in-page editor of the draft build keeps
// working); here each section is moved into its own panel of a grid that fits
// the window (stylesheets/problem.css). Runs after editor.js, which has already
// grouped the top-level nodes into blocks; moving those blocks does not change
// what the editor saves. The evaluator's sheet, when the build adds one
// (hooks/problems.py), is a single element `.pz-eval-src` at the end of the
// page, outside the page's own sections; it becomes the last sheet.
(() => {
  const article = document.querySelector("article.md-content__inner");
  if (!article || !article.querySelector("h2#statement")) return;

  const AREAS = ["statement", "demo", "viewer", "questions", "source"];
  const evalSrc = article.querySelector(".pz-eval-src");
  if (evalSrc) evalSrc.remove();
  const head = document.createElement("header");
  head.className = "pz-head";
  const grid = document.createElement("div");
  grid.className = "pz-grid";
  const panels = {};
  AREAS.forEach((a) => {
    const p = document.createElement("section");
    p.className = `pz-panel pz-${a}`;
    panels[a] = p;
  });

  // Top-level children in order; a block wrapper of the editor counts as the
  // element it contains. Content before the first known h2 goes to the header.
  const headingOf = (node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return null;
    const h = node.matches("h2") ? node : node.matches(".pe-block") ? node.querySelector(":scope > h2") : null;
    return h && AREAS.includes(h.id) ? h.id : null;
  };
  let target = head;
  for (const node of Array.from(article.childNodes)) {
    if (node.nodeType === Node.ELEMENT_NODE && (node.matches(".md-content__button, #pe-data, #pe-toggle, script"))) continue;
    const area = headingOf(node);
    if (area) target = panels[area];
    target.appendChild(node);
  }
  if (evalSrc) {
    const p = document.createElement("section");
    p.className = "pz-panel pz-evaluation";
    const h = document.createElement("h2");
    h.id = "evaluation";
    h.textContent = evalSrc.dataset.label;
    p.append(h, ...evalSrc.childNodes);
    panels.evaluation = p;
  }
  // A stack of sheets: each has an ear named by its heading, and pressing an
  // ear brings its sheet forward. The problem, the questions, the source and
  // the evaluation form one stack; the demo and the viewer, when the page has
  // both, form a second one beside it.
  const stack = (areas, cls) => {
    const folder = document.createElement("div");
    folder.className = `pz-folder ${cls}`;
    const ears = document.createElement("div");
    ears.className = "pz-ears";
    ears.setAttribute("role", "tablist");
    const sheets = document.createElement("div");
    sheets.className = "pz-sheets";
    const tabs = [];
    areas.forEach((a) => {
      const panel = panels[a];
      if (!panel || !panel.childNodes.length) return;
      const h = panel.querySelector("h2");
      const ear = document.createElement("button");
      ear.type = "button";
      ear.className = `pz-ear pz-ear-${a}`;
      ear.id = `pz-ear-${a}`;
      ear.setAttribute("role", "tab");
      ear.setAttribute("aria-controls", `pz-sheet-${a}`);
      ear.textContent = h ? Array.from(h.childNodes).filter((n) => !(n.matches && n.matches(".headerlink"))).map((n) => n.textContent).join("").trim() : a;
      panel.id = `pz-sheet-${a}`;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", ear.id);
      ears.appendChild(ear);
      sheets.appendChild(panel);
      tabs.push([ear, panel]);
    });
    const front = (i) => {
      tabs.forEach(([ear, panel], j) => {
        ear.setAttribute("aria-selected", String(i === j));
        ear.tabIndex = i === j ? 0 : -1;
        // The front ear lies on top; of the others, ears to the left lie on top
        // of those to their right.
        ear.style.zIndex = String(i === j ? tabs.length + 1 : tabs.length - j);
        panel.setAttribute("aria-hidden", String(i !== j));
      });
    };
    tabs.forEach(([ear], i) => ear.addEventListener("click", () => front(i)));
    ears.addEventListener("keydown", (e) => {
      const i = tabs.findIndex(([ear]) => ear === document.activeElement);
      if (i < 0 || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      const k = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      front(k);
      tabs[k][0].focus();
    });
    front(0);
    folder.append(ears, sheets);
    return folder;
  };
  grid.appendChild(stack(["statement", "questions", "source", "evaluation"], "pz-main"));
  const hasDemo = panels.demo.childNodes.length > 0, hasViewer = panels.viewer.childNodes.length > 0;
  const side = hasDemo && hasViewer ? stack(["demo", "viewer"], "pz-side") : null;
  if (side) grid.appendChild(side);
  else if (hasViewer) grid.appendChild(panels.viewer);
  else if (hasDemo) grid.appendChild(panels.demo);
  else grid.classList.add("pz-no-viewer");

  // The viewer alone, as one HTML file the reader can keep and edit
  // (written by hooks/viewer_download.py next to this page).
  const viewer = panels.viewer.querySelector("[data-download]");
  if (viewer) {
    const name = viewer.id.slice(0, -"-viewer".length);
    const en = document.documentElement.lang.startsWith("en");
    const link = document.createElement("a");
    link.className = "pz-download";
    link.href = viewer.dataset.download;
    link.download = `${name}.html`;
    link.textContent = en ? "Download HTML" : "HTML をダウンロード";
    link.title = en ? "Save this viewer as one HTML file to use and edit on your computer"
      : "このビューワーを1つの HTML ファイルとして保存し、手元で使ったり書き換えたりできます";
    // Next to the heading, in its line; at the end of the ears when the
    // heading is an ear.
    const heading = panels.viewer.querySelector("h2");
    if (side) side.querySelector(".pz-ears").appendChild(link);
    else (heading || panels.viewer).appendChild(link);
  }
  article.append(head, grid);
  document.body.classList.add("pz-page");

  // The last paragraph of the problem is the challenge itself; it is set apart.
  const asks = panels.statement.querySelectorAll("p");
  if (asks.length > 1) asks[asks.length - 1].classList.add("pz-ask");

  // Questions are a deck of cards, one shown at a time; the Markdown keeps them
  // as a plain list.
  const list = panels.questions.querySelector("ul, ol");
  if (list && list.children.length > 1) {
    const cards = Array.from(list.children);
    list.classList.add("pz-deck");
    const pager = document.createElement("div");
    pager.className = "pz-pager";
    const button = (label, text) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pz-flip";
      b.setAttribute("aria-label", label);
      b.textContent = text;
      return b;
    };
    const prev = button("前の問い", "‹");
    const next = button("次の問い", "›");
    const where = document.createElement("span");
    where.className = "pz-where";
    where.setAttribute("aria-live", "polite");
    pager.append(prev, where, next);
    list.after(pager);
    let k = 0;
    const show = (i) => {
      k = (i + cards.length) % cards.length;
      cards.forEach((c, j) => c.classList.toggle("pz-current", j === k));
      where.textContent = `${k + 1} / ${cards.length}`;
    };
    prev.addEventListener("click", () => show(k - 1));
    next.addEventListener("click", () => show(k + 1));
    list.addEventListener("click", () => show(k + 1));
    panels.questions.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(k - 1);
      if (e.key === "ArrowRight") show(k + 1);
    });
    show(0);
  }

  // The grid takes the rest of the window below its own top edge.
  const fit = () => {
    const top = grid.getBoundingClientRect().top + window.scrollY;
    document.documentElement.style.setProperty("--pz-grid-h", `${window.innerHeight - top - 12}px`);
  };
  fit();
  window.addEventListener("resize", fit);
})();
