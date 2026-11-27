# Build scripts (revision 2)

The [final submission manuscript](../revised-manuscript.docx) preserves the author’s Word edits. `content.js` mirrors its text and generates the Markdown reading copy. The Word builder can generate an editable draft from the same text.

```bash
# docx@9 is the only dependency; install it outside the repository
npm install --prefix /path/to/deps docx@9.5.1
NODE_PATH=/path/to/deps/node_modules node build-manuscript.js ../revised-manuscript.docx
node to-markdown.js ../../../markdown/revised-manuscript-2.md
# response to the editor (pandoc, then rows set not to break across pages)
python3 response-to-docx.py ../response-to-editor.md ../response-to-editor.docx
```

Citations in `content.js` are written as keys, e.g. `[@hu2024]` or `[@si2024,@ni2024]`. When `content.js` loads, it numbers them by first appearance in the body and orders the reference list to match. Moving a paragraph therefore renumbers the citations automatically. An unknown key or an uncited reference stops the build.

Tables accept optional `widths` (in twips, summing to the text width) and `bodyAlign` (one `center` or `left` per column). Table rows cannot break across pages, and every row except the last is kept with the next one, so Word keeps the caption and the whole table on one page.

The layout follows `journal-submission/formatting/manuscript-template-and-formatting-checklist.doc`: an A4 page with the template's margins, a 小二黑体 title, 五号宋体 body text at 1.5 line spacing, 四号/五号黑体 headings, and a three-line table with its Chinese and English titles above it. The author note sits in the first-page footer.
