"""Attach a page's AI prompt fragment (prompts/<name>.md) to the page.

A page opts in with front matter `prompt: <name>.md`. The text is exposed to
the theme as page.meta.prompt_text; overrides/partials/actions.html turns it
into copy and download buttons in the page header, so the page body stays a
plain read.
"""
from __future__ import annotations

from pathlib import Path


def on_page_context(context, page, config, **kwargs):
    name = page.meta.get("prompt")
    if name:
        path = Path(config.config_file_path).parent / "prompts" / name
        page.meta["prompt_text"] = path.read_text(encoding="utf-8")
    return context
