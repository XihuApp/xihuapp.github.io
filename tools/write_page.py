"""Builds write.html: the page where an Assamese writer shows how each letter is written.

Run: python3 tools/write_page.py
- Not linked from the site and marked noindex; open it with the direct link (https://xihuapp.github.io/write.html).
- The letters, in the app's units (one set each), are in tools/write-letters.json, made in the app project:
    python3 scripts/glyphs.py <font.ttf> --page > ../xihu-site/tools/write-letters.json
- Nothing is uploaded. The page saves the strokes in the browser; Send opens the device's share sheet.
- What comes back is read by the app project's scripts/handwriting.py.
"""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
sets = json.loads((ROOT / 'tools' / 'write-letters.json').read_text(encoding='utf-8'))
page = (ROOT / 'tools' / 'write-template.html').read_text(encoding='utf-8')
(ROOT / 'write.html').write_text(page.replace('/*LETTERS*/[]', json.dumps(sets, ensure_ascii=False, separators=(',', ':'))), encoding='utf-8')
print('Built write.html:', len(sets), 'sets,', sum(map(len, sets)), 'letters')
