---
cursor:
  subagentId: "bc-520db38a-6de4-541b-95c6-6391af451c89"
---

# 评测涉及全部 14 个开放/厂商技能包目录结构与真实模板文件总览

> 生成日期：2026-11-26（UTC+8）  
> 归档根路径：`/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/`  
> 清理规范：全部归档包均已清理 `.git/` 与 `node_modules/`，完整保留技能源码、`SKILL.md`、HTML/CSS/JS/TSX/Python 模板、参考契约、脚本与精简预构建产物（如 `vendor/`、`assets/`）。

---

## 一、14 个技能包全景速查表

| 编号 | 技能包名称 | 归档批次 | 相对路径（`docs/` 下） | 文件数 | 体积 | 来源仓库与版本 / Commit | 架构流派 | 真实 HTML / 运行时模板 |
|---|---|---|---:|---:|---:|---|---|---|
| **M01** | OpenAI `data-analytics` | 本次新归档 | `stage2-openai-pilot/package` | 201 | 4.69 MB | `openai/plugins` (`plugins/data-analytics`, v0.2.8, `981b02c`) *(注1)* | A · 重资产应用运行时 | ✅ 完整 React+Charting 运行时 + 预构建 Widget 产物 |
| **M05** | 花叔 `huashu-design` | 本次新归档 | `stage3-tier1-batch/M05-huashu-design/package` | 496 | 47.04 MB | `alchaincyf/huashu-design` (v3.5.0, `5906569`) | B/F · 92 套风格样张 + 舞台组件 | ✅ 92 套风格 HTML 样张 + `<deck-stage>` + 离线 React vendor |
| **O04** | `frontend-slides` | 本次新归档 | `stage3-tier1-batch/O04-frontend-slides/package` | 163 | 3.37 MB | `zarazhangrui/frontend-slides` (`9906a34`) | C · 纯幻灯片固定舞台引擎 | ✅ `viewport-base.css` + `deck-stage.js` + 34 套 Bold 风格配方 |
| **O05** | `guizang-ppt-skill` | 本次新归档 | `stage3-tier1-batch/O05-guizang-ppt-skill/package` | 43 | 5.93 MB | `op7418/guizang-ppt-skill` (`93d21bf`) *(官方仓库直拉)* | C · 瑞士/杂志双母版幻灯片引擎 | ✅ `template-swiss.html` (198.9 KB) + `template.html` (144.3 KB) |
| **O03** | `ui-ux-pro-max-skill` | 本次新归档 | `stage3-tier1-batch/O03-ui-ux-pro-max/package` | 753 | 22.13 MB | `nextlevelbuilder/ui-ux-pro-max-skill` (`0170613`) | E · 可检索设计知识库 / Token 生成 | 🟡 无报告/看板运行时；含 `generate-slide.py` 与静态示例页 |
| **V01** | AntV 矩阵（`chart-viz` + `Infographic`） | 本次新归档 | `stage3-tier1-batch/V01-antv/package` | 1,124 | 7.46 MB | `antvis/chart-visualization-skills` (`a105fa1`) + `antvis/Infographic` (`5ae0d93`) | D · 图表 / 声明式 SVG 信息图引擎 | 🟡 零页面级模板；`Infographic/src/designs/` 含 ~200 套 SVG 信息图组件 |
| **M03** | Anthropic `frontend-design` + `web-artifacts-builder` | 既有归档 | `stage3-tier1-batch/M03-anthropic-artifacts/package` | 7 | 63.9 KB | `anthropics/skills` | B · UI 组件脚手架 + 单文件打包 | ✅ `shadcn-components.tar.gz` (40+ React 组件) + 单文件打包脚本 |
| **O01** | `nexu-io/open-design` | 既有归档 | `stage3-tier1-batch/O01-open-design/package` | 97 | 6.61 MB | `nexu-io/open-design`（精选模板组 + 154 套 Token 压缩包） | B · 真 HTML 种子模板 + Token 系统 | ✅ 3 套完整看板 `template.html` + 154 套可执行 `tokens.css` |
| **O02** | `nicobailon/visual-explainer` | 既有归档 | `stage3-tier1-batch/O02-visual-explainer/package` | 99 | 2.79 MB | `nicobailon/visual-explainer` | B · 自研 DSL 编译器 + 视觉 QA | ✅ `page.html` / `slide-deck.html` + `kit/render.mjs` + `kit/look.mjs` |
| **M07** | 字节 `deer-flow` | 既有归档 | `stage3-m-batch/M07-bytedance-deer-flow/package` | 39 | 170.9 KB | `bytedance/deer-flow` (`skills/`) | F · 纯文本规范 + DuckDB/远程图 | ❌ 零 HTML 模板（纯 `SKILL.md` + `analyze.py` + 远程 AntV API） |
| **M08** | Kimi 社区镜像 `kimi-skills` | 既有归档 | `stage3-m-batch/M08-kimi/package` | 70 | 930.6 KB | `haomingz/kimi-skills` | F+C · 文本契约 + 旧版 guizang | 🟡 仅内嵌旧版 `guizang-ppt-skill` 有 HTML 模板；报告/看板零模板 |
| **M08b** | Kimi `data-viz-gen`（孤立版） | 既有归档 | `stage3-m-batch/M08b-kimi-data-viz-renderer/package` | 3 | 32.9 KB | 同 M08 `skills/data-viz-gen` | F · 单脚本 SVG 信息图生成 | ❌ 零 HTML 模板（仅 1 个 `build_infographic.py` 生成静态 SVG） |
| **M09** | DeepSeek `dsh-smart-charts` | 既有归档 | `stage3-m-batch/M09-deepseek/package` | 36 | 3.12 MB | `deepseek-ai` / `dsh-smart-charts` | D · 离线 ECharts 单图 CLI 引擎 | 🟡 仅 Python 单图 HTML 模板（`template.py`），明确拒做多图页面 |
| **M10** | Google `data-agent-kit` | 既有归档 | `stage3-m-batch/M10-google/package` | 15 | 109.9 KB | `google/data-agent-kit` | F · 纯文本规范（React/Streamlit） | ❌ 零 HTML/React 工程模板（仅 3 份聊天示例与 Markdown 规范） |

