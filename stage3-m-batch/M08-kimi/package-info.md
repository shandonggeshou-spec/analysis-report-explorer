# M08 · Kimi Skills 包核验与执行记录

## 1. 候选仓库核验与最终选型

本次围绕 Kimi 生态的数据分析、可视化、信息图、报告与幻灯片 Skill 进行了 GitHub 与 skills.sh 交叉核验：

| 候选仓库 | Stars | skills.sh 安装量 | 最近更新 | 评估结论 |
|---|---:|---:|---|---|
| **`haomingz/kimi-skills`**（**最终选用**） | **26** | **4.0K** | 2026-09-27 | 官方 Kimi Skills 目录最完整且使用最广的中文+核心镜像（134 个目录，含 125 个 Kimi 官方 skill + 9 个 kimi-cli skill），完整包含 `data-viz-gen/scripts/build_infographic.py`、`dataset-health-audit/scripts/data_quality_checker.py`、`market-insight-report`、`theme-kit`、`guizang-ppt-skill`（含 Swiss 模板与校验脚本）等全套能力。 |
| `serejaris/kimi-skills` | 13 | 283 | 2026-07-18 | 含 267 个内置 skill，但安装量与更新活跃度低于 `haomingz/kimi-skills`，且重复包含大量英中孪生副本。 |
| `MoonshotAI/*`（官方组织） | 8.3K–11.4K | — | 持续更新 | 官方仓库为模型与 CLI（`kimi-code`、`kimi-cli`、`Kimi-K2.5` 等），未单独发布完整数据分析/可视化/报告/PPT skills 合集仓库。 |
| `thvroyal/kimi-skills` | 248 | — | 2026-03-28 | 仅覆盖 DOCX / PDF / XLSX 办公文档生成，缺少 HTML 可视化、信息图、看板与网页幻灯片能力。 |
| `Binaryify/open-kimi-ppt-skill` | 1,594 | — | 2026-08-07 | 已因版权原因清空仓库（`Clear repository due to copyright reasons.`）。 |
| `ZzzTSudio/Kimi-skill-package` | 6 | — | 2026-05-08 | 较早期镜像，星标与更新度均落后。 |

### 最终选用仓库元数据
- **仓库 URL**：https://github.com/haomingz/kimi-skills
- **GitHub Stars**：26（skills.sh 累计安装量 4.0K）
- **Commit SHA**：`0ed44c8b4ae17e2967436e7fa82e77f5a97505f3`（2026-09-27）

---

## 2. `package/` 安装文件清单

已将与数据分析、可视化、信息图、报告、主题设计、UI 蓝图及幻灯片相关的 **13 个完整 Skill**（共 69 个文件，923 KB，不含 `.git` 与 `node_modules`）安装保存至 `package/`：

- `package/README.md`（仓库索引说明）
- `package/skills/data-viz-gen/`（`SKILL.md`、`scripts/build_infographic.py`、`LICENSE`）
- `package/skills/dataset-health-audit/`（`SKILL.md`、`scripts/data_quality_checker.py`、`LICENSE`）
- `package/skills/chart-gen/`（`SKILL.md`、`scripts/chart.mjs`、`scripts/package.json`、`CAPABILITY.md`、`README.md`）
- `package/skills/outlier-scan/`（`SKILL.md`）
- `package/skills/corr-insight/`（`SKILL.md`）
- `package/skills/risk-heatmap/`（`SKILL.md`）
- `package/skills/market-insight-report/`（`SKILL.md`、`references/analysis_framework.md`、`chart_creation_guide.md`、`structure_contract.md`、`style_contract.md`、`sota_analysis.md`）
- `package/skills/work-report-writer/`（`SKILL.md`）
- `package/skills/theme-kit/`（`SKILL.md`、`theme-showcase.pdf`、`themes/*.md` 共 10 套主题规范）
- `package/skills/ui-blueprint/`（`SKILL.md`、`assets/design-system.md`、`vibe-design-template.md`、`app-overview-generator.md`）
- `package/skills/guizang-ppt-skill/`（`SKILL.md`、`assets/template.html`、`assets/template-swiss.html`、`assets/motion.min.js`、`scripts/validate-swiss-deck.mjs`、`references/*.md` 共 10 份版式/主题/质检规范）
- `package/skills/business-plan-ppt/`（`SKILL.md`、`references/structure_contract.md`、`style_contract.md`）
- `package/skills/geo-magazine-slides-cn/`（`SKILL.md`、`references/structure_contract.md`、`style_contract.md`）

---

## 3. 四份 HTML 产物的包调用明细与边界说明

所有 4 份 HTML 均严格基于原始数据 `sales-order-details.csv`（1,500 笔订单、220 家活跃客户、营收 96,890.4 万元、毛利 36,952.1 万元、加权毛利率 38.14%）独立计算生成，支持双击 `file://` 离线打开，零外部 CDN 依赖。

