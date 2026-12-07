#!/usr/bin/env python3
"""Keep cache-busting versions on CSS/JS links in sync with file contents.

Every page links its stylesheets and scripts as e.g. `css/style.css?v=1a2b3c4d`,
where the version is the first 8 hex digits of the file's SHA-256. When a file
changes, its URL changes, so browsers never pair a new page with a stale cached
stylesheet.

    python3 tools/stamp_assets.py          # rewrite the ?v= values in place
    python3 tools/stamp_assets.py --check  # exit 1 if any are out of date (CI)
"""
import hashlib
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = sorted(ROOT.glob("*.html")) + sorted(ROOT.glob("projects/*.html"))
# href="..../css/x.css?v=abc" or src="..../js/x.js" (with or without ?v=)
REF = re.compile(r'(?P<attr>href|src)="(?P<path>[^"?#]+\.(?:css|js))(?:\?v=(?P<ver>[0-9a-f]*))?"')


def file_version(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:8]


def main() -> int:
    check = "--check" in sys.argv[1:]
    stale = []
    for page in PAGES:
        text = page.read_text(encoding="utf-8")

        def fix(match: re.Match) -> str:
            asset = (page.parent / match["path"]).resolve()
            if not asset.is_file():
                stale.append(f"{page.relative_to(ROOT)}: missing file {match['path']}")
                return match[0]
            version = file_version(asset)
            if match["ver"] != version:
                stale.append(f"{page.relative_to(ROOT)}: {match['path']} should be ?v={version}")
            return f'{match["attr"]}="{match["path"]}?v={version}"'

        updated = REF.sub(fix, text)
        if not check and updated != text:
            page.write_text(updated, encoding="utf-8")

    if check:
        for line in stale:
            print(f"::error::{line}" if "GITHUB_ACTIONS" in os.environ else line)
        if stale:
            print("Run: python3 tools/stamp_assets.py")
            return 1
        print("Asset versions are up to date.")
        return 0

    print(f"Updated {len(stale)} reference(s)." if stale else "Already up to date.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
