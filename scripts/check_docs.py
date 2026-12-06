"""Check relative Markdown file links in the documentation branch.

Supports inline Markdown links with simple destinations and ignores fenced code.
Does not validate external URLs, reference-style links, or heading anchors.
"""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

LINK = re.compile(r'!?\[[^\]\n]*\]\(<?([^\s)>]+)>?(?:\s+"[^"]*")?\)')
FENCE = re.compile(r'^\s{0,3}(`{3,}|~{3,})')


def check(root: Path) -> list[str]:
    root = root.resolve()
    errors = []
    for document in sorted(root.rglob('*.md')):
        if any(part in {'.git', 'node_modules', '.venv'} for part in document.relative_to(root).parts):
            continue
        fence = None
        for number, line in enumerate(document.read_text(encoding='utf-8-sig').splitlines(), 1):
            marker = FENCE.match(line)
            if marker:
                token = marker.group(1)
                if fence is None:
                    fence = token
                elif token[0] == fence[0] and len(token) >= len(fence) and not line[marker.end():].strip():
                    fence = None
                continue
            if fence:
                continue
            for match in LINK.finditer(line):
                destination = match.group(1)
                parsed = urlsplit(destination)
                if parsed.scheme or parsed.netloc or not parsed.path:
                    continue
                relative = unquote(parsed.path)
                target = ((root / relative.lstrip('/')) if relative.startswith('/') else (document.parent / relative)).resolve()
                if not target.is_relative_to(root) or not target.exists():
                    errors.append(f'{document.relative_to(root)}:{number}: {destination}')
    return errors


def main() -> int:
    root = Path(__file__).resolve().parents[1]
    errors = check(root)
    if errors:
        print('\n'.join(errors), file=sys.stderr)
        return 1
    print('Documentation file links: OK')
    return 0


if __name__ == '__main__':
    sys.exit(main())
