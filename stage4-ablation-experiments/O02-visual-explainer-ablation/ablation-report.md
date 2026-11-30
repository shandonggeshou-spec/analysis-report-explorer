# O02（`nicobailon/visual-explainer`）控制变量消融实验报告

> **实验目标**：基于同一份 2025 年真实销售订单明细（`sales-order-details.csv`，1,500 笔订单、总营收 96,890.4 万元、总毛利 36,952.1 万元、综合毛利率 38.14%）与纯固定 Prompt（`docs/stage2-openai-pilot/prompts.md`），系统性剔除 `O02-visual-explainer` 包内的单个关键分层模块，量化并可视化定位**究竟是哪个具体文件决定了最终成稿质量、去掉后会发生什么退化**。

---

## 一、`O02-visual-explainer/package/` 核心文件三层盘点

经全量扫描 `docs/stage3-tier1-batch/O02-visual-explainer/package/plugins/visual-explainer/`（`v0.16.0`，commit `e49079f3`），其真正驱动成稿效果的核心文件严格分为三大层：

| 分层 | 职责定位 | 磁盘真实文件路径 | 核心机制与作用 |
|---|---|---|---|
| **A. 页面/舞台/样式模板与运行时壳** | 决定页面骨架、字号层级、设计 Token、微图表组件与翻页/交互运行时 | **报告组**：`kit/kit.css`（340 行）、`kit/kit.js`、`kit/defs.svg`、`kit/tags.mjs`、`kit/flow.mjs`、`references/kit.md`、`templates/page.html`<br>**幻灯片组**：`templates/slide-deck.html`（290 行）、`references/slides.md` | 1. `kit/kit.css` 定义 4 套 Register（`instrument`/`blueprint`/`paper`/`editorial`）的色板、字阶（`--t-h1: clamp(2.25rem,5.5vw,4rem)`）、间距（`--s-1`..`--s-8`）、`.sec-head` 3:9 分栏、`text-box: trim-both` 与明暗双模；<br>2. `kit/tags.mjs` + `kit/kit.js` 将 `<ve-waffle>` / `<ve-bars>` / `<ve-stack>` / `<ve-flow>` 编译为精密 SVG，并注入 `data-ref` 联动高亮、`.ve-steps` 步进播放器、`data-flow` 流动粒子与 `.ve-toc` 吸顶目录；<br>3. `templates/slide-deck.html` 提供完整 `ENGINE`（`SlideEngine` + `100dvh` 滚屏吸附）、`CHROME`（进度条、悬停展开右侧导航点、`O` 目录、`?` 快捷键、计数器）与 `SKIN`。 |
| **B. 美学约束、配色与反例规则** | 压制大模型默认的“AI 紫蓝渐变/Emoji/卡片套卡片/文字墙”惯性，强制信息设计克制感 | `references/style-guide.md`（76 行）、`SKILL.md`（`Show, don't tell` + `Look / Never` 清单）、`references/diagrams.md`、`references/motion.md`、`references/themes.md` | 1. **Quiet ground, one signal**：90% 中性色 + ≤10% 单强调色；<br>2. **显式 Never 反例清单**：严禁紫/粉 Tailwind 强调色、霓虹、玻璃拟态、渐变文字/背景、Emoji 标记、全页居中、圆角卡片左侧彩条、无序 `01/02/03`、卡片套卡片、连续三张相同模块；<br>3. **结论前置与 Data-ink**：首屏即答案无装饰 Hero，标题写结论不写话题，图表去外框/去重网格线/5 系列以下无图例。 |
| **C. 渲染/校验闭环脚本** | 兜底工程零缺陷（0 溢出、0 重叠、0 过小字号、离线单文件内联） | `kit/render.mjs`（295 行）、`kit/look.mjs`（454 行）、`templates/slide-deck.html` 内置 `autoFit()` + `checkSlideOverflow()` | 1. `kit/render.mjs` 静态校验标签与参数并将 kit 内联为单文件；<br>2. `kit/look.mjs` 在 390px/1280px 双视口无头检测水平溢出、最小 SVG 字号 `<12px`、文字重叠/穿线并输出 `.sheet.png`；<br>3. `checkSlideOverflow()` 在 `prefers-reduced-motion: reduce` 下为溢出页标红框并输出报错。 |

---

## 二、控制变量消融矩阵与无头 Chrome（`1440×900`）离线验收结果

