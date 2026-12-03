"""Write each problem's viewer as a standalone HTML file for download.

A page (a problem, or a draft of one) whose viewer section holds `<div id="<name>-viewer"></div>`
gets, next to its own HTML, a file `<name>.viewer.html`: one page with only
the viewer, its script and its styles inlined (javascripts/viewers/<name>.js,
stylesheets/viewers.css, stylesheets/viewers/<name>.css when it exists), so it
works when opened from the reader's disk and can be edited as one file.
The viewer's element gets `data-download` naming the file, and
javascripts/problem-layout.js puts the download button on the viewer panel.

The theme's colour variables the viewers use (`--md-*`) are defined here with
Material's values for the light (default) and dark (slate) schemes; the file
follows the reader's system setting. The problem statement and the page's
title go into a comment at the top, so whoever edits the file (a person or an
AI) knows what the viewer is for.
"""
from __future__ import annotations

import html
import re
from pathlib import Path

from mkdocs.utils.meta import get_data

VIEWER = re.compile(r'<div id="([a-z0-9-]+)-viewer"></div>')
STATEMENT = re.compile(r"^## [^\n]*\{#statement\}\n(.*?)(?=^## |\Z)", re.M | re.S)
SITE_NAME = {"ja": "数学たんきゅう堂", "en": "Math Curiosity Shop"}
LICENSE = "CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)"

# Material for MkDocs 9.7: the default and slate palettes, indigo accent.
BASE_CSS = """\
:root {
  color-scheme: light;
  --md-hue: 225deg;
  --md-default-fg-color: #000000de;
  --md-default-fg-color--light: #0000008a;
  --md-default-fg-color--lighter: #00000052;
  --md-default-fg-color--lightest: #00000012;
  --md-default-bg-color: #fff;
  --md-code-bg-color: #f5f5f5;
  --md-accent-fg-color: #526cfe;
  --md-code-font-family: SFMono-Regular, Consolas, Menlo, monospace;
  --md-text-font-family: -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif;
}
[data-md-color-scheme="slate"] {
  color-scheme: dark;
  --md-default-fg-color: hsla(var(--md-hue), 15%, 90%, 0.82);
  --md-default-fg-color--light: hsla(var(--md-hue), 15%, 90%, 0.56);
  --md-default-fg-color--lighter: hsla(var(--md-hue), 15%, 90%, 0.32);
  --md-default-fg-color--lightest: hsla(var(--md-hue), 15%, 90%, 0.12);
  --md-default-bg-color: hsla(var(--md-hue), 15%, 14%, 1);
  --md-code-bg-color: hsla(var(--md-hue), 15%, 18%, 1);
}
html { font-size: 125%; }
body { margin: 0; color: var(--md-default-fg-color); background: var(--md-default-bg-color); font-family: var(--md-text-font-family); }
.vw-page { box-sizing: border-box; height: 100vh; height: 100dvh; max-width: 40rem; margin: 0 auto; padding: 0.8rem; display: flex; flex-direction: column; font-size: 0.8rem; line-height: 1.6; }
.vw-page > .vw { flex: 1; min-height: 0; }
"""

# Follow the system's light or dark setting, as the site does by default.
SCHEME_JS = """\
(() => {
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const set = () => document.documentElement.setAttribute("data-md-color-scheme", dark.matches ? "slate" : "default");
  set();
  dark.addEventListener("change", set);
})();
"""


def _inline(text: str, tag: str) -> str:
    # A closing tag inside the inlined text would end the element early.
    return re.sub(rf"</({tag})", r"<\\/\1", text, flags=re.I)


def _comment(text: str) -> str:
    return text.replace("--", "- -")


def on_post_page(output: str, page, config) -> str:
    src = page.file.src_uri
    match = VIEWER.search(output)
    if not match:
        return output
    name = match.group(1)
    docs = Path(config["docs_dir"])
    lang = "en" if src.endswith(".en.md") else "ja"
    markdown, meta = get_data(Path(page.file.abs_src_path).read_text(encoding="utf-8"))
    statement = STATEMENT.search(markdown)
    title = meta.get("title", name)

    css = [BASE_CSS, (docs / "stylesheets/viewers.css").read_text(encoding="utf-8")]
    own_css = docs / f"stylesheets/viewers/{name}.css"
    if own_css.exists():
        css.append(own_css.read_text(encoding="utf-8"))
    script_path = docs / f"javascripts/viewers/{name}.js"
    if not script_path.exists():  # a draft whose viewer is not written yet
        return output
    script = script_path.read_text(encoding="utf-8")

    about = [
        f"{title}: {SITE_NAME[lang]}",
        f"License: {LICENSE}",
        "",
        statement.group(1).strip() if statement else "",
    ]
    page_html = f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<link rel="icon" href="data:,">
<!--
{_comment(chr(10).join(about))}
-->
<script>
{SCHEME_JS}</script>
<style>
{_inline(chr(10).join(css), "style")}</style>
</head>
<body>
<main class="md-typeset vw-page"><div id="{name}-viewer"></div></main>
<script>
{_inline(script, "script")}</script>
</body>
</html>
"""
    dest = Path(page.file.abs_dest_path).parent / f"{name}.viewer.html"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(page_html, encoding="utf-8")
    # The download button is put only where the file exists.
    return output.replace(match.group(0), f'<div id="{name}-viewer" data-download="{dest.name}"></div>', 1)
