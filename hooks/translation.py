"""Keep each English page in step with its Japanese page.

Japanese (`page.ja.md`) is the source; `page.en.md` is its translation. An
English page records which Japanese text it was translated from in its front
matter as `ja_source: <hash>` (the first 12 hex digits of the SHA-256 of the
Japanese file). When the Japanese file changes and the hash no longer matches,
the build warns, so `mkdocs build --strict` (run before every commit) fails
until the English page is brought up to date. `mkdocs serve` only warns, so
editing is never blocked.

After updating an English page, record the new hash:

    python3 hooks/translation.py --stamp            # every English page
    python3 hooks/translation.py --stamp docs/x.en.md
    python3 hooks/translation.py                    # list stale pages
"""
from __future__ import annotations

import hashlib
import logging
import re
import sys
from pathlib import Path

log = logging.getLogger("mkdocs.hooks.translation")
FRONT = re.compile(r"\A---\n(.*?)\n---\n", re.S)
KEY = "ja_source"


def ja_hash(ja: Path) -> str:
    return hashlib.sha256(ja.read_bytes()).hexdigest()[:12]


def recorded(en: Path) -> str | None:
    m = FRONT.match(en.read_text(encoding="utf-8"))
    if m:
        k = re.search(rf"^{KEY}:\s*(\S+)\s*$", m.group(1), re.M)
        if k:
            return k.group(1)
    return None


def stale(docs: Path) -> list[Path]:
    """English pages whose Japanese page changed since they were translated."""
    out = []
    for ja in sorted(docs.rglob("*.ja.md")):
        en = ja.with_name(ja.name[: -len(".ja.md")] + ".en.md")
        if en.exists() and recorded(en) != ja_hash(ja):
            out.append(en)
    return out


def stamp(en: Path) -> None:
    ja = en.with_name(en.name[: -len(".en.md")] + ".ja.md")
    line = f"{KEY}: {ja_hash(ja)}"
    text = en.read_text(encoding="utf-8")
    m = FRONT.match(text)
    if not m:
        text = f"---\n{line}\n---\n\n" + text
    elif re.search(rf"^{KEY}:", m.group(1), re.M):
        body = re.sub(rf"^{KEY}:.*$", line, m.group(1), flags=re.M)
        text = f"---\n{body}\n---\n" + text[m.end():]
    else:
        text = f"---\n{m.group(1)}\n{line}\n---\n" + text[m.end():]
    en.write_text(text, encoding="utf-8")


def on_config(config, **kwargs):
    for en in stale(Path(config["docs_dir"])):
        log.warning(f"English page not updated after its Japanese page changed: {en.name} "
                    f"({en.parent}); translate it, then run `python3 hooks/translation.py --stamp`")
    return config


if __name__ == "__main__":
    docs = Path(__file__).resolve().parent.parent / "docs"
    args = sys.argv[1:]
    if args[:1] == ["--stamp"]:
        targets = [Path(a) for a in args[1:]] or sorted(docs.rglob("*.en.md"))
        for en in targets:
            if en.with_name(en.name[: -len(".en.md")] + ".ja.md").exists():
                stamp(en)
                print(f"stamped {en}")
    else:
        for en in stale(docs):
            print(en)