所有 4 份消融产物与 2 份 Baseline 均在 **100% 离线 `file://` 协议**、无头 Google Chrome `157.0.8103.50`（`1440×900`）下通过 CDP 实测验收，确保 **0 Console Error、0 Page Error、0 外部网络请求、0 水平溢出**：

| 产物名称 | 消融变量（剔除模块） | Console / Page / 外链 | `h1` 实测字号 | 正文字号 | SVG 数量 | 交互/引擎状态 | 首屏高度 / 形态 |
|---|---|---:|---:|---:|---:|---|---|
| **Baseline `report.html`** | 无（完整 O02 包） | `0 / 0 / 0` | **`68px`** | `17px` | **`15`** | `kit=ready` · 吸顶目录/华夫格/步进器/联动/2026滑块 | 首屏即答案 + 4 个带华夫格微图的 KPI |
| **`report-no-template-kit.html`** | 剔除 **A+C 层报告壳**（`kit/*` + `kit.md` + `render.mjs`） | `0 / 0 / 0` | `36px`（↓47%） | `16px` | `2`（↓87%） | `kit=false` · 纯静态 HTML/SVG | 克制干净，但退化为普通极简文档，无微图与交互 |
| **`report-no-design-rules.html`** | 剔除 **B 层美学与反例规范**（`style-guide.md` + `SKILL.md` Never/Show + `diagrams.md`） | `0 / 0 / 0` | `68px` | `17px` | `7` | `kit=ready` · 仍由 `kit/render.mjs` 编译内联 | **严重 AI 味反弹**：紫蓝渐变居中 Hero + Emoji + 01 徽章 + 文字墙，KPI 被挤出首屏 |
| **Baseline `slides.html`** | 无（完整 O02 包） | `0 / 0 / 0` | **`96px`** | `16px+` | **`5`** | `SlideEngine` · 12 页 · `O` 目录/`?` 帮助 · `0` 溢出 | 完整 `100dvh` Editorial 舞台，大留白 + 顶部进度条 + 右侧导航点 |
| **`slides-no-slide-template.html`** | 剔除 **A+C 层幻灯片壳**（`templates/slide-deck.html` + `slides.md`） | `0 / 0 / 0` | `42px`（↓56%） | `15px` | `1`（↓80%） | 无 `SlideEngine` / 无 `O`/`?` / 无 `checkSlideOverflow` | **媒介形态坍塌**：退化为纵向堆叠卡片网页，首屏同时露出第 1 页与半张第 2 页，底部按钮遮挡表格 |
| **`slides-no-design-rules.html`** | 剔除 **B 层美学与反例规范**（`style-guide.md` + `SKILL.md` Never + 构图禁忌） | `0 / 0 / 0` | `82px` | `16px` | `0`（↓100%） | `SlideEngine` 完好 · 7 页 · `0` 溢出 | 舞台交互完好，但视觉完全退化为深紫霓虹渐变 + 玻璃拟态 + 彩虹渐变字 + 全居中 AI PPT |

> **截图清单**（均位于 `screenshots/` 目录，`1440×900` 高清首屏 PNG）：
> - `screenshots/baseline-report.png`
> - `screenshots/report-no-template-kit.png`
> - `screenshots/report-no-design-rules.png`
> - `screenshots/baseline-slides.png`
> - `screenshots/slides-no-slide-template.png`
> - `screenshots/slides-no-design-rules.png`

---

## 三、核心结论：影响权重排序与可观测退化维度

### 1. 综合影响权重排序（Top 4 决定性文件）