| 产物 | 真实调用的 Skill / 脚本 / 模板 / 组件 | 边界与适配说明 |
|---|---|---|
| **`report.html`**<br>（年度经营复盘图文报告） | 1. 真实运行 `data-viz-gen/scripts/build_infographic.py` 4 次，分别生成 KPI 统计卡片（`stats`）、季度对比（`comparison`）、六大板块对比（`comparison`）与 2026 四步路线图（`flow`）的 SVG/HTML 模块并内嵌；<br>2. 严格遵循 `market-insight-report` 的 `style_contract.md`、`structure_contract.md` 与 `chart_creation_guide.md`（深红 `#CC0000` 主强调色、三层页眉、封面+目录+摘要+连续章节无编号分隔页、断言式“图1–图9”编号、资料来源标注与“论断→证据→解读→启示”咨询叙事）；<br>3. 按 `dataset-health-audit` 12 维审计框架核验数据质量（说明 `关联` 列 1,499 行空值与 `订单编号` 0 重复）。 | `dataset-health-audit/scripts/data_quality_checker.py` 依赖未预装的 `pandas/numpy`，已在同维度下使用 Python 标准库完成全量质检；`market-insight-report` 原生主打 PDF/DOCX，本次按其视觉与结构契约完整落地为自包含单文件 HTML。 |
| **`dashboard.html`**<br>（交互式业务数据看板） | 1. 真实调用 `data-viz-gen/scripts/build_infographic.py`（`type: "dashboard"`, `palette: "ocean"`）并直接复用其内置 `ICONS` SVG 图标库与 `ocean` 配色；<br>2. 应用 `theme-kit/themes/ocean-depths.md`（`#1a2332` 深海藏蓝、`#2d8b8b` 青碧、`#a8dadc` 浅海沫绿）构建视觉体系；<br>3. 在此基础上内嵌全量 1,500 笔订单精简 JSON，扩展出季度/月份/区域/业务板块/客户等级/新老客多维联动筛选器、图表点击反选、悬停 Tooltip 与可排序多维透视表。 | `data-viz-gen/scripts/build_infographic.py` 原生仅输出静态 HTML/SVG 仪表盘，无前端交互筛选能力；为满足提示词“交互式筛选查看业绩与毛利”要求，在复用其图标与配色底板的基础上补充了纯离线原生 JS 交互层。 |
| **`cockpit.html`**<br>（管理驾驶舱数字大屏） | 1. 真实运行 `data-viz-gen/scripts/build_infographic.py` 生成区域对比底板，并直接复用其 `ICONS` SVG 图标库；<br>2. 应用 `theme-kit/themes/tech-innovation.md`（电光蓝 `#0066ff`、霓虹青 `#00ffff`、深灰深色大屏底色与纯白高对比排版）打造 16:9 一屏锁定（`100vh`）三栏指挥驾驶舱，突出全年营收毛利、五大区域与七大团队排行、月度双轴走势及六大板块结构，并附带全年/Q1–Q4 视角切换。 | Kimi Skill 包原生没有专用的 16:9 深色数字大屏模板，本次采用 `data-viz-gen` 可视化组件 + `theme-kit` `tech-innovation` 深色主题规范组合落地。 |
| **`slides.html`**<br>（年度经营复盘 HTML 幻灯片） | 1. 直接基于 `guizang-ppt-skill/assets/template-swiss.html`（风格 B · 瑞士国际主义风，Skill 明确推荐用于数据汇报与年度总结）与 `references/themes-swiss.md` **克莱因蓝 IKB (`#002FA7`)** 主题构建 10 页横向翻页演示；<br>2. 严格遵守 `references/swiss-layout-lock.md`，使用 **10 个不同登记版式**（`SWISS-COVER-ASCII`、`S06`、`S03`、`S07`、`S08`、`S20`、`S04`、`S18`、`S11`、`SWISS-CLOSING-ASCII`），每页聚焦一个核心发现；<br>3. 真实运行官方校验脚本 `node package/skills/guizang-ppt-skill/scripts/validate-swiss-deck.mjs slides.html`，**10 页全部零报错、零警告通过**。 | 原模板通过外部 CDN 加载 Google Fonts / Lucide 以及通过 ES `import('./assets/motion.min.js')` 加载动效（在 `file://` 下会触发 CORS 或断网报错）；为保证外部浏览器离线双击零报错打开，已移除外部 CDN 依赖并将动效层替换为离线兼容的原生 WAAPI 实现，同时完整保留 `← →` 翻页、`ESC` 索引与 `B` 键低功耗静态模式。 |

---

## 4. 无头 Chrome `file://` 离线 QA 核验结果

使用 `google-chrome --headless=new`（视口 `1440×900`）通过 `file://` 协议逐一打开全部 4 份 HTML 并截图核查：

| 文件 | 页面状态 | 控制台报错 / 未捕获异常 | SVG / Canvas 渲染 | 交互验证 |
|---|---|---|---|---|
| `report.html` | 正常渲染（7,069 字符，高 7,809px） | 0 error / 0 exception | 14 / 14 SVG 完整可见 | 目录锚点与图文排版完整 |
| `dashboard.html` | 正常渲染（1,662 字符，220 家客户） | 0 error / 0 exception | 10 / 10 SVG 完整可见 | 切换华东筛选：`¥96,890.4万 → ¥59,972.4万` 联动生效 |
| `cockpit.html` | 正常渲染（1440×900 一屏锁屏） | 0 error / 0 exception | 7 / 7 SVG 完整可见 | 切换 Q4 视角：`¥96,890.4万 → ¥30,337.1万` 联动生效 |
| `slides.html` | 正常渲染（10 页，1440×900） | 0 error / 0 exception | 2 Canvas（WebGL+ASCII）正常 | 键盘翻页、B 键低功耗提示与 Swiss 校验均通过 |
