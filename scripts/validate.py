#!/usr/bin/env python3
"""Dependency-free public portfolio consistency checks."""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
INVENTORY = ROOT / "data" / "inventory.yaml"
STATUS_VALUES = {
    "conceptual", "prototyped", "implemented", "tested", "committed", "merged",
    "deployed", "operationally verified", "historically operational", "paused",
    "under development",
}
REQUIRED_CASE_HEADINGS = ("Evidence", "What I did", "Limits", "Source", "Where else this applies")
OWNER_REPOSITORY = re.compile(r"\bcjn119-ui/[A-Za-z0-9_.-]+\b", re.I)
FORBIDDEN_PATTERNS = [
    (re.compile(r"/(?:Users|home)/[A-Za-z0-9._-]+(?:/[^\s\]<>\"']*)?"), "absolute user path"),
    (re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b"), "IPv4 address"),
    (re.compile(r"\b(?:sk-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b"), "credential-like token"),
]


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: list[str] = []
        self.anchors: set[str] = set()

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if values.get("id"):
            self.anchors.add(values["id"] or "")
        if tag == "a" and values.get("href"):
            self.links.append(values["href"] or "")


def read_inventory() -> tuple[set[str], list[tuple[str, str, str]], list[str]]:
    errors: list[str] = []
    if not INVENTORY.is_file():
        return set(), [], [f"missing {INVENTORY.relative_to(ROOT)}"]
    text = INVENTORY.read_text(encoding="utf-8")
    allowed: set[str] = set()
    in_repos = False
    records: list[tuple[str, str, str]] = []
    current: dict[str, str] = {}
    for line in text.splitlines():
        if line == "public_github_repositories:":
            in_repos = True
            continue
        if line == "accomplishments:":
            in_repos = False
        if in_repos:
            match = re.match(r"\s+- ([A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+)\s*$", line)
            if match:
                allowed.add(match.group(1))
        match = re.match(r"\s+- id: (\S+)", line)
        if match:
            if current:
                records.append((current.get("id", ""), current.get("status", ""), current.get("case_study", "")))
            current = {"id": match.group(1)}
        elif current:
            match = re.match(r"\s+(status|case_study):\s*(.*?)\s*$", line)
            if match:
                current[match.group(1)] = match.group(2).strip("'\"")
    if current:
        records.append((current.get("id", ""), current.get("status", ""), current.get("case_study", "")))
    return allowed, records, errors


def public_files() -> list[Path]:
    return [ROOT / "README.md"] + [p for base in (ROOT / "site", ROOT / "profile", ROOT / "docs")
            if base.exists() for p in base.rglob("*") if p.is_file() and p.suffix.lower() in {".html", ".md"}]


def check_cases(root: Path, inventory: set[str]) -> list[str]:
    """The homepage is a selection. The project index and inventory cover all cases."""
    errors = []
    home = root / "site/index.html"
    index = root / "docs/project-index.md"
    files = sorted((root / "docs/case-studies").glob("*.md"))
    if not home.is_file() or not index.is_file() or not files:
        return ["missing homepage, project index or case studies"]

    parser = LinkParser()
    html = home.read_text(encoding="utf-8")
    parser.feed(html)
    if "/ai-engineering-portfolio/docs/project-index/" not in parser.links:
        errors.append("site/index.html: link to the full project index is missing")
    selected = [url for url in parser.links if url.startswith("/ai-engineering-portfolio/case-studies/")]
    if not selected or len(set(selected)) != len(selected):
        errors.append("site/index.html: select distinct case studies")
    counts = re.search(r'<h2 id="work-title" data-count="(\d+) of (\d+)">', html)
    if not counts or tuple(map(int, counts.groups())) != (len(selected), len(files)):
        errors.append(f"site/index.html: expected a count of {len(selected)} of {len(files)}")

    catalog = index.read_text(encoding="utf-8")
    rows = {f"docs/{name}" for name in re.findall(
        r"^\| [^|]*?\]\((case-studies/[^)#]+\.md)\)", catalog, re.MULTILINE)}
    for path in files:
        name = path.relative_to(root).as_posix()
        if name not in rows:
            errors.append(f"docs/project-index.md: missing case row for {name}")
        if name not in inventory:
            errors.append(f"data/inventory.yaml: missing case entry for {name}")
        headings = set(re.findall(r"^## (.+)$", path.read_text(encoding="utf-8"), re.MULTILINE))
        for heading in REQUIRED_CASE_HEADINGS:
            if heading not in headings:
                errors.append(f"{name}: missing required heading: {heading}")
    return errors


def validate() -> list[str]:
    errors: list[str] = []
    allowed, records, inventory_errors = read_inventory()
    errors.extend(inventory_errors)
    if not allowed:
        errors.append("inventory has no public GitHub repository allowlist")
    inventory_text = INVENTORY.read_text(encoding="utf-8") if INVENTORY.exists() else ""
    ids: set[str] = set()
    for item_id, status, case_study in records:
        if not item_id or item_id in ids:
            errors.append(f"inventory has missing or duplicate accomplishment id: {item_id!r}")
        ids.add(item_id)
        if status not in STATUS_VALUES:
            errors.append(f"inventory status outside approved vocabulary: {item_id}: {status!r}")
        if case_study and not (ROOT / case_study).is_file():
            errors.append(f"inventory case study does not exist: {item_id}: {case_study}")
    if not records:
        errors.append("inventory contains no accomplishments")
    if len(re.findall(r"(?m)^\s+public_disclosure:\s*true\s*$", inventory_text)) != len(records):
        errors.append("every inventory accomplishment must set public_disclosure: true")
    if len(re.findall(r"(?m)^\s+skills:\s*\[.+\]\s*$", inventory_text)) != len(records):
        errors.append("every inventory accomplishment must list skills")
    if len(re.findall(r"(?m)^\s+contribution_classes:\s*\[.+\]\s*$", inventory_text)) != len(records):
        errors.append("every inventory accomplishment must list contribution classes")
    for url in re.findall(r"https://github\.com/[^\s,\]]+", inventory_text):
        check_link(INVENTORY, url.rstrip("'\""), allowed, errors)

    files = public_files()
    parsers: dict[Path, LinkParser] = {}
    for path in files:
        text = path.read_text(encoding="utf-8", errors="replace")
        relative = path.relative_to(ROOT).as_posix()
        for repository in OWNER_REPOSITORY.findall(text):
            if repository.lower() not in allowed:
                errors.append(f"{relative}: owner repository reference outside public allowlist: {repository}")
        for pattern, label in FORBIDDEN_PATTERNS:
            if pattern.search(text):
                errors.append(f"{relative}: forbidden pattern ({label})")
        if path.suffix.lower() == ".html":
            parser = LinkParser()
            parser.feed(text)
            parsers[path] = parser
            for href in parser.links:
                check_link(path, href, allowed, errors)
            for href in re.findall(r"(?:src|href)=['\"]([^'\"]+)['\"]", text):
                if href.startswith("#") and href[1:] and href[1:] not in parser.anchors:
                    errors.append(f"{relative}: missing in-page anchor #{href[1:]}")
        elif path.suffix.lower() == ".md":
            for label in re.findall(r"\*\*([^*]+)\*\*", text):
                if re.match(r"^(conceptual|prototyped|implemented|tested|committed|merged|deployed|operationally|historically operational|paused|under development)", label.strip(), re.I) and label.strip().lower() not in STATUS_VALUES:
                    errors.append(f"{relative}: status label outside approved vocabulary: {label.strip()!r}")
            for target in re.findall(r"\[[^\]]*\]\(([^)]+)\)", text):
                check_link(path, target.strip("<>"), allowed, errors)
        if path.suffix.lower() == ".md" or path.name == "index.html":
            fences = re.findall(r"^```\s*([^\n]*)\n", text, flags=re.MULTILINE)
            if text.count("```") % 2:
                errors.append(f"{relative}: unbalanced fenced code blocks")
            for diagram_type in fences:
                if diagram_type in {"mermaid", "mermaid ", "mermaid\t"}:
                    continue
            for block in re.findall(r"```mermaid\s*\n(.*?)```", text, flags=re.DOTALL):
                first = next((line.strip() for line in block.splitlines() if line.strip()), "")
                if not re.match(r"^(flowchart|graph|sequenceDiagram|classDiagram|stateDiagram-v2|erDiagram|journey|gantt|pie|mindmap|timeline)\b", first):
                    errors.append(f"{relative}: Mermaid block has invalid diagram type: {first!r}")
        if path == ROOT / "site" / "index.html":
            for block in re.findall(r'<pre class="mermaid">(.*?)</pre>', text, flags=re.DOTALL):
                first = next((line.strip() for line in block.splitlines() if line.strip()), "")
                if not re.match(r"^(flowchart|graph|sequenceDiagram|classDiagram|stateDiagram-v2|erDiagram|journey|gantt|pie|mindmap|timeline)\b", first):
                    errors.append(f"{relative}: Mermaid diagram has invalid type: {first!r}")

    errors.extend(check_cases(ROOT, {case_study for _, _, case_study in records}))
    coverage = ROOT / "docs" / "coverage-matrix.md"
    if coverage.exists():
        for target in re.findall(r"\]\(([^)#]+\.md)(?:#[^)]*)?\)", coverage.read_text(encoding="utf-8")):
            if not (coverage.parent / target).is_file():
                errors.append(f"docs/coverage-matrix.md: coverage reference missing: {target}")
    return errors


def check_link(source: Path, target: str, allowed: set[str], errors: list[str]) -> None:
    if source.is_relative_to(ROOT / "site" / "templates"):
        return
    if "{{" in target or "}}" in target:
        return
    parts = urlsplit(target)
    if parts.scheme in {"http", "https"}:
        if parts.hostname and parts.hostname.lower() in {"github.com", "www.github.com"}:
            segments = [s for s in parts.path.split("/") if s]
            if len(segments) == 1 and segments[0] == "cjn119-ui":
                return
            if len(segments) < 2 or "/".join(segments[:2]) not in allowed:
                errors.append(f"{source.relative_to(ROOT)}: GitHub link outside public allowlist: {target}")
        return
    if parts.scheme or target.startswith("mailto:"):
        return
    path_text = unquote(parts.path)
    if path_text.startswith("/ai-engineering-portfolio/"):
        path_text = path_text.removeprefix("/ai-engineering-portfolio/")
    elif path_text.startswith("/"):
        errors.append(f"{source.relative_to(ROOT)}: root-relative link outside site base path: {target}")
        return
    if not path_text:
        if parts.fragment and source.suffix.lower() == ".html":
            parser = LinkParser()
            parser.feed(source.read_text(encoding="utf-8", errors="replace"))
            if parts.fragment not in parser.anchors:
                errors.append(f"{source.relative_to(ROOT)}: missing anchor #{parts.fragment}")
        return
    if path_text.startswith("case-studies/") and path_text.endswith("/"):
        path_text = "docs/case-studies/" + path_text.removeprefix("case-studies/").removesuffix("/") + ".md"
    elif path_text.startswith("docs/") and path_text.endswith("/"):
        path_text = "docs/" + path_text.removeprefix("docs/").removesuffix("/") + ".md"
    resolved = (ROOT / path_text if target.startswith("/") else source.parent / path_text).resolve()
    try:
        resolved.relative_to(ROOT)
    except ValueError:
        errors.append(f"{source.relative_to(ROOT)}: relative link escapes portfolio: {target}")
        return
    if not resolved.exists():
        errors.append(f"{source.relative_to(ROOT)}: broken relative link: {target}")


if __name__ == "__main__":
    findings = validate()
    if findings:
        print("Portfolio validation failed:")
        for finding in findings:
            print(f"- {finding}")
        sys.exit(1)
    print(f"Portfolio validation passed ({len(public_files())} public HTML/Markdown files checked).")
