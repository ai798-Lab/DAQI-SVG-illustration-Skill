import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const root = process.cwd();
const previewsDir = path.join(root, "assets", "previews");

const examples = [
  {
    slug: "customer-service-phone",
    svg: "examples/customer-service-phone.svg",
    title: "Customer service",
    width: 1600,
    height: 900
  },
  {
    slug: "strategy-lawn-block",
    svg: "examples/strategy-lawn-block.svg",
    title: "Strategy process",
    width: 1200,
    height: 1200
  },
  {
    slug: "data-governance-machine",
    svg: "examples/data-governance-machine.svg",
    title: "Data governance",
    width: 1600,
    height: 900
  },
  {
    slug: "ai-agent-workbench",
    svg: "examples/ai-agent-workbench.svg",
    title: "AI agent workflow",
    width: 1600,
    height: 900
  }
];

await fs.mkdir(previewsDir, { recursive: true });

for (const item of examples) {
  const input = path.join(root, item.svg);
  const output = path.join(previewsDir, `${item.slug}.png`);
  await sharp(input)
    .resize(item.width, item.height, { fit: "contain", background: "#f8f6ef" })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(output);
  console.log(`Rendered ${output}`);
}

const cardW = 760;
const cardH = 460;
const gap = 38;
const margin = 46;
const labelH = 46;
const canvasW = margin * 2 + cardW * 2 + gap;
const canvasH = margin * 2 + (cardH + labelH) * 2 + gap;

const composites = [];
const svgLabels = [];

for (const [index, item] of examples.entries()) {
  const x = margin + (index % 2) * (cardW + gap);
  const y = margin + Math.floor(index / 2) * (cardH + labelH + gap);
  const source = await sharp(path.join(previewsDir, `${item.slug}.png`))
    .resize(cardW, cardH, { fit: "contain", background: "#ffffff" })
    .extend({ top: 0, bottom: 0, left: 0, right: 0, background: "#ffffff" })
    .png()
    .toBuffer();

  composites.push({ input: source, left: x, top: y });
  svgLabels.push(`<rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" fill="none" stroke="#050506" stroke-width="4"/>`);
  svgLabels.push(`<text x="${x + 18}" y="${y + cardH + 30}" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#050506">${item.title}</text>`);
}

const overlay = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${canvasW}" height="${canvasH}" viewBox="0 0 ${canvasW} ${canvasH}">
  ${svgLabels.join("\n  ")}
</svg>`);

await sharp({
  create: {
    width: canvasW,
    height: canvasH,
    channels: 3,
    background: "#f8f6ef"
  }
})
  .composite([...composites, { input: overlay, left: 0, top: 0 }])
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(path.join(previewsDir, "showcase-grid.png"));

console.log(`Rendered ${path.join(previewsDir, "showcase-grid.png")}`);