> **注 1（M01 版本说明）**：GitHub 公开仓库 `openai/plugins` 中的 `plugins/data-analytics` 当前公开版本为 `v0.2.8`（含完整 `src/analytics-app/` React+Charting 应用运行时、`assets/datascience-artifact-widget.html` 预构建产物及 15 个核心 `skills/`）；此前阶段二本地审计的 ChatGPT/Codex 桌面版为 `v1.0.11`（详见 `internal/openai-data-analytics-1.0.11-inventory.md`），两者核心架构一脉相承（受保护前端运行时 + CSS Token + 规格契约）。

---

## 二、真实模板文件索引（「有模板 vs 无模板」汇报展示专用）

本索引专门筛选出最适合在工作台或汇报 PPT 中直接展示源码与效果差异的代表性文件，分为 **A. 真实可执行 HTML/CSS/JS/TSX 模板与运行时** 与 **B. 纯 Markdown 契约/规范文件** 两类。

### A. 代表性真实 HTML / CSS / JS / TSX 模板与运行时文件

| 所属包 | 相对路径（`docs/` 下） | 体积 | 文件类型 | 核心特征与展示价值 |
|---|---|---:|---|---|
| **M01 OpenAI** | `stage2-openai-pilot/package/src/analytics-app/App.tsx` | 178.5 KB | React/TSX 运行时 | 受保护的完整 Analytics App 应用壳层：统一承载 Report/Dashboard 布局、筛选、交互图表与溯源检查器 |
| **M01 OpenAI** | `stage2-openai-pilot/package/src/analytics-app/styles.css` & `tokens.css` | 74.7 KB / 10.8 KB | CSS Token + 样式表 | 完整可执行的设计 Token 与组件样式系统，锁死排版间距、表格密度、图表色板与暗/亮主题对比度 |
| **M01 OpenAI** | `stage2-openai-pilot/package/src/datascience-chart-widget.html` & `.css` | 6.2 KB / 52.6 KB | HTML + CSS 样板 | 内联数据图表 Widget 真实外壳，配合 `assets/datascience-artifact-widget.html` 实现开箱即用的离线渲染 |
| **M05 花叔** | `stage3-tier1-batch/M05-huashu-design/package/assets/style-specimens/info/09-newsroom-chart.html` | 5.1 KB | HTML 风格样张 | 92 套风格样张之一（FT 数据新闻图表风），配套同名 `.jpg` 视觉预览；直接决定 M05 出版风图文报告的纸底、线末直标与低饱和配色 |
| **M05 花叔** | `stage3-tier1-batch/M05-huashu-design/package/assets/style-specimens/info/01-personal-annual-report.html` | 9.3 KB | HTML 风格样张 | 瑞士网格年报样张，展示非均等指标通栏与报刊级信息层级 |
| **M05 花叔** | `stage3-tier1-batch/M05-huashu-design/package/assets/style-specimens/web/13-glassmorphism-bento.html` | 5.7 KB | HTML 风格样张 | Linear 暗色发光 Bento 网格样张，对应 M05 驾驶舱大屏的暗色炭黑发丝线视觉骨架 |
| **M05 花叔** | `stage3-tier1-batch/M05-huashu-design/package/assets/style-specimens/ppt/01-neo-swiss-billboard.html` | 2.6 KB | HTML 风格样张 | 新瑞士大字报幻灯片样张；配合 `assets/deck_stage.js`（11.4 KB）的 `<deck-stage>` Web Component 锁定 1920×1080 舞台 |
| **O01 open-design** | `stage3-tier1-batch/O01-open-design/package/design-templates/live-dashboard/assets/template.html` | 29.9 KB | HTML 看板种子模板 | **纯离线零外链**交互式看板种子模板（另有完整示例 `example.html` 36.5 KB），预置多 Tab、暗黑切换、卡片缩放与数据导出骨架 |
| **O01 open-design** | `stage3-tier1-batch/O01-open-design/package/design-templates/flowai-live-dashboard-template/assets/template.html` | 16.0 KB | HTML 看板种子模板 | 轻量纯离线实时看板种子模板，内置原生 Canvas + CSS 变量重绘机制 |
| **O01 open-design** | `stage3-tier1-batch/O01-open-design/package/design-templates/trading-analysis-dashboard-template/assets/template.html` | 22.2 KB | HTML 交易终端模板 | 高密度暗色金融/监控终端布局模板，适合改写为大屏驾驶舱 |
| **O01 open-design** | `stage3-tier1-batch/O01-open-design/package/design-systems/dashboard/tokens.css` & `components.html` | 1.7 KB / 10.3 KB | CSS Token + 组件库 | 154 套设计系统之一的典型代表，提供可直接复制的 CSS 变量与组件 HTML 片段 |
| **O02 visual-explainer** | `stage3-tier1-batch/O02-visual-explainer/package/plugins/visual-explainer/templates/page.html` & `slide-deck.html` | 12.8 KB / 19.7 KB | HTML 编译母版 | 声明式图解长文与幻灯片母版；经 `kit/render.mjs`（21.2 KB）与 `kit/kit.css`（26.7 KB）编译为自包含离线 HTML，并由 `kit/look.mjs`（27.0 KB）执行 Playwright 自动视觉巡检 |
| **O04 frontend-slides** | `stage3-tier1-batch/O04-frontend-slides/package/viewport-base.css` | 2.7 KB | CSS 固定舞台底座 | 强制完整内联的 1920×1080 固定 16:9 舞台规则与打印分页锁，彻底杜绝幻灯片响应式破版 |
| **O04 frontend-slides** | `stage3-tier1-batch/O04-frontend-slides/package/bold-template-pack/deck-stage.js` | 22.2 KB | JS 舞台运行时 | 完整 `<deck-stage>` 等比缩放、键盘/滚轮翻页与在线编辑运行时；配合 `selection-index.json`（38.3 KB）路由 34 套风格配方 |
| **O05 guizang-ppt** | `stage3-tier1-batch/O05-guizang-ppt-skill/package/assets/template-swiss.html` | 198.9 KB | HTML 瑞士风母版 | 开源界最厚重的单文件瑞士国际主义幻灯片母版：内置 22 套锁定版式（S01–S22）、Carbon 2x 网格、WebGL 底纹与演讲者模式 |
| **O05 guizang-ppt** | `stage3-tier1-batch/O05-guizang-ppt-skill/package/assets/template.html` & `motion.min.js` | 144.3 KB / 62.7 KB | HTML 杂志风母版 + 动效库 | 杂志社论风单文件幻灯片母版 + 本地离线动效引擎；配套 `scripts/gz-theme.mjs`（OKLCH 对比度配色）与 `validate-swiss-deck.mjs`（静态门禁） |
| **M03 Anthropic** | `stage3-tier1-batch/M03-anthropic-artifacts/package/web-artifacts-builder/scripts/shadcn-components.tar.gz` | 19.5 KB | React 组件包 | 预打包的 40+ Radix/shadcn UI React 组件源码；配合 `init-artifact.sh` + `bundle-artifact.sh` 一键编译为单文件离线 `bundle.html` |
| **M09 DeepSeek** | `stage3-m-batch/M09-deepseek/package/skills/smart-charts/scripts/template.py` & `themes.py` | 30.0 KB / 4.2 KB | Python HTML 渲染模板 | 将 ECharts 5 本地资产内联进单张统计图 HTML 的模板生成器 + 3 套主题令牌（仅单图，无多图页面壳） |
| **O03 ui-ux-pro-max** | `stage3-tier1-batch/O03-ui-ux-pro-max/package/.claude/skills/design-system/scripts/generate-slide.py` | 28.0 KB | Python 幻灯片生成器 | 消费 `design-tokens.css` 自动渲染品牌 Token 幻灯片；另附静态示例 `projects/healthcare-dashboard/index.html`（22.8 KB） |

