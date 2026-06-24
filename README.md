<div align="center">

# DAQI SVG Illustration Skill

把 PPT / 文章主题直接生成一张可编辑 SVG 插画。

**粗黑漫画线稿 · 高饱和扁平色 · 斜俯视微缩场景 · 无图像模型 · 可继续编辑**

<br>

<a href="#效果预览">效果预览</a> ·
<a href="#快速使用">快速使用</a> ·
<a href="#案例库">案例库</a> ·
<a href="#适合什么">适合什么</a> ·
<a href="#维护预览图">维护预览图</a>

</div>

![DAQI SVG illustration showcase](assets/previews/showcase-grid.png)

## 这个 Skill 解决什么

`daqi-svg-illustration` 是一个 Codex Skill，用来让 Codex 直接输出完整、可保存、可编辑的 SVG 插画。它不是让图像模型生成 PNG/JPG，而是让 Codex 根据主题写出结构化 SVG：有 `viewBox`、命名分组、扁平色块、粗黑轮廓、硬投影和小人物场景。

你用完后通常会得到：

- 一个 `.svg` 源文件，可以导入 Figma、Illustrator、Inkscape 继续拆组、改色、调路径。
- 一张适合 PPT、公众号文章、知识卡片或封面图的插画。
- 没有水印、没有乱码文字、没有不可控的图像模型细节。
- 需要时可以再渲染出 PNG 预览图，用于 GitHub、飞书、PPT 或文档展示。

## 快速使用

安装到 Codex：

```bash
mkdir -p ~/.codex/skills
git clone https://github.com/ai798-Lab/DAQI-SVG-illustration-Skill.git ~/.codex/skills/daqi-svg-illustration
```

触发方式：

```text
$daqi-svg-illustration
大气 SVG 插图
可编辑 SVG 插画
PPT 配图 SVG
文章配图 SVG
飞书/Illustrator 可编辑插图
```

最小可用提示词：

```text
用 $daqi-svg-illustration 生成一张 16:9 SVG 插画。
主题：AI 客服提升响应效率。
要求：左侧是一个巨大的电话/客服中枢，右侧留白给 PPT 标题；不要文字，不要 PNG。
```

更完整的提示词：

```text
用 $daqi-svg-illustration 生成一张完整 SVG 文件。

使用场景：PPT 16:9
主题：数据治理从混乱走向秩序
画面隐喻：一台巨大的整理机器，把散乱文件变成有序卡片
主体对象：斜俯视的数据整理机器
人物动作：两个小人在机器旁收集、投递和检查卡片
配色：米白背景，主体蓝绿，强调色黄色和粉色，粗黑线稿
留白：画面上方和右侧保留干净空间

输出：只要 SVG 源码或 .svg 文件路径，不要生成 PNG。
```

## 效果预览

这些案例都是仓库内的 SVG 源文件渲染出来的 PNG 预览，不是外部参考图。

| 客服中枢 / PPT 配图 | 策略草坪 / 文章配图 |
|---|---|
| [![Customer service phone](assets/previews/customer-service-phone.png)](examples/customer-service-phone.svg) | [![Strategy lawn block](assets/previews/strategy-lawn-block.png)](examples/strategy-lawn-block.svg) |

| 数据治理 / 知识文章 | AI Agent 工作台 / PPT 配图 |
|---|---|
| [![Data governance machine](assets/previews/data-governance-machine.png)](examples/data-governance-machine.svg) | [![AI agent workbench](assets/previews/ai-agent-workbench.png)](examples/ai-agent-workbench.svg) |

## 案例库

| 文件 | 场景 | 可以怎么改 |
|---|---|---|
| [`examples/customer-service-phone.svg`](examples/customer-service-phone.svg) | AI 客服、服务中台、响应效率 | 改电话颜色、增加工单纸张、给 PPT 右侧留白 |
| [`examples/strategy-lawn-block.svg`](examples/strategy-lawn-block.svg) | 战略推进、流程优化、运营效率 | 改平台色、替换机器道具、改为 1:1 文章图 |
| [`examples/data-governance-machine.svg`](examples/data-governance-machine.svg) | 数据治理、知识管理、流程整理 | 改成文件柜、流水线、卡片整理器 |
| [`examples/ai-agent-workbench.svg`](examples/ai-agent-workbench.svg) | AI Agent、自动化工作流、产品能力 | 改工作台、机械臂、任务卡片颜色 |

## 适合什么

适合：

- PPT 章节图、封面配图、概念页插画。
- 微信文章、知识专栏、课程内容配图。
- 需要后期在 Figma / Illustrator / Inkscape 里继续编辑的矢量插画。
- 需要统一风格的一组主题图。

不适合：

- 复杂 UI 截图、真实产品界面、数据图表。
- 需要照片级写实或精细人物表情的图。
- 品牌 logo、可读文字海报、带大量中文排版的图。

## 风格规则

核心视觉语言：

- 大面积纯色背景，不用渐变、玻璃质感、模糊光效。
- 一个巨大物体或浮动小平台，斜俯视/等距感构图。
- 粗黑外轮廓，内部用细黑线、短线、点状细节。
- 固体黑色硬投影，不用模糊阴影。
- 1-3 个小人物，动作明确，五官简化。
- 高饱和扁平色：绿色、黄色、蓝色、红/粉、米白、灰、黑。
- 不在画面里写可读文字，避免乱码和语言绑定。

## 仓库结构

```text
DAQI-SVG-illustration-Skill/
├── README.md
├── SKILL.md
├── agents/
│   └── openai.yaml
├── references/
│   ├── style-dna.md
│   ├── svg-construction.md
│   ├── prompt-template.md
│   ├── ppt-and-style-matching.md
│   ├── editing-and-feishu.md
│   └── qa-checklist.md
├── examples/
│   ├── customer-service-phone.svg
│   ├── strategy-lawn-block.svg
│   ├── data-governance-machine.svg
│   └── ai-agent-workbench.svg
├── assets/
│   ├── examples/
│   └── previews/
└── scripts/
    └── render-previews.mjs
```

## 维护预览图

案例 SVG 改完后，可以重新生成 PNG 预览和首页四宫格：

```bash
npm install
npm run previews
```

如果你在 Codex 工作区里维护这个仓库，也可以直接使用 bundled Node 依赖运行：

```bash
NODE_PATH=/Users/liangheping/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules \
/Users/liangheping/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node scripts/render-previews.mjs
```

## 质量检查

交付前至少检查：

- SVG 能通过 `xmllint --noout`。
- 有 `viewBox`、`title`、`desc`。
- 没有嵌入 raster 图片、外部 CSS、脚本或字体依赖。
- 没有可读文字、logo、水印。
- 画面只有一个明确隐喻，不做信息图或 UI 面板。
- PPT 场景保留可放标题/正文的留白。

## License

MIT License. See [`LICENSE`](LICENSE).
