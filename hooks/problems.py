"""Build the problem list on the home page from the problem pages.

Each problem is one page docs/problems/<id>.<lang>.md whose front matter has
`title`, `summary` and `tags`. A page that contains the line
`<!-- problems -->` gets that line replaced by a grid of cards (class pz-list,
shown a page at a time by javascripts/pager.js), one per
problem in the language being built, sorted by title; pages with
`sample: true` (the layout samples) come last. The line
`<!-- problems:featured -->` is replaced by the cards of the problems named
in the front matter `featured:` (a list of ids) of the page in the default
language, in that order.
A card on the home page shows the still image problems/thumbs/<id>.png when
there is one: the board of the problem's viewer, made by
scripts/capture_thumbs.py. The cards of the list page have no image.
The list page docs/problems/index.<lang>.md is not a problem.

Runs after hooks/editor.py, so the source blocks of the page stay editable;
the marker is one block and renders as the list.

The site navigation gets a section NAV_SECTION listing the same problems in
the same order, after the home page (in the drawer opened by the menu button).
The list page comes first in the section, so the tab opens the list.

The build also stops on a problem page that is not ready to be listed: a
missing front matter key or section (`{#statement}`, `{#questions}`,
`{#source}`; `{#viewer}` is optional), a placeholder left by
scripts/new_problem.py, the draft notice, or an HTML comment (which would
reach the public HTML, e.g. the generator's examples kept in a draft).

A problem page may also carry the record of the inquiry-potential evaluator in
its front matter: `evaluation:` is the evaluator's final JSON, as one line,
and `evaluator:` its version (e.g. `ver0.9`). It is rendered as one more sheet
of the stack (javascripts/problem-layout.js picks up the element). Setting
`extra.problem_evaluation: false` in mkdocs.yml drops the sheet from every
page, in both stages; nothing else on the pages depends on it.

Every problem page ends its {#source} section (the last one) with NOTICE: the
page was generated from the paper by the method of the prompts page, by the
authors of the site (listed in docs/about/), apart from the paper's authors.
"""
from __future__ import annotations

import html
import re
from pathlib import Path

from mkdocs.exceptions import PluginError
from mkdocs.utils.meta import get_data

MARKER = "<!-- problems -->"
FEATURED_MARKER = "<!-- problems:featured -->"
INDEX = "index"  # docs/problems/index.<lang>.md, the list page
REQUIRED_META = ("title", "summary", "tags")
REQUIRED_SECTIONS = ("statement", "questions", "source")
# Left by scripts/new_problem.py; the placeholders are the full-width parentheses it writes.
NOT_READY = ('!!! warning "下書き"', "（題名）", "（一覧に出す一行の紹介）", "（問題の設定）", "（最後の段落に、問いそのものを書く）",
             "（次に考える問い。1項目が1枚のカードになる）", "（文献。題名を DOI などへのリンクにする）", "<!--")
# Appended to the {#source} section of every problem page; the links are relative to docs/problems/.
NOTICE = {
    "ja": "このページは上記の論文から[こちら](../prompts/index.md)の方法で生成されたものです。"
          "本ページは[作成者](../about/index.md#authors)の責任によるもので、論文の著者とは独立な活動であるため、"
          "本ページの内容に依存した質問等を論文の著者に問い合わせることはお控えください。",
    "en": "This page was generated from the paper above by [this method](../prompts/index.md). "
          "It is the responsibility of its [authors](../about/index.md#authors) and independent of the paper's authors, "
          "so please do not send the paper's authors questions that depend on the content of this page.",
}
THUMBS = "thumbs"  # docs/problems/thumbs/<id>.png, the card images
NAV_SECTION = "問題一覧"  # translated in mkdocs.yml (nav_translations)
DEFAULT_LANG = "ja"  # the default language in mkdocs.yml; pages without a translation fall back to it
# The evaluator's stages in its own order, with their maximum level (evaluator/exploration_prompt_ver0.9.md).
STAGES = (("A_trial", 3), ("B_cues", 3), ("C_variation", 3), ("D_multipath", 3),
          ("E_milestones", 3), ("F_persistence", 3), ("G_comprehension", 3), ("H_tools", 2))
