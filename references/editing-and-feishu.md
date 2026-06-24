# Editing, Illustrator, And Feishu/Lark Notes

## Illustrator / Inkscape / Figma

- SVG can be opened in Adobe Illustrator for path, fill, stroke, and group editing.
- Inkscape is a free option that can import/export SVG and edit paths directly.
- Figma can import SVG by drag-and-drop or paste; then designers can ungroup and adjust shapes.
- For better editability, keep grouped objects named and avoid embedded raster images, filters, masks, and external assets.

## Feishu/Lark Practical Workflow

As of this Skill version, do not claim that Feishu Docs provides full native SVG path editing unless the user's own tenant/app confirms it. Use this safer workflow:

1. Generate and keep the `.svg` source file.
2. For Feishu Docs/Slides, insert/upload the SVG as a visual asset if the product accepts it; otherwise export a PNG preview and attach the SVG source file beside it.
3. For actual vector edits, use Illustrator, Inkscape, Figma, or diagrams.net, then reinsert the updated SVG/PNG into Feishu.
4. For collaborative review in Feishu, paste the PNG preview into the document and attach the SVG as the editable source-of-truth.
5. If a Feishu plugin or app in the user's workspace opens SVG files, verify by testing a small SVG first before promising editability.

## Why This Matters

SVG is text/XML and vector-editable by capable editors, but office/document tools often treat it as an image or attachment. The Skill should distinguish "can display/share in Feishu" from "can edit individual SVG paths in Feishu."

## Related Tool Notes

- diagrams.net can export diagrams as SVG and is useful for diagram-like vector editing, but it is not a general illustration editor.
- If a user needs exact graphic design editing, recommend Illustrator/Figma/Inkscape first.