### B. 代表性 Markdown 契约 / 纯文本规范文件（「无模板 / 提示词驱动」对照样本）

| 所属包 | 相对路径（`docs/` 下） | 体积 | 核心特征与“无模板”局限性说明 |
|---|---|---:|---|
| **M08 Kimi** | `stage3-m-batch/M08-kimi/package/skills/market-insight-report/references/style_contract.md` | 8.1 KB | 纯文字样式契约（配合 `structure_contract.md` 11 KB）：详细描述了排版、色彩与章节约束，但**无任何 HTML/CSS 代码骨架**，导致模型在 Report/Dashboard 上退化为静态 SVG 仿真页 |
| **M07 ByteDance** | `stage3-m-batch/M07-bytedance-deer-flow/package/consulting-analysis/SKILL.md` | 33.3 KB | 33 KB 超长咨询分析方法论 Markdown，但**零前端模板**；图表依赖 `chart-visualization/scripts/generate.js` 调远程 AntV PNG API |
| **M07 ByteDance** | `stage3-m-batch/M07-bytedance-deer-flow/package/data-analysis/SKILL.md` | 12.4 KB | 搭配 `scripts/analyze.py`（27.1 KB DuckDB 分析脚本）做数据计算，但视觉呈现完全空白 |
| **M10 Google** | `stage3-m-batch/M10-google/package/skills/building-data-apps/references/shared_design_system.md` & `react_framework.md` | 1.2 KB / 11.0 KB | 仅用 1.2 KB 文字定义 Zinc 色系设计系统、11 KB 文档指导 React 写法，**无脚手架与预置页面模板**，成品高度依赖底座模型临场手写 |
| **M08b Kimi 孤立版** | `stage3-m-batch/M08b-kimi-data-viz-renderer/package/SKILL.md` | 5.2 KB | 极简文本规范 + 单个 26.6 KB `build_infographic.py` 硬编码 8 色板 SVG 脚本，无交互与页面布局能力 |
| **M03 Anthropic** | `stage3-tier1-batch/M03-anthropic-artifacts/package/frontend-design/SKILL.md` | 9.2 KB | 经典的“反 AI 审美漂移”纯文字设计指南（不带代码，必须搭配 `web-artifacts-builder` 才有组件底座） |
| **M01 OpenAI** | `stage2-openai-pilot/package/skills/build-report/SKILL.md` & `skills/build-dashboard/SKILL.md` | 35.5 KB / 15.7 KB | **正面标杆对照**：同样写了 50+ KB 详尽 Markdown 规范，但规范只负责“调度与内容质量”，页面与图表下限由 `src/analytics-app/` 真实代码锁死 |
| **O03 ui-ux-pro-max** | `stage3-tier1-batch/O03-ui-ux-pro-max/package/.claude/skills/ui-ux-pro-max/SKILL.md` | 18.2 KB | 驱动 Python BM25 检索 40 份 CSV 设计知识库生成 `MASTER.md` 规范，但对 Report/Dashboard 仍停留在“设计决策文档”而非“页面源码” |
| **V01 AntV** | `stage3-tier1-batch/V01-antv/package/Infographic/skills/infographic-creator/SKILL.md` | 15.2 KB | 声明式缩进 DSL 语法规范（面向 `@antv/infographic` 的 ~200 套 SVG 信息图组件）；`chart-visualization-skills/skills/chart-visualization/SKILL.md`（4.9 KB）则与 M07 同样调远程 PNG API |

