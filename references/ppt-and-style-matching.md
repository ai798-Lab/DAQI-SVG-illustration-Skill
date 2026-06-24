# PPT And Existing-Style Matching

Use this reference when the user provides a PPT, screenshot, article page, or existing illustration style.

## Inspect First

Extract:

- Canvas ratio: 16:9, 4:3, square, vertical.
- Background: white, off-white, saturated color, dark, transparent.
- Palette: 3-6 dominant colors and one accent color.
- Visual density: sparse cover art vs. dense section illustration.
- Line behavior: no lines, thin lines, thick black line, rounded vs. sharp.
- Content tone: enterprise, playful, academic, product, operations, editorial.
- Text placement: where title/body copy already lives or should remain empty.

## Matching Strategy

- Keep this Skill's DNA, but adapt palette and whitespace to the source.
- If the PPT is minimal and white, use an off-white or transparent background and place the illustration as a compact object with generous empty space.
- If the PPT has strong brand colors, map the style palette:
  - Background -> deck background or transparent.
  - Main object -> brand primary color.
  - Accent -> brand highlight color.
  - Ink -> black or very dark brand neutral.
- If the deck already uses thin line icons, reduce outer stroke slightly but keep the comic contour.
- If the deck is corporate and restrained, reduce tiny props and use one clear metaphor.

## PPT Output Defaults

- 16:9 `viewBox="0 0 1600 900"`.
- Main illustration should occupy 45-65% of width.
- Leave at least 25-40% clean space if text will be added in PPT.
- Avoid internal text so the slide remains language-agnostic.
- Use transparent background only when the user asks or the slide background is known.

## Article Output Defaults

- 1:1 `viewBox="0 0 1100 1100"` or 4:3 `viewBox="0 0 1200 900"`.
- Center the scene with large top/bottom margins.
- One idea per image. Do not make a multi-panel explanation.
