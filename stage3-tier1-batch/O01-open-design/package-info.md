---
cursor:
  subagentId: "bc-fe101828-0e69-538e-adfb-e6486202b114"
---

# O01：`nexu-io/open-design` 完整升级组合 — 技能包装配与产物说明

## 1. 仓库与版本信息

- **上游仓库**：`https://github.com/nexu-io/open-design`
- **拉取 Commit SHA**：`5fdcc3db1e31bd4fa70f673041b78e87977507c3`
- **装配日期**：2026-11-25（UTC+8）
- **本地资产位置**：`package/`（已剔除 `.git` 与 `node_modules`）
  - 直接展开的核心模板与设计系统目录：
    - `package/design-templates/live-dashboard/`（`assets/template.html`、`SKILL.md`、`references/{checklist,components,connectors,layouts}.md`）
    - `package/design-templates/flowai-live-dashboard-template/`（`assets/template.html`、`SKILL.md`、`references/checklist.md`）
    - `package/design-templates/trading-analysis-dashboard-template/`
    - `package/design-templates/finance-report/`
    - `package/design-systems/dashboard/`（`tokens.css`、`design-tokens.json`、`tailwind-v4.css`、`components.html`、`DESIGN.md`）
    - `package/design-systems/trading-terminal/`（深色大屏/驾驶舱可执行 Token 系统）
    - `package/design-systems/editorial/`（暖纸出版风管理层报告可执行 Token 系统）
    - `package/skills/data-report/`（`SKILL.md`、`example.html`、`example.md`）
  - 完整 154 套可执行设计系统归档：`package/design-systems-all-154.tar.gz`（含仓库全量 154 个 `design-systems/*`，避免在 FUSE 存储中散落 4,000+ 小文件同时保留完整可复现资产）。

## 2. 已安装运行与 QA 依赖

- **系统运行时**：Node.js `v22.23.4`、npm `10.9.9`、Python `3.12.3`、Google Chrome (`/usr/local/bin/google-chrome`)
- **本地安装 npm 依赖**（安装于构建工作区 `/agent/work/qa-tools`）：
  - `chart.js`（v4.x UMD 离线产物 `dist/chart.umd.js`，用于内联打包至 `report.html`）
  - `playwright-core`（驱动本地无头 Chrome 对 3 份 HTML 执行 `file://` 协议端到端渲染与交互 QA）

## 3. 产物与模板 / Token / 离线化链路映射

所有指标均直接从唯一原始数据源 `sales-order-details.csv`（1,500 笔订单，全年销售额 96,890.4 万元、毛利 36,952.1 万元、综合毛利率 38.14%、220 家活跃客户）实时计算生成，零手工捏造。

| 产物文件 | 复用 `open-design` 模板骨架 | 复用可执行 CSS Token 体系 | 图表与离线 `file://` 处理 | 核心交互与能力 |
|---|---|---|---|---|
| `dashboard.html` | `design-templates/flowai-live-dashboard-template/assets/template.html` + `design-templates/live-dashboard/assets/template.html` | 浅色：`design-systems/dashboard/tokens.css`<br>深色：`design-systems/trading-terminal/tokens.css` | 全量 1,500 笔订单压缩内联；原生 Canvas 2D 图表引擎（随 CSS 变量自动重绘），**0 外链 CDN** | 时间（全年/季度/月份）、区域、板块、客户等级、新老客户 5 维联动筛选；3 Tab 切换（`#overview`/`#structure`/`#orders`）；面板点击缩放（Esc 退出）；深浅主题切换；订单关键词搜索；筛选结果全量 CSV 导出 |
| `cockpit.html` | `design-templates/live-dashboard/assets/template.html`（`.pill-live` + `.kpis` 1px hairline 网格）+ `flowai-live-dashboard-template`（点击缩放与 tooltip） | `design-systems/trading-terminal/tokens.css`（`#070b12` 深空底色 + `#101826` 面板 + `#38bdf8`/`#22c55e`/`#f59e0b` 信号色） | 内联 1,500 笔订单数组 + 原生 Canvas 2D 双轴走势图与板块结构图，**0 外链 CDN** | 严格 `100vh`（1440×900 零滚动条）一屏总览驾驶舱；顶部全年/Q1–Q4 实时切换；7 大团队排行、5 大区域毛利卡片、12 月双轴走势、季度环比、6 板块结构与核心行业/等级矩阵；点击任意模块全屏放大 |
| `report.html` | `skills/data-report/example.html` & `SKILL.md`（头部 + KPI 40px 微型趋势图 + 显式高度容器 Chart.js 图表 + 斑马纹数据表 + 洞察卡片 + 可折叠方法论） | `design-systems/editorial/tokens.css`（`#fbf7f0` 暖纸底色 + `#fffdf8` 卡片 + `#9a5a2f` 陶土主色 + `#4f8a4f` 森林绿） | 替换原 `data-report/example.html` 的 jsdelivr Tailwind/Chart.js/Google Fonts CDN，**完整内联本地 `chart.js` v4 UMD 运行时**与纯语义化 Token CSS，**0 外链 CDN** | 8 个离线 Chart.js 4.4 交互图表（4 个 KPI 12 月迷你趋势图 + 月度双轴走势 + 季度对比 + 板块营收/毛利率剪刀差 + 7 大团队排行）；完整业务板块/行业/等级/付款明细表；4 条量化 2026 管理改进建议；可折叠方法论与口径说明 |

## 4. 无头浏览器 `file://` QA 验证结果

使用 Playwright + 本地无头 Chrome（1440×900 视口）直接以 `file://` 协议打开最终产物目录中的 3 份 HTML 验证：

- **`dashboard.html`**：`0 console error`、`0 page error`、`0 external requests`、`HorizOverflow: false`；初始及切换 Tab 全部 4 个 Canvas 图表非空渲染；实测多维筛选（`Q4 + 华东` → 20,553.1 万 / 271 单；叠加 `工业软件 + B级` → 毛利率 65.61%；一键重置恢复 1,500 单 / 220 客户）、订单搜索、深色模式切换均通过。
- **`cockpit.html`**：`0 console error`、`0 page error`、`0 external requests`、`Scroll: 1440×900`（严格一屏无溢出）；2 个核心 Canvas 图表与全部排行/矩阵渲染饱满；季度切换（`Q4` → 30,337.1 万 / 433 单）实时准确。
- **`report.html`**：`0 console error`、`0 page error`、`0 external requests`、`HorizOverflow: false`；全部 8 个 Chart.js 4.4 画布（4 Sparkline + 4 主图）非空渲染；数据表与方法论折叠交互正常。