### C. 推荐用于汇报展示的 3 组「有模板 vs 无模板」现场对照

1. **图文报告（Report）对照**：
   - **有模板/样张**：`M05` `assets/style-specimens/info/09-newsroom-chart.html`（5.1 KB 报刊级 HTML 样张）+ `O02` `templates/page.html`（12.8 KB 编译母版 + `look.mjs` 视觉自检）
   - **无模板（纯契约）**：`M08` `skills/market-insight-report/references/style_contract.md`（8.1 KB 纯文字契约）vs `M07` `consulting-analysis/SKILL.md`（33.3 KB 纯方法论）
2. **交互看板（Dashboard）对照**：
   - **有模板/运行时**：`M01` `src/analytics-app/App.tsx`（178.5 KB React 运行时）+ `O01` `design-templates/live-dashboard/assets/template.html`（29.9 KB 离线种子模板 + `tokens.css`）
   - **无模板（纯契约）**：`M10` `skills/building-data-apps/references/shared_design_system.md`（1.2 KB 文字色板）
3. **演示幻灯片（Slides）对照**：
   - **有重型母版**：`O05` `assets/template-swiss.html`（198.9 KB 瑞士 22 版式母版）+ `O04` `viewport-base.css` & `bold-template-pack/deck-stage.js`（固定 1920×1080 舞台）
   - **无模板（纯流程）**：`M07` `ppt-generation/SKILL.md`（28.0 KB 文本指令，输出图片转 PPTX，无 HTML 舞台）

---

## 三、全部 14 个技能包 2–3 层目录树

### 第一部分：本次新归档的 6 个技能包

#### 1. M01 · OpenAI `data-analytics`（`openai/plugins` v0.2.8）
- **路径**：`docs/stage2-openai-pilot/package`
- **规模**：201 个文件 · 4.69 MB（Commit `981b02c0`）

