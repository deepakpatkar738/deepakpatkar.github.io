"""Add a version tag (?v=...) to the CSS and JS links in every page.

Browsers keep website files for a few minutes. Run this before `git push`
when a change does not show up online straight away:
    python tools/bump_version.py
"""
import pathlib, re, time

ROOT = pathlib.Path(__file__).resolve().parent.parent
v = time.strftime("%Y%m%d%H%M%S")
for page in ROOT.glob("*.html"):
    text = page.read_text(encoding="utf-8")
    new = re.sub(r'((?:href|src)="(?:assets/(?:css|js)|data)/[^"?]+\.(?:css|js))(?:\?v=\w+)?"', r'\1?v=' + v + '"', text)
    if new != text:
        page.write_text(new, encoding="utf-8", newline="\n")
print("version", v)