# Evaluator ver0.11 and later: the axes E1-E6 (inquiry potential) and U1-U3 (requirements for school), each 0-3,
# shown in two groups with no total (evaluator/exploration_prompt_ver0.11.md).
AXES = (("E", ("E1", "E2", "E3", "E4", "E5", "E6")), ("U", ("U1", "U2", "U3")))
AXIS_TEXT = {
    "ja": {"E": "探究可能性", "U": "高校の授業で用いるための要件",
           "E1": "E1 試行可能性", "E2": "E2 インスタンスの集団の振る舞い", "E3": "E3 特徴の見えやすさ",
           "E4": "E4 段階性", "E5": "E5 多角性", "E6": "E6 変形・拡張の余地",
           "U1": "U1 入口の低さ", "U2": "U2 着地可能性", "U3": "U3 持続性"},
    "en": {"E": "Inquiry potential", "U": "Requirements for school classes",
           "E1": "E1 Trialability", "E2": "E2 Behaviour of many instances", "E3": "E3 Visibility of features",
           "E4": "E4 Gradedness", "E5": "E5 Multiple approaches", "E6": "E6 Room for variation",
           "U1": "U1 Low entry", "U2": "U2 Reachable outcomes", "U3": "U3 Persistence"},
}
EVAL_TEXT = {
    "ja": {"label": "評価", "total": "総合点", "band": "帯", "sum": "重み付きの和",
           "reframe": "見立て直し", "warnings": "警告", "none": "なし",
           "note": "探究可能性の評価器 {v} が、書き直す前の問題文（問題生成器の出力）に付けた判定です。",
           "stages": ("A 試行可能性", "B 観察の手がかり", "C 変形の余地", "D 多段性・多方向性",
                      "E 到達点の段階", "F 持続性", "G 理解しやすさ", "H 道具の届きやすさ"),
           "types": {"ambiguity": "曖昧さ", "missing_or_contradiction": "条件の欠落・矛盾",
                     "uncertain_judgment": "判定に迷った点", "unverified_example": "未確認の例"}},
    "en": {"label": "Evaluation", "total": "Score", "band": "band", "sum": "weighted sum",
           "reframe": "Reframings", "warnings": "Warnings", "none": "none",
           "note": "The judgement of the inquiry-potential evaluator {v} on the problem before it was rewritten (the problem generator's output).",
           "stages": ("A Trial", "B Cues to observe", "C Room for variation", "D Stages and directions",
                      "E Graded goals", "F Persistence", "G Ease of understanding", "H Reach of tools"),
           "types": {"ambiguity": "Ambiguity", "missing_or_contradiction": "Missing or contradictory condition",
                     "uncertain_judgment": "Uncertain judgement", "unverified_example": "Unverified example"}},
}


def _problems(docs_dir: str, lang: str):
    """(link, meta) per problem, in `lang` where translated, else in the default language."""
    found = {}
    for path in sorted((Path(docs_dir) / "problems").glob("*.*.md")):
        stem, suffix = path.name[:-3].rsplit(".", 1)
        if stem == INDEX:
            continue
        if suffix == lang or (suffix == DEFAULT_LANG and stem not in found):
            _, meta = get_data(path.read_text(encoding="utf-8-sig"))
            found[stem] = (path.name, meta)
    return found


def _sorted(problems: dict):
    return sorted(problems.values(), key=lambda lm: _order(lm[1], lm[0]))


def _order(meta: dict, fallback: str):
    return (bool(meta.get("sample")), meta.get("title", fallback))


def on_config(config, **kwargs):
    nav = config["nav"]
    if nav is None or any(isinstance(e, dict) and NAV_SECTION in e for e in nav):
        return config
    stems = sorted({p.name.split(".")[0] for p in (Path(config["docs_dir"]) / "problems").glob("*.*.md")} - {INDEX})
    nav.insert(1, {NAV_SECTION: [f"problems/{INDEX}.md"] + [f"problems/{stem}.md" for stem in stems]})
    return config


