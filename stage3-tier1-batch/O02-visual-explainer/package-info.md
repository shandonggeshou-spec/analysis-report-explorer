# O02：`nicobailon/visual-explainer` 技能包与执行记录

## 1. 仓库与版本信息

- **仓库地址**：`https://github.com/nicobailon/visual-explainer`
- **版本**：`v0.16.0`
- **Commit SHA**：`e49079f3748b8431bd5d9c09c652461fb755cb86`
- **最新提交**：`fix(video): keep ffmpeg 9.1's AAC encoder from hanging on narrated renders (#144)`
- **归档资产**：`package/`（完整技能包源码、DSL 编译器 `plugins/visual-explainer/kit/`、模板 `templates/`、规范 `references/` 与校验脚本 `scripts/`，已剔除 `.git` 与 `node_modules`，共 2.9 MB）

## 2. 运行环境与已安装依赖

- **Node.js**：`v22.23.4` / **npm**：`10.9.9`
- **Python**：`Python 3.12.3`（用于原始 CSV 全量指标计算）
- **浏览器引擎**：`/usr/local/bin/google-chrome`（供 `playwright-core` 无头视觉 QA 调用）
- **已安装 npm 依赖**（156 packages）：
  - `node-html-parser@^9.0.1`（HTML/DSL 语法解析与编译）
  - `pptxgenjs@^4.0.1`（幻灯片 PPTX 导出引擎）
  - `@modelcontextprotocol/server@^2.0.0`、`zod@^4.4.3`
  - `playwright-core@^1.63.0`（`kit/look.mjs` 浏览器渲染巡检与拼图审视器）
- **包内自检脚本验证**：
  - `npm run check:kit` → `Kit check passed: 2 pages`
  - `npm run check:figures` → `Figure check passed`

## 3. 实际执行的 DSL 编译与 `kit/look.mjs` 视觉 QA 迭代记录

### 3.1 `report.html`（图文报告 · `instrument` register）

1. **源码编写与 DSL 编译**：
   - 严格按 `SKILL.md`、`references/kit.md`、`references/style-guide.md`、`references/diagrams.md`、`references/motion.md` 编写 `report.src.html`，使用原生 `<ve-waffle>`、`<ve-bars>`、`<ve-flow>` 标签、手绘 SVG 流动点（`data-flow`）、联动高亮（`data-ref`）、四季度步进器（`.ve-steps` + `.ve-player`）、小多图（`.cases`）与 2026 增利交互模拟器（Live figure）。
   - 执行 `node plugins/visual-explainer/kit/render.mjs report.src.html -o report.html`，内联全部 `kit.css`、`kit.js`、SVG `<defs>` 并自动触发 `kit/look.mjs` 视觉巡检。
2. **`kit/look.mjs` 视觉自检与迭代修复**：
   - **第 1 轮**：检测到 3 项问题——390px 窄屏下标签 `29.1%` 缩小至 `11.15px`（<12px）、Fig 3 折线穿过 `10045` 与 `9126` 柱顶标签；且通过审视 `report.sheet.png` 发现 `.kpi` 卡片内使用 `<ve-stack>` 在 4 列下右侧裁切。
   - **第 2 轮**：将 Fig 2/Fig 3 全部 SVG 标签放大至 15–16 units，拉高 Fig 3 上下双轨分离毛利率折线与营收柱，将 `.kpi` 内替换为 `<ve-bars>`；`kit/look.mjs` 进一步提示 1280px 下 `.kpi` 内 `<ve-bars>` 标签缩至 `11.21px`，且 `y=194` 水平虚线穿过 `9126`。
   - **第 3 轮（通过）**：将 4 个 `.kpi` 统一为原生 `<ve-waffle>` 并移除穿过柱顶的冗余网格线；再次运行 `kit/render.mjs` + `kit/look.mjs`：
     - `✓ report.html  kit inlined`
     - `Page: 6 figures · 5 data tags · 1 flow · 214 prose words outside figures`
     - `✓ Visual check: no problems · smallest label 12px at 390, 12.28px at 1280`
3. **离线 `file://` 自包含处理**：
   - 移除 `kit/render.mjs` 默认注入的 3 条 Google Fonts `<link>`（已由 `:root` 中文字体栈完整兜底），外部 URL 数量 `0`。
   - 复跑 `kit/look.mjs` 确认仍为 `✓ Visual check: no problems`。

### 3.2 `slides.html`（演示幻灯片 · `Editorial` register）

1. **引擎与设计规范**：
   - 严格按 `references/slides.md` 复用 `templates/slide-deck.html` 的完整 `ENGINE`（`SlideEngine`）、`CHROME`（进度条、侧边导航点、目录大纲 `O`、快捷键帮助 `?`、键盘/触控翻页）、`autoFit()` 与 `DELIVERY CHECK`。
   - 共 12 页（每页聚焦 1 个核心发现），全程零外链 CDN，内置 5 幅幻灯片尺度手绘 SVG 图解与 1 张 6 板块结构表，支持明暗双色模式与 700px/600px/500px 视口高度自适应。
2. **Slide Delivery Check 与视觉审视迭代**：
   - 在 `prefers-reduced-motion: reduce` 模式下于 `1440×900` 与 `1280×600` 双分辨率运行 `checkSlideOverflow()`，两套视口均输出 `Slide delivery check passed: no vertical overflow or autoFit fallback.`。
   - 审视截图后针对第 3 页中栏节点宽度与第 5 页标题换行做二次微调并复验通过。

## 4. 无头浏览器离线 `file://` 最终验收结果

测试方式：Playwright + Chrome 以 `file://` 协议打开，并拦截阻断全部 `http://` 与 `https://` 请求以模拟 100% 离线环境。

| 产物 | Console Error | Page Error | 外部网络请求 | 渲染与交互验证 |
|---|---|---|---|---|
| `report.html` | `0` | `0` | `0` | 6 图 + 5 数据标签 + 1 流程图全部渲染正常；水平溢出 `0px`；步进器与 2026 增利滑块实时重算正常（渗透率调至 85% 时毛利 `+841 万`、毛利率 `38.50%`）；`kit/look.mjs` 0 问题 |
| `slides.html` | `0` | `0` | `0` | 12 页幻灯片与 5 幅 SVG 全部正常渲染；`ArrowRight` 翻页（`1/12` → `2/12`）与 `O` 目录弹窗正常；`1440×900` 与 `1280×600` 双视口 `Slide delivery check` 均 `0` 溢出、`0` autoFit 回退 |