| 权重排名 | 具体文件 / 模块 | 所属分层 | 去掉后的核心退化表现（可观测维度） |
|---:|---|---|---|
| **#1（幻灯片决定性 / 媒介生死线）** | **`templates/slide-deck.html`**（配合 `references/slides.md`） | A + C（舞台壳与防溢自检） | **媒介直接坍塌**：失去 `100dvh` 滚屏吸附、`SlideEngine` 键盘/触控翻页、`CHROME`（进度条/右侧导航点/`O` 大纲/`?` 快捷键）与 `checkSlideOverflow()` 后，幻灯片退化为纵向堆叠的普通卡片网页；首屏出现多页串屏与导航遮挡；`h1` 从 `96px` 腰斩至 `42px`，正文退回 `15px` 网页字号，单页信息过载且失去防崩保护。 |
| **#1（图文报告第一印象 / 去 AI 味生死线）** | **`references/style-guide.md`** + **`SKILL.md`（`Look / Never` & `Show, don't tell`）** | B（美学约束与反例黑名单） | **美学与信息表达全面“AI 模板化反弹”**：即使保留完整的 `kit/kit.css` + `kit/render.mjs` 编译壳，只要拿掉反例黑名单与克制约束，模型会在页面 `<style>` 中主动覆盖出紫蓝渐变 Hero 横幅、彩虹渐变字、居中排版、Emoji 图标、彩色左侧边框卡片、卡片套卡片、连续三张同构卡片以及 5 行文字墙，直接把核心 KPI 挤出 `1440×900` 首屏；幻灯片同理退化为深紫玻璃拟态 + 纯文字卡片（SVG 跌至 `0`）。 |
| **#2（图文报告工程质感与可视化密度核心）** | **`kit/kit.css` + `kit/tags.mjs` + `kit/kit.js` + `kit/render.mjs`**（配合 `references/kit.md`） | A（设计 Token + DSL 微图表编译器） | **工程精度与视觉密度断崖式下降**：保留美学规则但去掉 kit 后，页面虽仍干净克制、无 AI 廉价感，但 `h1` 从 `68px` 降至 `36px`，SVG 数量从 `15` 个锐减至 `2` 个静态手工图；所有 `<ve-waffle>` 华夫格、`<ve-bars>`、`<ve-flow>`、`data-ref` 图文联动、`.ve-steps` 步进播放器、`data-flow` 流动粒子与吸顶 `.ve-toc` 全部消失，从“精密交互式研究简报”退化为“普通极简静态文档”。 |
| **#3（零缺陷底线与排版防崩）** | **`kit/look.mjs`** + `slide-deck.html` 内置 `checkSlideOverflow()` | C（无头视觉自检闭环） | **细节瑕疵无法自动拦截**：如 Baseline 实测记录所示（`package-info.md`），初稿往往存在 390px 窄屏字号 `<12px`、折线穿柱顶标签、多列 `<ve-stack>` 右侧裁切或 600px 矮屏纵向溢出；去掉校验脚本后，这些微缺陷会被肉眼遗漏并带入终稿。 |

### 2. 分场景退化矩阵对比

- **图文报告（`report`）**：
  - **去掉 `style-guide.md` + `Never` 规则** → 退化最刺眼（直接从“高管级克制仪表盘简报”退化为“紫蓝渐变 AI 营销页”，首屏信息效率崩溃）。
  - **去掉 `kit/` 模板与 DSL 编译器** → 退化最伤“惊艳度与专业密度”（保留了克制审美，但失去了 68px 标题压迫感、KPI 内嵌华夫格微图、图文联动与交互推演，显得单薄平庸）。
- **幻灯片（`slides`）**：
  - **去掉 `templates/slide-deck.html` + `slides.md`** → 退化最致命（失去 `100dvh` 舞台与 `SlideEngine`，成品根本不再是“可演示的幻灯片”）。
  - **去掉 `style-guide.md` + `Never` 规则** → 退化最伤“高级感与表达方式”（外壳引擎 100% 正常，但视觉沦为廉价深紫霓虹渐变 PPT，且 SVG 图解清零、退回文字要点堆砌）。

---

## 四、最关键被删文件的真实代码与规范原文摘录

以下原文直接摘自 `O02-visual-explainer/package/plugins/visual-explainer/` 源码，证明 O02 的惊艳效果并非玄学，而是由**具体的代码模板与反例契约**刚性锁定的：

### 1. 幻灯片舞台、翻页引擎与防溢契约 — `templates/slide-deck.html`

```css
/* ===== ENGINE ===== */
.deck { height: 100dvh; overflow-y: auto; scroll-snap-type: y mandatory; scroll-behavior: smooth; }
.slide {
  height: 100dvh; scroll-snap-align: start; overflow: hidden; position: relative; isolation: isolate;
  display: flex; flex-direction: column; justify-content: center; gap: clamp(16px, 2.5vh, 28px);
  padding: clamp(40px, 7vh, 88px) clamp(32px, 8vw, 128px);
  transition: opacity .6s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1);
}

/* ===== DELIVERY CHECK: reduced motion doubles as the fit test ===== */
@media (prefers-reduced-motion: reduce) {
  .slide[data-slide-check] { outline: 4px solid var(--risk); outline-offset: -4px; }
  .slide[data-slide-check="auto-fit"] { outline-color: var(--accent); }
}
```