```text
stage2-openai-pilot/package/
├── .codex-plugin/ (1 file, 2.5 KB)
│   └── plugin.json (2.5 KB)
├── assets/ (28 files, 2.24 MB)
│   ├── datascience-artifact-widget.html (536 B)
│   └── datascience-artifact-widget.html.gz.b64.part001..part020 (~2.2 MB 预构建离线产物分片)
├── mcp/ (1 file, 151.8 KB)
│   └── server.cjs (151.8 KB)
├── scripts/ (1 file, 2.6 KB)
│   └── normalize-widget-assets.mjs (2.6 KB)
├── skills/ (75 files, 773.8 KB)
│   ├── analyze-data-quality/ (2 files, 10.7 KB)
│   ├── build-dashboard/ (6 files, 38.8 KB)          # SKILL.md + specifications/{html,mcp-artifact,bi-platform,streamlit}-dashboard.md
│   ├── build-report/ (31 files, 477.0 KB)           # SKILL.md + specifications/ + report-to-{google-doc,google-slides,pdf}/
│   ├── create-data-context/ (13 files, 70.6 KB)
│   ├── design-kpis/ (2 files, 9.0 KB)
│   ├── gather-business-context/ (2 files, 7.5 KB)
│   ├── index/ (2 files, 49.4 KB)
│   ├── jupyter-notebooks/ (2 files, 7.7 KB)
│   └── ... (+7 skills: kpi-reporting, market-sizing, metric-diagnostics, product-business-analysis, publish-artifact-to-sites, validate-data, visualize-data)
├── src/ (58 files, 1013.5 KB)
│   ├── analytics-app/ (38 files, 700.9 KB)          # App.tsx (178.5 KB), styles.css (74.7 KB), tokens.css (10.8 KB), charting/ (12), layout/ (4), tables/ (4), scripts/ (5)
│   ├── styles/ (1 file, 4.4 KB)
│   ├── analytics-app-core.md (24.6 KB)
│   ├── codex-style-contract.md (1.8 KB)
│   ├── datascience-artifact-widget.jsx (29.6 KB)
│   └── datascience-chart-widget.{html,css} (6.2 KB / 52.6 KB)
├── tests/ (28 files, 467.0 KB)                      # 含 funnel-smoke.html、inline-widget-compare.html 及图表契约单测
└── AGENTS.md / README.md / package.json / tsconfig.json / vite.config.ts
```

#### 2. M05 · 花叔 `alchaincyf/huashu-design` v3.5.0
- **路径**：`docs/stage3-tier1-batch/M05-huashu-design/package`
- **规模**：496 个文件 · 47.04 MB（Commit `59065698`）

```text
stage3-tier1-batch/M05-huashu-design/package/
├── assets/ (350 files, 45.23 MB)
│   ├── style-specimens/ (236 files, 10.57 MB)       # 92 套风格 HTML 源码 + JPG 预览（web/40, info/40, ppt/40, xhs/43, app/24, east/24, paradigm/18 + 7 张拼图总览 sheet-*.jpg）
│   ├── showcases/ (49 files, 3.15 MB)               # 真实案例成品截图与展示页
│   ├── vendor/ (5 files, 4.26 MB)                   # 离线内联 React / ReactDOM / Babel 本地库
│   ├── sfx/ (37 files, 466.9 KB) & bgm-*.mp3        # 视频/演示音效与配乐素材（约 26.5 MB）
│   ├── deck_stage.js (11.4 KB)                      # 原生 1920×1080 <deck-stage> Web Component
│   ├── deck_index.html (20.8 KB)                    # 多页 Deck 概览墙模板
│   └── *.jsx (android_frame, ios_frame, macos_window, browser_window, narration_stage, animations 等)
├── demos/ (23 files, 618.2 KB)                      # c1-ios-prototype / c2-slides-pptx / c3-motion-design 等中英双语 Demo HTML
├── references/ (48 files, 703.4 KB)
│   ├── modules/ (7 files, 47.3 KB)                  # infographic.md / web.md / deck.md 等按媒介路由手册
│   └── design-styles.md, typography.md, content-guidelines.md, directions.md, polish-loop.md 等
├── scripts/ (64 files, 415.4 KB)                    # capabilities.py, design_lint.py, learn.py, polish.py, offline.py, verify.py, tests/ (29)
└── SKILL.md (21.2 KB) / README.md / README.en.md / package.json / test-prompts.json
```

#### 3. O04 · `zarazhangrui/frontend-slides`
- **路径**：`docs/stage3-tier1-batch/O04-frontend-slides/package`
- **规模**：163 个文件 · 3.37 MB（Commit `9906a34d`）

