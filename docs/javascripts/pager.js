// Pages of the list of problems (the grid `.pz-list` of hooks/problems.py):
// as many rows of cards as fit the window (one to four), with the page numbers
// below to move between pages. On a phone (one column) a page is six cards to
// scroll through. The number of cards on a page thus follows the size of the
// window (stylesheets/problem.css); the page in view is kept in the address as
// ?page=N. Without this script every card shows.
(() => {
  const grid = document.querySelector(".grid.cards.pz-list");
  const list = grid && grid.querySelector(":scope > ul");
  if (!list) return;
  const en = document.documentElement.lang.startsWith("en");
  const T = en ? { nav: "Pages", prev: "Previous page", next: "Next page" }
    : { nav: "ページ", prev: "前のページ", next: "次のページ" };
  const items = [...list.children];
  const pager = document.createElement("nav");
  pager.className = "pz-pager";
  pager.setAttribute("aria-label", T.nav);
  grid.after(pager);

  const columns = () => getComputedStyle(grid).gridTemplateColumns.split(" ").length;
  // Rows that fit between the top of the grid and the bottom of the window,
  // leaving room for the page numbers; measured on the tallest card.
  const rows = () => {
    const hidden = items.filter((li) => li.hidden);
    hidden.forEach((li) => { li.hidden = false; });
    const tall = Math.max(...items.map((li) => li.getBoundingClientRect().height));
    hidden.forEach((li) => { li.hidden = true; });
    const gap = parseFloat(getComputedStyle(grid).rowGap) || 0;
    const top = grid.getBoundingClientRect().top + scrollY;
    const room = innerHeight - top - pager.offsetHeight - 24;
    return Math.min(4, Math.max(1, Math.floor((room + gap) / (tall + gap))));
  };
  let size = 10; // until measured
  const measure = () => { const c = columns(); size = c > 1 ? c * rows() : 6; };
  const perPage = () => size;
  let first = 0; // index of the first card in view, kept when the width changes
  const button = (label, page, attrs = {}) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    Object.entries(attrs).forEach(([k, v]) => b.setAttribute(k, v));
    b.addEventListener("click", () => { show(page); grid.scrollIntoView({ block: "start" }); });
    return b;
  };
  const show = (page) => {
    const n = perPage(), pages = Math.ceil(items.length / n);
    page = Math.min(Math.max(page, 1), pages);
    first = (page - 1) * n;
    items.forEach((li, i) => { li.hidden = i < first || i >= first + n; });
    const prev = button("‹", page - 1, { "aria-label": T.prev });
    const next = button("›", page + 1, { "aria-label": T.next });
    prev.disabled = page === 1;
    next.disabled = page === pages;
    const nums = Array.from({ length: pages }, (_, k) =>
      button(String(k + 1), k + 1, k + 1 === page ? { "aria-current": "page" } : {}));
    pager.replaceChildren(prev, ...nums, next);
    pager.hidden = pages < 2;
    const url = new URL(location.href);
    if (page === 1) url.searchParams.delete("page"); else url.searchParams.set("page", page);
    history.replaceState(null, "", url);
  };
  document.querySelector("article.md-content__inner")?.classList.add("pz-list-page");
  show(1); // a row of page numbers in place before measuring
  measure();
  show(parseInt(new URLSearchParams(location.search).get("page"), 10) || 1);
  addEventListener("resize", () => {
    const old = size;
    measure();
    if (size !== old) show(Math.floor(first / size) + 1);
  });
})();
