// Player of the demos on problem pages: one worked example shown as a loop of
// frames that advance by themselves (javascripts/demos/<name>.js).
//
// A demo calls window.pzDemo(root, { stage, frames, draw }) where
//   root   is its element `#<name>-demo` on the page,
//   stage  is the element it draws in (placed below the counts and the caption),
//   frames is a list of { caption, stats: [[label, value], ...], ms? },
//   draw(frame, index) draws one frame on the stage; it is also called again
//          when the stage changes size, so it must not depend on the previous frame.
// The player lays out the counts, a caption of up to three lines, the stage and
// a row of controls (previous, pause/play, next, the frame number), in the same
// look as the viewers (stylesheets/viewers.css, stylesheets/demo.css). Nothing it
// shows moves the parts around it. It does not advance while its panel is
// hidden (another tab is in front) or the page is not visible.
window.pzDemo = (root, { stage, frames, draw, interval = 2600, lastMs = 4200 }) => {
  const en = document.documentElement.lang.startsWith("en");
  const T = en ? { prev: "Previous frame", next: "Next frame", pause: "Pause", play: "Play" }
    : { prev: "前のコマ", next: "次のコマ", pause: "止める", play: "再生" };
  const el = (tag, attrs = {}, text) => {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    if (text !== undefined) e.textContent = text;
    return e;
  };
  root.classList.add("vw", "dm");
  const stats = el("div", { class: "vw-stats" });
  stage.classList.add("dm-stage");
  const caption = el("p", { class: "dm-caption", "aria-live": "polite" });
  const row = el("div", { class: "vw-row dm-row" });
  const prev = el("button", { type: "button", class: "vw-btn", "aria-label": T.prev }, "‹");
  const play = el("button", { type: "button", class: "vw-btn vw-swap" });
  play.append(el("span", {}, T.pause), el("span", {}, T.play));
  const next = el("button", { type: "button", class: "vw-btn", "aria-label": T.next }, "›");
  const where = el("span", { class: "dm-where" });
  const bar = el("span", { class: "dm-bar", "aria-hidden": "true" });
  const fill = el("i");
  bar.appendChild(fill);
  row.append(prev, play, next, where, bar);
  root.append(stats, caption, stage, row);

  let k = 0, playing = true, timer = null;
  const hidden = () => document.hidden || !!root.closest('[aria-hidden="true"]');
  const show = (i) => {
    k = (i + frames.length) % frames.length;
    const f = frames[k];
    draw(f, k);
    const stat = ([label, v]) => { const s = el("span", { class: "vw-stat" }, label); s.appendChild(el("strong", {}, String(v))); return s; };
    stats.replaceChildren(...(f.stats || []).map(stat));
    caption.textContent = f.caption;
    where.textContent = `${k + 1} / ${frames.length}`;
    fill.style.width = `${(100 * (k + 1)) / frames.length}%`;
  };
  const schedule = () => {
    clearTimeout(timer);
    if (!playing) return;
    const f = frames[k];
    timer = setTimeout(() => {
      if (!hidden()) show(k + 1);
      schedule();
    }, f.ms || (k === frames.length - 1 ? lastMs : interval));
  };
  const setPlaying = (p) => {
    playing = p;
    play.children[0].classList.toggle("on", p);
    play.children[1].classList.toggle("on", !p);
    play.setAttribute("aria-pressed", String(!p));
    schedule();
  };
  play.addEventListener("click", () => setPlaying(!playing));
  prev.addEventListener("click", () => { show(k - 1); setPlaying(false); });
  next.addEventListener("click", () => { show(k + 1); setPlaying(false); });

  let rtimer;
  new ResizeObserver(() => { clearTimeout(rtimer); rtimer = setTimeout(() => draw(frames[k], k), 100); }).observe(stage);
  show(0);
  setPlaying(true);
};
