"""In-page editing for the pre-publication (draft) build.

The page source is split into top-level Markdown blocks (paragraphs, headings,
tables, lists, display math, admonitions, ...). Before rendering, an HTML
comment `<!--pe:N-->` is placed in front of block N, so the browser can map
each group of rendered elements back to its exact source text. The source
blocks and the source path are embedded in the page as JSON and used by
docs/javascripts/editor.js, which edits blocks in place.

Saving works under `mkdocs serve` only: on_serve adds an endpoint to the
development server that writes the page back to its source file in the local
checkout. The server then rebuilds and reloads the page as for any edit.
Commits are made with git.

Nothing here runs when PORTAL_STAGE=public; hooks/stage.py also drops the
editor script from the public build and fails the build if any trace remains.
"""
from __future__ import annotations

import json
import os
import re
import threading
from pathlib import Path

FENCE = re.compile(r"^(`{3,}|~{3,})")
LIST_ITEM = re.compile(r"^([*+-]|\d+[.)])\s")
ENDPOINT = "/__portal_edit__"
LOOPBACK = {"127.0.0.1", "localhost", "[::1]", "::1"}
_write_lock = threading.Lock()


def _draft() -> bool:
    return os.environ.get("PORTAL_STAGE", "draft") == "draft"


def _kind(line: str) -> str:
    if LIST_ITEM.match(line):
        return "list"
    if line.startswith(">"):
        return "quote"
    if line.startswith("|"):
        return "table"
    return "other"


def split_blocks(body: str) -> list[str]:
    """Split Markdown into top-level blocks whose concatenation is `body`.

    A new block starts only at a non-indented line that follows a blank line
    and lies outside fenced code and $$ math, and that does not continue a
    list, block quote or table started by the previous block. Each block keeps
    its trailing blank lines, so ''.join(blocks) == body.
    """
    lines = body.splitlines(keepends=True)
    blocks: list[list[str]] = []
    fence: str | None = None
    in_math = False
    prev_blank = True
    for line in lines:
        bare = line.rstrip("\n")
        starts = (
            fence is None
            and not in_math
            and prev_blank
            and bare.strip() != ""
            and not bare[0].isspace()
        )
        if starts and blocks:
            last = next((l for l in reversed(blocks[-1]) if l.strip() and not l[0].isspace()), "")
            k = _kind(bare)
            if k != "other" and k == _kind(last):
                starts = False
        if starts or not blocks:
            blocks.append([])
        blocks[-1].append(line)
        stripped = bare.strip()
        if fence is not None:
            if stripped.startswith(fence):
                fence = None
        elif in_math:
            if stripped.endswith("$$"):
                in_math = False
        else:
            m = FENCE.match(stripped)
            if m:
                fence = m.group(1)
            elif stripped.startswith("$$") and (stripped == "$$" or not stripped[2:].endswith("$$")):
                in_math = True
        prev_blank = stripped == ""
    return ["".join(b) for b in blocks]


def on_page_markdown(markdown, page, config, files, **kwargs):
    if not _draft():
        return markdown
    raw = Path(page.file.abs_src_path).read_text(encoding="utf-8-sig")
    # MkDocs hands over the source without front matter and trailing whitespace.
    head = raw.rstrip()
    if not head.endswith(markdown.rstrip()):
        return markdown  # source was rewritten by a plugin; leave the page read-only
    prefix = head[: len(head) - len(markdown.rstrip())]
    blocks = split_blocks(raw[len(prefix):])
    page.meta["portal_edit"] = json.dumps(
        {
            "path": Path(page.file.abs_src_path).relative_to(config["docs_dir"]).as_posix(),
            "prefix": prefix,
            "blocks": blocks,
            "title": page.title or page.file.src_uri,
            "lang": config["theme"]["language"],
        },
        ensure_ascii=False,
    ).replace("<", "\\u003c")  # safe inside <script>
    return "".join(f"<!--pe:{i}-->\n\n{b.rstrip()}\n\n" for i, b in enumerate(blocks))


def on_serve(server, config, builder, **kwargs):
    if not _draft():
        return server
    docs = Path(config["docs_dir"]).resolve()
    site = server.get_app()

    def app(environ, start_response):
        if environ.get("PATH_INFO", "").endswith(ENDPOINT):
            return _save(environ, start_response, docs)

        # The dev server sends no cache headers, so browsers (Safari in particular)
        # may keep an old editor.js / editor.css across sessions. Always revalidate.
        def no_cache(status, headers, exc_info=None):
            headers = [h for h in headers if h[0].lower() != "cache-control"]
            headers.append(("Cache-Control", "no-cache"))
            return start_response(status, headers, exc_info)

        return site(environ, no_cache)

    server.set_app(app)
    return server


def _reply(start_response, status: str, message: str):
    body = json.dumps({"message": message}).encode()
    start_response(status, [("Content-Type", "application/json"), ("Content-Length", str(len(body)))])
    return [body]


def _save(environ, start_response, docs: Path):
    if environ.get("REQUEST_METHOD") != "POST":
        return _reply(start_response, "405 Method Not Allowed", "POST only")
    # Only pages of this server, opened on this machine, may write. A page of another
    # site cannot send the custom header without a CORS preflight, which is not answered.
    host = environ.get("HTTP_HOST", "")
    if (
        environ.get("REMOTE_ADDR") not in LOOPBACK
        or host.rsplit(":", 1)[0] not in LOOPBACK
        or environ.get("HTTP_ORIGIN") != f"http://{host}"
        or environ.get("HTTP_X_PORTAL_EDIT") != "1"
    ):
        return _reply(start_response, "403 Forbidden", "not a page of this local server")
    try:
        size = int(environ.get("CONTENT_LENGTH") or 0)
        req = json.loads(environ["wsgi.input"].read(size).decode("utf-8"))
        rel, base, text = req["path"], req["base"], req["text"]
        if not all(isinstance(v, str) for v in (rel, base, text)):
            raise ValueError
    except (ValueError, KeyError, TypeError):
        return _reply(start_response, "400 Bad Request", "malformed request")
    target = (docs / rel).resolve()
    if target.suffix != ".md" or not target.is_relative_to(docs) or not target.is_file():
        return _reply(start_response, "404 Not Found", f"no source file {rel}")
    with _write_lock:
        disk = target.read_text(encoding="utf-8-sig").replace("\r\n", "\n")
        if disk != base:
            return _reply(start_response, "409 Conflict", f"{rel} has changed since the page was built")
        tmp = target.with_name(f".{target.name}.pe-tmp")
        tmp.write_text(text, encoding="utf-8", newline="")
        os.replace(tmp, target)
    return _reply(start_response, "200 OK", f"saved {rel}")