def on_nav(nav, config, files, **kwargs):
    # Runs after the i18n plugin, so the pages are those of the language being built.
    for section in nav.items:
        if section.is_section and section.children and all(
                c.is_page and c.file.src_uri.startswith("problems/") for c in section.children):
            def key(c):
                if c.file.src_uri.split("/")[1].split(".")[0] == INDEX:
                    return (False,)
                _, meta = get_data(Path(c.file.abs_src_path).read_text(encoding="utf-8-sig"))
                c.title = meta.get("title", c.title)
                return (True,) + _order(meta, c.file.src_uri)
            section.children.sort(key=key)
    return nav


def _cards(problems, prefix: str, docs_dir: str, cls: str = "", thumbs: bool = True) -> str:
    items = []
    for name, meta in problems:
        link = prefix + name
        tags = " ".join(f"`{t}`" for t in meta.get("tags", []))
        stem = name.split(".")[0]
        image = ""
        if thumbs and (Path(docs_dir) / "problems" / THUMBS / f"{stem}.png").exists():
            alt = re.sub(r"[\[\]]", "", meta.get("title", stem))
            image = f"[![{alt}]({prefix}{THUMBS}/{stem}.png){{ .pz-thumb loading=lazy }}]({link})\n\n    "
        items.append(
            f"-   {image}**[{meta.get('title', link)}]({link})**\n\n"
            f"    ---\n\n    {meta.get('summary', '')}\n\n    {tags}\n"
        )
    return f'<div class="grid cards{cls}" markdown>\n\n' + "\n".join(items) + "\n</div>\n"


def _check_problem(page) -> None:
    # The source file, not the Markdown passed on by editor.py, which adds its own comments.
    src, markdown = page.file.src_uri, page.file.content_string
    errors = [f"missing {k}" for k in REQUIRED_META if not page.meta.get(k)]
    errors += [f"missing {{#{s}}}" for s in REQUIRED_SECTIONS if not re.search(rf"^## .*\{{#{s}\}}\s*$", markdown, re.M)]
    errors += [f"still has {m}" for m in NOT_READY if m in markdown]
    if errors:
        raise PluginError(f"{src}: not ready to be listed: {'; '.join(errors)}")


def _evaluation(ev: dict, version: str, lang: str) -> str:
    """The evaluation sheet as one HTML element (kept out of the editor's blocks)."""
    t, e = EVAL_TEXT.get(lang, EVAL_TEXT[DEFAULT_LANG]), html.escape
    if "stages" not in ev:
        return _evaluation_axes(ev, version, lang)
    stages = ev["stages"]
    rows = "".join(
        f'<li><span class="pz-ev-name">{e(name)}</span><span class="pz-ev-dots" aria-label="{stages[key]} / {top}">'
        + "".join(f'<i class="{"on" if k < stages[key] else ""}"></i>' for k in range(top))
        + f'</span><span class="pz-ev-num">{stages[key]}</span></li>'
        for (key, top), name in zip(STAGES, t["stages"]))
    reframe = "、".join(map(e, ev.get("reframe_mentions") or [])) if lang == "ja" else ", ".join(map(e, ev.get("reframe_mentions") or []))
    warns = "".join(f'<li><b>{e(t["types"].get(w.get("type"), w.get("type", "")))}</b> {e(w.get("detail", ""))}</li>'
                    for w in ev.get("warnings") or [] if w.get("detail"))
    return (f'\n\n<section class="pz-eval-src" data-label="{e(t["label"])}">'
            f'<p class="pz-ev-score"><span class="pz-ev-total">{ev["total"]}</span><span class="pz-ev-of">/ 10</span>'
            f'<span class="pz-ev-meta">{t["total"]} · {t["band"]} {e(str(ev["band"]))} · {t["sum"]} {ev["weighted_sum"]} / 53</span></p>'
            f'<ul class="pz-ev-stages">{rows}</ul>'
            f'<p class="pz-ev-line"><b>{t["reframe"]}</b> {reframe or t["none"]}</p>'
            f'<p class="pz-ev-line"><b>{t["warnings"]}</b>{"" if warns else " " + t["none"]}</p>'
            + (f'<ul class="pz-ev-warn">{warns}</ul>' if warns else "")
            + f'<p class="pz-ev-note">{e(t["note"].format(v=version))}</p></section>\n')


