# M10（Google）包核验、安装清单与产物执行记录

## 1. 仓库核验与选型结论

- **最终选用仓库**：[`GoogleCloudPlatform/data-agent-kit-plugin`](https://github.com/GoogleCloudPlatform/data-agent-kit-plugin)
- **GitHub Star 数**：`253`（核验时间：2026-11-25 UTC+8）
- **Commit SHA**：`716f429da2671acbb1faaa3944948ff9e86c5cd4`（`main` 分支，提交时间：2026-11-13 09:35:45 UTC+8，`fix(github): remove pull_request_target from skills-validate workflows`）
- **候选对比说明**：
  - `gemini-cli-extensions/data-agent-kit-starter-pack`：GitHub API 返回 404（不存在或已整合迁移至 `GoogleCloudPlatform/data-agent-kit-plugin`）。
  - `GoogleCloudPlatform/data-agent-kit-plugin`（253 Stars）：Google Cloud 官方数据栈 Agent Skills 插件仓库，包含完整的 `building-data-apps`、`data-autocleaning`、`notebook-guidance` 等核心数据应用与数据分析 Skill，内置 `shared_design_system.md`、`react_framework.md`、`streamlit_framework.md` 与 `chat_integration.md`。
  - 其他 Google 官方高星 Skill 仓库（如 `google-labs-code/stitch-skills`、`google-gemini/gemini-skills`）分别面向 Stitch UI MCP 与 Gemini API SDK 开发，不含面向数据分析/BI 看板的专用可视化与设计系统规范，因此选定 `GoogleCloudPlatform/data-agent-kit-plugin` 为本次实验最完整准确的版本。

## 2. `package/` 已安装文件清单

已将核心元文件与数据分析/数据应用 Skill（不含 `.git` 与 `node_modules`）完整安装保存至 `package/`：

- `package/README.md`
- `package/LICENSE`
- `package/plugin.json`
- `package/package.json`
- `package/skills/building-data-apps/SKILL.md`
- `package/skills/building-data-apps/references/shared_design_system.md`
- `package/skills/building-data-apps/references/react_framework.md`
- `package/skills/building-data-apps/references/streamlit_framework.md`
- `package/skills/building-data-apps/references/chat_integration.md`
- `package/skills/building-data-apps/examples/react_chat_panel.jsx`
- `package/skills/building-data-apps/examples/express_chat.ts`
- `package/skills/building-data-apps/examples/fastapi_chat.py`
- `package/skills/data-autocleaning/SKILL.md`
- `package/skills/data-autocleaning/scripts/dataplex_scanner.py`
- `package/skills/notebook-guidance/SKILL.md`

## 3. 技术栈与 4 份 HTML 产物的包规范落地情况

四份产物均跳过 GCP BigQuery 云端绑定，直接接入本地 `sales-order-details.csv`（1,500 笔订单、220 家客户、总销售额 96,890.40 万元、总毛利 36,952.10 万元、综合毛利率 38.14%）的核验数据快照，**完全采用包内 `building-data-apps` 指定的 React + Vite + Tailwind CSS + Apache ECharts（`echarts` / `echarts-for-react`）+ `lucide-react` + `date-fns` + `@dnd-kit` 技术栈构建**，并通过 `vite-plugin-singlefile` 打包为可双击离线打开的单文件 HTML：

| 产物文件 | 对应形态 | 实际调用的包内 Skill / 规范 / 组件 | 原生支持与边界说明 |
| --- | --- | --- | --- |
| `report.html` | 管理层年度经营复盘图文报告 | `building-data-apps/SKILL.md`、`shared_design_system.md`（Zinc 色板、`#2563eb` 主色、`DM Sans` + `JetBrains Mono`、Minimal Chrome、Card-Based Layout）、`react_framework.md`（KPI 卡片与趋势胶囊、严格 **1 Chart Per Row** ECharts 图表布局、Alerts 摘要框、毛利率进度条表格、明暗主题切换、`date-fns` 日期格式化） | 包原生主打“data apps, dashboards, and interactive reports”，对图文交互报告契合度高；保留了顶部锚点导航与管理层结构化文字解读。 |
| `dashboard.html` | 交互式业务数据看板 | **全量落地 `react_framework.md` 全部核心组件**：多维下拉筛选工具栏（`relative z-30`、不修改原始数据）、4 个动态重算 KPI 卡片、下划线标签页、严格 **1 Chart Per Row** 动态联动 ECharts、主数据表（粘性表头、行悬停/选中态、毛利率横向进度条 Sparkline、纯图标分页控件 `ChevronsLeft/ChevronLeft/ChevronRight/ChevronsRight` 含禁用态）、点击行滑出的 **Investigation/Details 侧边面板**（`w-full` → `w-2/3` + `w-1/3`，含核验状态按钮）、以及 Section 9 指定的 **`@dnd-kit` 可拖拽排序图表色板**（10 色 Tailwind 500 序列 + Context 全局联动）与明暗主题切换。 | 包的最核心原生场景，规范覆盖度 100%。未启用需 BigQuery 后端的 Gemini Chat 面板（按实验要求跳过云端绑定）。 |
| `cockpit.html` | 一屏总览管理驾驶舱大屏 | 复用 `shared_design_system.md` 与 `react_framework.md` 的 Zinc 暗色默认主题（`#09090b` / `#0c0c0f`）、KPI 卡片、分段控制器（Segmented Controls，支持销售额/毛利额口径切换）、Alerts 风险预警卡片、4 组 ECharts 联动可视化与明暗主题切换。 | **包边界记录**：`building-data-apps` 原生强制“1 Chart Per Row”滚动式 SaaS 看板，**无专用的 16:9 一屏大屏/驾驶舱模板**。本产物在严格保持包内设计系统与 ECharts 规范的前提下，将桌面端外层容器适配为 12 列 × 6 行一屏总览网格（`1440×900` 完整一屏无滚动）。 |
| `slides.html` | 年度经营复盘 HTML 演示幻灯片 | 复用 `shared_design_system.md` 与 `react_framework.md` 的 Zinc 卡片视觉系统、10 色 ECharts 主题配置、Dialog/Modal 弹窗规范（目录总览浮层 `bg-zinc-950/50 backdrop-blur-sm`）、Buttons 规范与明暗主题切换，构建 8 页每页聚焦一个核心发现的交互式演示幻灯片（支持键盘 `←/→/Space/G/Esc` 与底部进度导航）。 | **包边界记录**：`GoogleCloudPlatform/data-agent-kit-plugin` **无原生幻灯片（Slides）Skill 或模板**。本产物基于包内 React + ECharts + Zinc 设计系统与模态框/按钮组件规范自建演示框架落地。 |

## 4. 无头 Chrome (`file://`) QA 核验结果

使用 `/usr/local/bin/google-chrome --headless=new` 通过 `file://` 协议在 `1440×900` 视口下逐一打开并测试全部 4 份单文件 HTML：

- **`report.html`**：`consoleErrorCount = 0`，4/4 个 ECharts `<canvas>` 完整渲染（`1190×360` / `1190×340`），明暗主题切换正常，图例与坐标轴无重叠。
- **`dashboard.html`**：`consoleErrorCount = 0`，3/3 个 ECharts `<canvas>` 完整渲染（`1344×340` / `1344×330`），筛选“华东”后 KPI 销售额实时重算为 `59,972.4` 万元，订单明细表与点击行滑出的详情核查侧边面板正常打开。
- **`cockpit.html`**：`consoleErrorCount = 0`，页面高度精确 `900px` 一屏完整呈现，4/4 个 ECharts `<canvas>` 完整渲染，口径切换与明暗主题切换正常。
- **`slides.html`**：`consoleErrorCount = 0`，8 页幻灯片逐页翻页无报错，第 2–7 页共 6 个 ECharts `<canvas>` 均以 `1198×398` / `1198×408` 完整渲染。