```text
stage3-tier1-batch/O04-frontend-slides/package/
├── bold-template-pack/ (71 files, 1.59 MB)
│   ├── templates/ (68 files, 1.53 MB)               # 34 套独立风格目录（如 signal/），每套含 preview.md + design.md
│   ├── deck-stage.js (22.2 KB)                      # <deck-stage> 舞台缩放与翻页引擎
│   ├── selection-index.json (38.3 KB)               # 34 套风格元数据检索索引
│   └── README.md (3.2 KB)
├── plugins/ (80 files, 1.67 MB)
│   └── frontend-slides/ (80 files, 1.67 MB)         # Claude Code 插件封装副本
├── scripts/ (3 files, 24.0 KB)
│   ├── deploy.sh (7.9 KB)
│   ├── export-pdf.sh (13.3 KB)
│   └── extract-pptx.py (2.8 KB)
├── viewport-base.css (2.7 KB)                       # 强制内联 1920×1080 舞台 CSS 底座
├── html-template.md (11.2 KB)                       # SlidePresentation 控制器与在线编辑规范
├── STYLE_PRESETS.md (8.0 KB) & animation-patterns.md (3.9 KB)
└── SKILL.md (27.5 KB) / README.md (34.7 KB) / LICENSE
```

#### 4. O05 · `op7418/guizang-ppt-skill`（官方仓库直拉最新版）
- **路径**：`docs/stage3-tier1-batch/O05-guizang-ppt-skill/package`
- **规模**：43 个文件 · 5.93 MB（Commit `93d21bf4`）

```text
stage3-tier1-batch/O05-guizang-ppt-skill/package/
├── assets/ (13 files, 5.55 MB)
│   ├── screenshot-backgrounds/ (9 files, 1.74 MB)   # 9 张 WebP 质感背景底图
│   ├── template-swiss.html (198.9 KB)               # 瑞士国际主义 22 版式单文件母版
│   ├── template.html (144.3 KB)                     # 杂志社论风单文件母版
│   ├── motion.min.js (62.7 KB)                      # 本地离线动效引擎
│   └── ppt-skill-showcase.png (3.41 MB)
├── references/ (12 files, 203.5 KB)
│   ├── layouts-swiss.md (51.8 KB) & layouts.md (28.2 KB)
│   ├── checklist.md (36.6 KB) & swiss-layout-lock.md (6.0 KB)
│   ├── components.md (15.7 KB) & gz-components.md (9.4 KB) & swiss-map-component.md (13.2 KB)
│   └── presenter-mode.md (11.0 KB), themes-swiss.md, themes.md, image-prompts.md, screenshot-framing.md
├── scripts/ (4 files, 44.1 KB)
│   ├── gz-theme.mjs (20.6 KB)                       # OKLCH + WCAG/APCA 自动品牌配色生成器
│   ├── validate-swiss-deck.mjs (13.3 KB)            # 瑞士版式静态 QA 门禁
│   ├── validate-presenter-mode.mjs (8.5 KB)         # 演讲者模式校验
│   └── check-presenter-runtime-sync.mjs (1.7 KB)
├── docs/ (1 file, 6.2 KB) & .github/ (6 files, 4.4 KB)
└── SKILL.md (43.1 KB) / README.md / README.en.md / LICENSE
```

#### 5. O03 · `nextlevelbuilder/ui-ux-pro-max-skill`
- **路径**：`docs/stage3-tier1-batch/O03-ui-ux-pro-max/package`
- **规模**：753 个文件 · 22.13 MB（Commit `01706130`）

```text
stage3-tier1-batch/O03-ui-ux-pro-max/package/
├── .claude/ (274 files, 9.70 MB)
│   └── skills/ (274 files, 9.70 MB)
│       ├── ui-ux-pro-max/ (82 files)                # SKILL.md (18.2 KB) + data/ (40 CSV/JSON 知识库) + scripts/ (39 Python BM25 推理与校验脚本)
│       ├── design-system/ (28 files)                # SKILL.md (7.3 KB) + generate-slide.py (28 KB) + html-token-validator.py (13 KB) + templates/design-tokens-starter.json
│       ├── ui-styling/ (98 files), design/ (40 files), brand/ (18 files), slides/ (6 files), banner-design/ (2 files)
├── cli/ (247 files, 4.53 MB)                        # 多端安装 CLI（assets/ 216, src/ 11, tests/ 9）
├── src/ (106 files, 3.64 MB)                        # ui-ux-pro-max 源码与数据主干
├── gallery/ (39 files, 285.7 KB)                    # Next.js 展示官网（非产物运行时）
├── projects/ (11 files, 319.4 KB)                   # 3 个静态示范项目（healthcare-dashboard/index.html 22.8 KB, portfolio-dark, saas-landing）
├── stack/ (24 files, 2.03 MB) & scripts/ (11 files, 85.5 KB) & preview/xiaomaomi-app.html (14.9 KB)
└── AGENTS.md / CLAUDE.md / README*.md / skill.json
```

#### 6. V01 · AntV 矩阵（`chart-visualization-skills` + `Infographic`）
- **路径**：`docs/stage3-tier1-batch/V01-antv/package`
- **规模**：1,124 个文件 · 7.46 MB（双仓库并列归档）