def _dots(name: str, level: int, top: int = 3) -> str:
    e = html.escape
    return (f'<li><span class="pz-ev-name">{e(name)}</span><span class="pz-ev-dots" aria-label="{level} / {top}">'
            + "".join(f'<i class="{"on" if k < level else ""}"></i>' for k in range(top))
            + f'</span><span class="pz-ev-num">{level}</span></li>')


def _evaluation_axes(ev: dict, version: str, lang: str) -> str:
    """The evaluation sheet of evaluator ver0.11 and later: E and U in separate lists, no total."""
    t, a, e = EVAL_TEXT.get(lang, EVAL_TEXT[DEFAULT_LANG]), AXIS_TEXT.get(lang, AXIS_TEXT[DEFAULT_LANG]), html.escape
    groups = "".join(
        f'<p class="pz-ev-line"><b>{e(a[g])}</b></p><ul class="pz-ev-stages">'
        + "".join(_dots(a[k], int(ev[g][k])) for k in keys) + "</ul>"
        for g, keys in AXES if isinstance(ev.get(g), dict))
    sep = "、" if lang == "ja" else ", "
    reframe = sep.join(map(e, ev.get("reframe_mentions") or []))
    warns = "".join(f'<li><b>{e(t["types"].get(w.get("type"), w.get("type", "")))}</b> {e(w.get("detail", ""))}</li>'
                    for w in ev.get("warnings") or [] if w.get("detail"))
    return (f'\n\n<section class="pz-eval-src" data-label="{e(t["label"])}">'
            + groups
            + f'<p class="pz-ev-line"><b>{t["reframe"]}</b> {reframe or t["none"]}</p>'
            f'<p class="pz-ev-line"><b>{t["warnings"]}</b>{"" if warns else " " + t["none"]}</p>'
            + (f'<ul class="pz-ev-warn">{warns}</ul>' if warns else "")
            + f'<p class="pz-ev-note">{e(t["note"].format(v=version))}</p></section>\n')


def on_page_markdown(markdown, page, config, files, **kwargs):
    is_list = page.file.src_uri.startswith(f"problems/{INDEX}.")
    if page.file.src_uri.startswith("problems/") and not is_list:
        _check_problem(page)
        lang = config["theme"]["language"]
        markdown += f'\n\n<p class="pz-notice" markdown>{NOTICE.get(lang, NOTICE[DEFAULT_LANG])}</p>\n'
        ev = page.meta.get("evaluation")
        if ev and config["extra"].get("problem_evaluation", True):
            markdown += _evaluation(ev, page.meta.get("evaluator", ""), config["theme"]["language"])
    if MARKER not in markdown and FEATURED_MARKER not in markdown:
        return markdown
    if is_list:
        prefix = ""
    elif not page.file.src_uri.count("/"):
        prefix = "problems/"
    else:
        raise ValueError(f"{page.file.src_uri}: the problem list links assume the home page or the list page")
    problems = _problems(config["docs_dir"], config["theme"]["language"])
    if FEATURED_MARKER in markdown:
        # Kept in the default-language page only, so the languages show the same problems.
        src = Path(page.file.abs_src_path)
        _, meta = get_data(src.with_name(re.sub(r"\.[a-z]+\.md$", f".{DEFAULT_LANG}.md", src.name)).read_text(encoding="utf-8-sig"))
        ids = meta.get("featured") or []
        missing = [i for i in ids if i not in problems]
        if missing:
            raise PluginError(f"{page.file.src_uri}: featured problems not found: {', '.join(missing)}")
        markdown = markdown.replace(FEATURED_MARKER, _cards([problems[i] for i in ids], prefix, config["docs_dir"], " pz-featured"))
    return markdown.replace(MARKER, _cards(_sorted(problems), prefix, config["docs_dir"], " pz-list", thumbs=False))
