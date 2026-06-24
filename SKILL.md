---
name: daqi-svg-illustration
description: "Generate editable SVG vector illustrations in a spacious editorial comic style: saturated flat backgrounds, thick black hand-drawn contours, oblique/isometric objects, hard black shadows, tiny expressive people, and PPT/article-friendly composition. Use when the user asks for 大气插图风格, SVG插画, 可编辑矢量配图, PPT配图, 文章配图, 飞书/Illustrator可编辑插图, or wants a prompt/template for this style without using an image model."
---

# 大气的插图风格 SVG 版本

## Core Promise

Create standalone SVG code directly with the language model. Do not use an image model. Keep the artwork editable: named groups, flat fills, strokes, paths, ellipses, rectangles, and no embedded raster images unless the user explicitly asks for exact image embedding.

## Workflow

1. Identify the content goal: PPT slide, article illustration, cover image, icon-like spot illustration, or style prompt template.
2. If the user provides an existing PPT/image/document, inspect its palette, whitespace, density, and tone before drawing. Read `references/ppt-and-style-matching.md`.
3. Translate the brief into one visual metaphor: one large object/scene, one small human action, and a few contextual props.
4. Read `references/style-dna.md`, `references/svg-construction.md`, and `references/prompt-template.md`.
5. Generate SVG with reusable CSS classes, named groups, and a fixed `viewBox`. Default to 16:9 for PPT, 1:1 for article/cover unless the user specifies otherwise.
6. Validate the SVG as XML. If possible, render or preview it; otherwise at least run `xmllint --noout`.
7. Apply `references/qa-checklist.md`. Revise if the result looks like a generic icon set, dashboard, stock vector, or flat corporate illustration.

## Output Rules

- Use a pure SVG file as the primary deliverable.
- Do not put readable text inside the artwork unless the user explicitly asks.
- Prefer simple editable geometry over one enormous opaque path.
- Use saturated flat colors, thick black outlines, hard black shadows, and small line details.
- Keep negative space generous. Do not fill the whole canvas.
- For PPT, leave empty room for slide title/copy unless the user asks for a full-bleed illustration.
- For Feishu or Illustrator workflows, read `references/editing-and-feishu.md` before giving export/editing advice.

## Prompt Template Mode

When the user asks for prompts rather than files, return the template from `references/prompt-template.md` with filled examples. The template should help another model generate SVG code, not raster-image prompts.

## Examples

Use these local examples for density, perspective, stroke weight, color blocking, and grouping conventions. Do not copy their exact composition unless the user requests a close variant.

- `assets/examples/customer-service-phone.svg`
- `assets/examples/strategy-lawn-block.svg`
- `examples/customer-service-phone.svg`
- `examples/strategy-lawn-block.svg`
- `examples/data-governance-machine.svg`
- `examples/ai-agent-workbench.svg`
