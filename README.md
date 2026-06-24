# 大气的插图风格 SVG 版本

这是一套 Codex Skill，用来直接由大模型生成可编辑 SVG 插画，不接入图像模型。风格关键词是：大面积纯色背景、粗黑漫画线稿、斜俯视/等距感物体、硬黑投影、小人物、小道具、PPT/文章配图友好。

## 核心逻辑

1. 不需要图像模型，直接生成 SVG 代码。
2. 产物是矢量格式，便于继续编辑。
3. SVG 可导入 Illustrator、Inkscape、Figma 等工具继续拆组、改色、调路径。
4. 在飞书中建议把 SVG 作为源文件流转；若文档/演示不能直接编辑 SVG 路径，就插入 PNG 预览并附上 SVG 源文件。

## 安装

安装到 Codex：

```bash
mkdir -p ~/.codex/skills
git clone https://github.com/ai798-Lab/DAQI-SVG-illustration-Skill.git ~/.codex/skills/daqi-svg-illustration
```

## 使用示例

```text
Use $daqi-svg-illustration to create a 16:9 SVG illustration for a PPT slide about AI customer service. Leave blank space on the right for title text.
```

```text
用 $daqi-svg-illustration 生成一张 1:1 的文章配图，主题是数据治理从混乱走向秩序。只要 SVG，不要 PNG。
```

## 文件结构

- `SKILL.md`：Skill 主工作流。
- `references/style-dna.md`：风格 DNA。
- `references/prompt-template.md`：给用户复用的 Prompt 模板。
- `references/ppt-and-style-matching.md`：按 PPT/原有配图风格适配的规则。
- `references/editing-and-feishu.md`：Illustrator、Figma、Inkscape、飞书工作流说明。
- `references/svg-construction.md`：SVG 结构和代码生成规则。
- `references/qa-checklist.md`：交付前检查表。
- `assets/examples/`：原创 SVG 示例。

## 参考来源

- VTracer: https://github.com/visioncortex/vtracer
- ImageTracerJS: https://github.com/jankovicsandras/imagetracerjs
- Potrace: https://potrace.sourceforge.net/
- diagrams.net: https://www.diagrams.net/