```text
stage3-tier1-batch/V01-antv/package/
├── chart-visualization-skills/ (346 files, 4.32 MB, Commit a105fa12)
│   ├── skills/ (11 files, 104.6 KB)                 # 9 个纯 MD Skill：antv-g2-chart, antv-infographic, antv-gpt-vis, antv-g6-graph, antv-x6-editor, antv-t8-ntv, chart-visualization, gpt-vis, icon-retrieval
│   ├── src/ (302 files, 1.71 MB)                    # @antv/context 文档检索 CLI + content/ (294 份 G2/G6/X6 文档切片)
│   ├── eval/ (20 files, 2.48 MB)                    # 评测集与打分脚本
│   └── AGENTS.md / README.md / package.json
└── Infographic/ (778 files, 3.15 MB, Commit 5ae0d939)
    ├── skills/ (8 files, 87.8 KB)                   # 5 个纯 MD Skill：infographic-creator (15.2 KB), infographic-syntax-creator (16.8 KB) 等
    ├── src/ (345 files, 1.03 MB)                    # @antv/infographic 核心引擎：designs/ (112 文件 ~200 套 SVG 信息图组件), editor/ (64), renderer/ (39), jsx/ (31), exporter/ (5)
    ├── site/ (269 files, 1.20 MB) & __tests__/ (117 files, 725.7 KB) & dev/ (19 files, 69.9 KB)
    └── README.md / README.zh-CN.md / package.json / vite.config.ts
```

---

### 第二部分：既有归档的 8 个技能包

#### 7. M03 · Anthropic `frontend-design` + `web-artifacts-builder`
- **路径**：`docs/stage3-tier1-batch/M03-anthropic-artifacts/package`
- **规模**：7 个文件 · 63.9 KB

```text
stage3-tier1-batch/M03-anthropic-artifacts/package/
├── frontend-design/ (2 files, 19.1 KB)
│   ├── SKILL.md (9.2 KB)                            # 审美与反 AI 味纯文本规范
│   └── LICENSE.txt (9.9 KB)
└── web-artifacts-builder/ (5 files, 44.8 KB)
    ├── scripts/ (3 files, 30.7 KB)
    │   ├── init-artifact.sh (9.7 KB)                # React + Vite + Tailwind + shadcn 脚手架初始化
    │   ├── shadcn-components.tar.gz (19.5 KB)       # 40+ Radix/shadcn React 组件源码
    │   └── bundle-artifact.sh (1.5 KB)              # Parcel + html-inline 单文件离线打包
    ├── SKILL.md (3.0 KB)
    └── LICENSE.txt (11.1 KB)
```

#### 8. O01 · `nexu-io/open-design`
- **路径**：`docs/stage3-tier1-batch/O01-open-design/package`
- **规模**：97 个文件 · 6.61 MB

```text
stage3-tier1-batch/O01-open-design/package/
├── design-templates/ (17 files, 158.3 KB)
│   ├── live-dashboard/ (7 files, 95.2 KB)           # assets/template.html (29.9 KB), example.html (36.5 KB), SKILL.md, references/ (4)
│   ├── flowai-live-dashboard-template/ (4 files, 21.4 KB) # assets/template.html (16.0 KB), SKILL.md, references/checklist.md
│   ├── trading-analysis-dashboard-template/ (4 files, 26.7 KB) # assets/template.html (22.2 KB)
│   └── finance-report/ (2 files, 14.9 KB)
├── design-systems/ (72 files, 401.4 KB)             # dashboard/ (24), editorial/ (24), trading-terminal/ (24)：各含 tokens.css, tailwind-v4.css, design-tokens.json, components.html
├── skills/data-report/ (3 files, 13.4 KB)           # SKILL.md (2.6 KB), example.html (10.5 KB), example.md
├── design-systems-all-154.tar.gz (5.98 MB)          # 全部 154 套可执行设计系统压缩包
└── CONTEXT.md / README.md / package.json / LICENSE
```

#### 9. O02 · `nicobailon/visual-explainer`
- **路径**：`docs/stage3-tier1-batch/O02-visual-explainer/package`
- **规模**：99 个文件 · 2.79 MB

```text
stage3-tier1-batch/O02-visual-explainer/package/
├── plugins/visual-explainer/ (53 files, 1.08 MB)
│   ├── kit/ (17 files)                              # render.mjs (21.2 KB), kit.css (26.7 KB), kit.js (8.3 KB), look.mjs (27.0 KB Playwright QA), flow.mjs, machine.mjs, tags.mjs, vendor/
│   ├── templates/ (3 files)                         # page.html (12.8 KB), plan.html (7.2 KB), slide-deck.html (19.7 KB)
│   ├── commands/ (10), references/ (10), plan/ (3), pptx/ (2), video/ (3), mcp/ (2), SKILL.md (8.6 KB), extension.ts (22.8 KB)
├── scripts/ (22 files, 38.2 KB)                     # check-kit.mjs, check-figures.mjs, check-machine.mjs, check-ask.mjs, fixtures/ (17)
├── examples/replay-job-queue.html (18.5 KB) & eval/ (4 files, 12.3 KB) & configs/ (7 files, 7.3 KB)
└── README.md / CHANGELOG.md / package.json / banner.png / replay.gif
```

