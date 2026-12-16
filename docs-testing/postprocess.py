#!/usr/bin/env python3
# Post-processes the built book:
#   code blocks -> <code-box> (../code-box.js)
#   `[object args]`     -> link to the object's page in the online reference
#   :icon-name:         -> plugdata UI icon from images/icons/name.svg
import html, json, re
from pathlib import Path

DOCS = Path(__file__).resolve().parent
REFERENCE_URL = "https://plugdata.org/reference.html#"
ORIGIN_PRIORITY = ["vanilla", "ELSE", "plugdata", "cyclone", "heavylib", "pdlua", "Gem"]

objects = json.loads((DOCS.parent / "assets/reference-data.json").read_text())["objects"]
priority = lambda key: ORIGIN_PRIORITY.index(key.split("/")[0]) if key.split("/")[0] in ORIGIN_PRIORITY else 99
names, aliases = {}, {}
for key, data in sorted(objects.items(), key=lambda kv: priority(kv[0])):
    titles = data.get("title") or []
    names.setdefault(key.split("/", 1)[1], key)
    if titles:
        names.setdefault(titles[0], key)
    for alias in titles[1:]:
        aliases.setdefault(alias, key)


def resolve(text):
    words = html.unescape(text).split()
    if not words:
        return None
    if len(words) > 1 and words[0] + "-" + words[1] in names:
        return names[words[0] + "-" + words[1]]
    return names.get(words[0]) or aliases.get(words[0])


def link_object(m):
    key = resolve(m.group(1))
    if not key:
        return m.group(0)
    return f'<a class="obj-ref" href="{REFERENCE_URL}{key.replace("/", "%2F")}" target="_blank">{m.group(0)}</a>'


def code_box(m):
    lang, code = m.groups()
    label = "Pd patch" if code.startswith(("#X ", "#N ")) else {"bash": "Terminal", "json": "JSON"}.get(lang, "Code")
    code = re.sub(r'</?span[^>]*>', '', code).rstrip()
    return f'<code-box label="{label}">{code}</code-box>'


for page in (DOCS / "book").glob("*.html"):
    s = page.read_text()
    s = re.sub(r'<pre><code(?: class="lang-(\w+)")?>(.*?)</code></pre>', code_box, s, flags=re.S)
    s = re.sub(r'<code>\[([^\]<]+)\]</code>', link_object, s)
    s = re.sub(r':icon-([a-z-]+):', r'<img class="ui-icon" src="images/icons/\1.svg" alt="">', s)
    s = s.replace('</head>', '<script src="../../code-box.js"></script>\n</head>', 1)
    page.write_text(s)
