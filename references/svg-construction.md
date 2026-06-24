# SVG Construction Guide

## File Structure

Use this structure for each output:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" role="img" aria-labelledby="title desc">
  <title id="title">Short descriptive title</title>
  <desc id="desc">Plain-language description for accessibility.</desc>
  <defs>
    <style>
      .bg{fill:#18c06b}
      .ink{stroke:#050506;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
      .thin{stroke-width:2.4}
      .shadow{fill:#050506}
    </style>
  </defs>
  <rect class="bg" width="1600" height="900"/>
  <g id="shadow-layer">...</g>
  <g id="main-object">...</g>
  <g id="people-and-props">...</g>
</svg>
```

## Geometry Rules

- Use `path` for hand-drawn outlines and irregular surfaces.
- Use `rect` with `rx` sparingly; skew or rotate repeated UI-like objects with `transform`.
- Use `ellipse` for holes, buttons, wheels, and dot clusters.
- Use named `g` groups: `main-object`, `person-1`, `small-props`, `details`, `shadow-layer`.
- Keep stroke widths proportional:
  - 1600 x 900 PPT: outer `4.5-6`, inner `2-3`.
  - 1100 x 1100 square: outer `3.5-5`, inner `1.8-2.6`.
- Prefer 40-120 shapes for a detailed editorial SVG. Fewer than 25 often looks like a logo; hundreds of paths become hard to edit.

## Drawing Sequence

1. Background rectangle.
2. Hard shadows.
3. Large object top planes.
4. Large object side planes.
5. Main outline strokes.
6. Repeated small details.
7. Tiny people.
8. Props and texture marks.
9. Highlights.

## SVG Quality Requirements

- Include a `viewBox`.
- Avoid external fonts, external images, external CSS, scripts, filters, and clip paths unless truly necessary.
- Avoid readable text. If labels are necessary, convert to simple blocks or marks instead.
- Validate XML with `xmllint --noout file.svg` or an equivalent parser.
- If the file is for Illustrator, keep shapes simple and avoid CSS variables. Use classes only for basic fill/stroke styles.