#### 10. M07 · 字节 `deer-flow`
- **路径**：`docs/stage3-m-batch/M07-bytedance-deer-flow/package`
- **规模**：39 个文件 · 170.9 KB

```text
stage3-m-batch/M07-bytedance-deer-flow/package/
├── chart-visualization/ (28 files, 35.5 KB)         # SKILL.md (3.6 KB) + references/ (26 图表 MD) + scripts/generate.js (调远程 AntV PNG API)
├── consulting-analysis/ (1 file, 33.3 KB)           # SKILL.md (33.3 KB 纯咨询报告方法论)
├── data-analysis/ (3 files, 42.0 KB)                # SKILL.md (12.4 KB) + AGENTS.md + scripts/analyze.py (27.1 KB DuckDB 分析)
├── deep-research/ (1 file, 7.7 KB)                  # SKILL.md
├── frontend-design/ (2 files, 17.2 KB)              # SKILL.md (7.2 KB)
├── ppt-generation/ (2 files, 33.1 KB)               # SKILL.md (28.0 KB) + scripts/ (图片转 PPTX)
├── web-design-guidelines/ (1 file, 1.2 KB)          # SKILL.md
└── AGENTS.md (1.0 KB)
```

#### 11. M08 · Kimi 社区镜像（`haomingz/kimi-skills`）
- **路径**：`docs/stage3-m-batch/M08-kimi/package`
- **规模**：70 个文件 · 930.6 KB

```text
stage3-m-batch/M08-kimi/package/
├── skills/ (69 files, 923.9 KB)
│   ├── guizang-ppt-skill/ (15 files, 412.8 KB)      # 旧版内嵌快照：SKILL.md (34.6 KB) + assets/ (3) + references/ (10) + 1 个校验脚本
│   ├── market-insight-report/ (6 files, 56.5 KB)    # SKILL.md (8.6 KB) + references/{style_contract,structure_contract,analysis_framework,chart_creation_guide,sota_analysis}.md
│   ├── chart-gen/ (6 files, 77.3 KB)
│   ├── data-viz-gen/ (4 files, 64.2 KB)
│   ├── geo-magazine-slides-cn/ (3 files, 37.3 KB)
│   ├── dataset-health-audit/ (3 files, 29.1 KB)
│   ├── business-plan-ppt/ (3 files, 22.2 KB) & corr-insight/ (3 files, 18.2 KB) & +5 技能目录
└── README.md (6.8 KB)
```

#### 12. M08b · Kimi `data-viz-gen`（孤立评测版）
- **路径**：`docs/stage3-m-batch/M08b-kimi-data-viz-renderer/package`
- **规模**：3 个文件 · 32.9 KB

```text
stage3-m-batch/M08b-kimi-data-viz-renderer/package/
├── scripts/ (1 file, 26.6 KB)
│   └── build_infographic.py (26.6 KB)               # 硬编码 8 色板静态 SVG 信息图脚本
├── SKILL.md (5.2 KB)
└── LICENSE (1.1 KB)
```

#### 13. M09 · DeepSeek `dsh-smart-charts`
- **路径**：`docs/stage3-m-batch/M09-deepseek/package`
- **规模**：36 个文件 · 3.12 MB

```text
stage3-m-batch/M09-deepseek/package/
├── skills/smart-charts/ (23 files, 2.94 MB)
│   ├── SKILL.md (26.4 KB)
│   ├── assets/ (5 files)                            # 离线 ECharts 5 运行时等静态资产
│   ├── scripts/ (15 files, 367 KB)                  # cli.py, chart_generator.py, renderers.py (83 KB), template.py (30 KB), themes.py (4.2 KB), regression_check.py (73 KB), data_parser.py, profile.py 等
│   ├── references/ (1 file) & requirements.txt
├── examples/ (2 files, 2.1 KB) & assets/charts.png (127 KB) & src/index.ts
└── README.md / CHANGELOG.md / package.json / pnpm-lock.yaml
```

#### 14. M10 · Google `data-agent-kit`
- **路径**：`docs/stage3-m-batch/M10-google/package`
- **规模**：15 个文件 · 109.9 KB

```text
stage3-m-batch/M10-google/package/
├── skills/ (11 files, 91.6 KB)
│   ├── building-data-apps/ (8 files, 51.3 KB)
│   │   ├── SKILL.md (6.2 KB)
│   │   ├── references/ (4 files, 25 KB)             # react_framework.md (11 KB), streamlit_framework.md (8.3 KB), chat_integration.md (4.3 KB), shared_design_system.md (1.2 KB)
│   │   └── examples/ (3 files)
│   ├── data-autocleaning/ (2 files, 19.2 KB)
│   └── notebook-guidance/ (1 file, 21.1 KB)
└── README.md (6.3 KB) / plugin.json / package.json / LICENSE
```