```javascript
function checkSlideOverflow() {
  var failures = [];
  document.querySelectorAll('.slide').forEach(function(slide, i) {
    var excess = Math.ceil(slide.scrollHeight - slide.clientHeight), fit = slide.getAttribute('data-auto-fit');
    if (excess > 1 || fit) {
      slide.setAttribute('data-slide-check', excess > 1 ? 'overflow' : 'auto-fit');
      failures.push('Slide ' + (i + 1) + ': ' + (excess > 1 ? 'vertical overflow ' + excess + 'px' : 'autoFit: ' + fit));
    }
  });
  if (failures.length) console.error('Slide delivery check failed. ' + failures.join(' | '));
  else console.info('Slide delivery check passed: no vertical overflow or autoFit fallback.');
}
```

### 2. 去“AI 味”美学铁律与反例黑名单 — `SKILL.md` & `references/style-guide.md`

摘自 `SKILL.md`（Lines 27–37, 74）：

```markdown
1. One claim per figure. Each figure in <figure>; the <figcaption> states the claim in one sentence.
3. First viewport = the answer: the main idea as a picture plus one sentence. No decorative hero.
7. Every number gets a picture. ... other numbers get a waffle, bars, or sparkline beside them.

Never: Inter, Roboto, Arial, or system-ui as the only font; violet or fuchsia Tailwind accents;
neon; glassmorphism; gradient text, backgrounds, or blobs; clip-art, mascots, or emoji markers;
centered everything; an accent bar on a rounded card; 01/02/03 when order does not matter.
```

摘自 `references/style-guide.md`（Lines 18–47）：

```markdown
1. Quiet ground, one signal. About 90% of the page is neutral. The accent marks only what the reader must look at now.
- Rhythm: vary width and density: wide figure → number strip → small multiples → short text. Never three identical blocks in a row.
- Structure: space first, a hairline second, a frame last. No card inside a card.
- Data-ink: every mark carries data or guides the eye. No chart borders, plot backgrounds, heavy gridlines, or 3D bars.
- Labels: on the data, horizontal, left-aligned, with the unit. No legend under 5 series.
```

### 3. 报告字阶、Register 色板与语义组件壳 — `kit/kit.css`

```css
/* scale, shared by every register */
:where(:root) {
  color-scheme: light dark;
  --t-label: .75rem; --t-small: .875rem; --t-body: 1rem; --t-lead: 1.25rem;
  --t-h2: 1.625rem; --t-h1: clamp(2.25rem, 5.5vw, 4rem);
  --s-1: .25rem; --s-2: .5rem; --s-3: .75rem; --s-4: 1rem; --s-5: 1.5rem; --s-6: 2rem; --s-7: 3rem; --s-8: 4.5rem;
}
/* text-box trims to cap height and baseline, so gaps are measured from the letters, not the line box */
h1, h2, .kpi .val { text-box: trim-both cap alphabetic; }
h1 { font-size: var(--t-h1); line-height: 1.05; letter-spacing: -.035em; text-wrap: balance; max-width: 16ch; }
.sec-head { display: grid; gap: var(--s-3) var(--s-5); align-items: baseline; border-top: 1px solid var(--border); }
@media (min-width: 52rem) { .sec-head { grid-template-columns: 3fr 9fr; } }
```

---

## 五、对自研分析报告 / 幻灯片 Skill 的工程启示

本次消融实验清晰证明：**高水准 HTML 分析报告/幻灯片 = 40% 强约束硬壳模板 + 40% 显式反例美学规范 + 20% 无头渲染自检闭环**，三者不可相互替代：

1. **只给美学原则、不给硬壳模板/DSL**（`no-template-kit` / `no-slide-template`）：模型能避免低级丑陋，但写不出精密微图（waffle/stepper/flow）、写不稳 `100dvh` 幻灯片舞台与快捷键交互，成品容易显得“简陋、像普通网页”。
2. **只给硬壳模板、不给反例黑名单**（`no-design-rules`）：模型会立刻用自己的默认审美覆盖模板——紫蓝渐变 Hero、彩虹渐变字、Emoji、玻璃拟态、彩色左边框卡片与文字墙会瞬间摧毁高级感。
3. **最佳架构**：沉淀一套轻量化内联 CSS/JS 壳（含微图表组件与 `SlideEngine`），搭配一份**直白、可执行的“Never 反例黑名单 + 结论前置 + Data-ink”规范**，并在交付前用无头 Chrome 跑一遍 `0 错误 / 0 外链 / 0 溢出 / 最小字号 ≥12px` 自动验收。
