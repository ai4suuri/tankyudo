"""Switch between the pre-publication (draft) build and the public build.

PORTAL_STAGE=draft (default): each page can be edited in place and, under
  `mkdocs serve`, saved back to its source file (hooks/editor.py, docs/javascripts/editor.js); pages
  the editor cannot handle fall back to an edit button that opens the source in
  GitHub's web editor (repo_url + edit_uri in mkdocs.yml).
  Pages under docs/drafts/ (trials built on material that must not be
  published) exist only in this stage.
PORTAL_STAGE=public: no drafts/, no editor, no edit/view buttons and no link to the source
  repository. After the build, every HTML file is scanned and the build fails
  if any of them is still present (fail-closed).
"""
from __future__ import annotations

import os
from pathlib import Path

from mkdocs.exceptions import PluginError

EDIT_FEATURES = ("content.action.edit", "content.action.view")
EDITOR_FILES = ("javascripts/editor.js", "stylesheets/editor.css")
DRAFTS_DIR = "drafts/"
LEAK_MARKERS = ('rel="edit"', "drafts/", "github.com/ai4suuri", "pe-data", "pe-toggle", "editor.js", "__portal_edit__")


def _stage() -> str:
    stage = os.environ.get("PORTAL_STAGE", "draft")
    if stage not in ("draft", "public"):
        raise PluginError(f"PORTAL_STAGE must be 'draft' or 'public', got {stage!r}")
    return stage


def on_config(config, **kwargs):
    features = config.theme["features"]
    if _stage() == "public":
        config.theme["features"] = [f for f in features if f not in EDIT_FEATURES]
        config["repo_url"] = None
        config["repo_name"] = None
        config["edit_uri"] = None
        config["extra_javascript"] = [
            x for x in config["extra_javascript"] if str(x) not in EDITOR_FILES and "/marked" not in str(x)
        ]
        config["extra_css"] = [x for x in config["extra_css"] if str(x) not in EDITOR_FILES]
    elif "content.action.edit" not in features:
        features.append("content.action.edit")
    return config


def on_files(files, config, **kwargs):
    if _stage() == "public":
        for f in [f for f in files if f.src_uri in EDITOR_FILES or f.src_uri.startswith(DRAFTS_DIR)]:
            files.remove(f)
    return files


def on_page_context(context, page, config, **kwargs):
    if _stage() == "public":
        page.edit_url = None
    return context


def on_post_build(config, **kwargs):
    if _stage() != "public":
        return
    site = Path(config.site_dir)
    leaks = [f for f in EDITOR_FILES if (site / f).exists()]
    leaks += [str(p.relative_to(site)) for p in site.rglob("*") if DRAFTS_DIR.rstrip("/") in p.relative_to(site).parts]
    for path in site.rglob("*.html"):
        text = path.read_text(encoding="utf-8")
        if any(m in text for m in LEAK_MARKERS):
            leaks.append(str(path.relative_to(site)))
    if leaks:
        raise PluginError("public build still contains drafts, the editor or edit/source links: " + ", ".join(sorted(leaks)[:10]))
