"""Convert response-to-editor.md to .docx with pandoc, then keep each table row on one page.

Pandoc does not set "allow row to break across pages" = off, so a long row (such as the reply to
comment 1) can be split between two pages in Word. This script adds <w:cantSplit/> to every row and
repeats the header row on each page.

Usage: python3 response-to-docx.py ../response-to-editor.md ../response-to-editor.docx
"""
import re
import subprocess
import sys
import zipfile

src, out = sys.argv[1], sys.argv[2]
subprocess.run(['pandoc', src, '-o', out], check=True)

with zipfile.ZipFile(out) as z:
    items = {name: z.read(name) for name in z.namelist()}

xml = items['word/document.xml'].decode('utf8')


def fix_row(m):
    row = m.group(0)
    if '<w:trPr>' in row:
        return row if '<w:cantSplit/>' in row else row.replace('<w:trPr>', '<w:trPr><w:cantSplit/>', 1)
    return re.sub(r'^<w:tr(\s[^>]*)?>', lambda t: t.group(0) + '<w:trPr><w:cantSplit/></w:trPr>', row, count=1)


xml, n = re.subn(r'<w:tr[\s>].*?</w:tr>', fix_row, xml, flags=re.S)
# Repeat the first row of each table as a header row on later pages.
xml = re.sub(r'(<w:tbl>.*?<w:tr[^>]*><w:trPr>)(<w:cantSplit/>)', r'\1\2<w:tblHeader/>', xml, flags=re.S)
items['word/document.xml'] = xml.encode('utf8')

with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for name, data in items.items():
        z.writestr(name, data)
print(f'wrote {out} ({n} table rows kept on one page)')
