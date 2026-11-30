---
cursor:
  subagentId: "bc-2aaa98bd-25c1-5d7a-b307-1f7fa402d236"
---

# M08b：Kimi 官方 `data-viz-gen`（页面名 `data-viz-renderer`）独立实测说明

## 1. 包元信息

- **技能包名称**：`data-viz-gen`（官网/页面名：`data-viz-renderer`）
- **目录路径**：`/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage3-m-batch/M08b-kimi-data-viz-renderer/package/`
- **许可证**：MIT（`LICENSE`，1,089 bytes）
- **核心文件**：
  - `SKILL.md`（5,370 bytes）：技能声明与 JSON Schema 说明
  - `scripts/build_infographic.py`（670 行）：纯 Python 标准库（`json`/`math`/`os`/`sys`/`html`）实现的确定性 HTML/SVG 信息图生成器，零第三方依赖
- **原生能力清单**：
  - 4 种信息图类型：`stats`（KPI 统计卡片）、`comparison`（多系列分组柱状图）、`flow`（带编号和箭头的步骤流程图）、`dashboard`（混合布局：stats + bar chart + donut 环形图 + flow）
  - 8 套预设浅色配色：`ocean`、`sunset`、`forest`、`berry`、`vibrant`、`corporate`、`pastel`、`earth`（外加 `auto` 按数据哈希自动选择）
  - 24 个内置 `viewBox="0 0 24 24"` 矢量 SVG 图标

---

## 2. 同源对照比对结论（vs `M08-kimi` 社区镜像）

对 `M08b` 独立包与 `M08-kimi` 社区镜像中的 `data-viz-gen` 执行了 `sha256sum` 与 `diff -u` 逐字节比对：

| 文件 | M08b SHA-256 | M08 社区镜像 SHA-256 | `diff -u` 退出码 | 结论 |
|---|---|---|---|---|
| `scripts/build_infographic.py` | `ff58f92a2d6c9d56274a1d0776cc28770c5c4a3fe672f72f048b59b402648dbf` | `ff58f92a2d6c9d56274a1d0776cc28770c5c4a3fe672f72f048b59b402648dbf` | `0` | **完全一致（0 字节差异）** |
| `SKILL.md` | `58e9a42c882a09243874bdfad1f8543c9a8ce2463bf911e08b16a7924a4c3cc0` | `58e9a42c882a09243874bdfad1f8543c9a8ce2463bf911e08b16a7924a4c3cc0` | `0` | **完全一致（0 字节差异）** |

> 结论：本独立包与 `M08-kimi/package/skills/data-viz-gen` 为同一源码快照，核心差异在于 `M08b` 严禁混入 `guizang-ppt-skill`、`market-insight-report` 或任何第三方图表库，能够真实孤立评估 `data-viz-gen` 单包在四类报告形态下的原生表现与边界。

---

## 3. 按三大流派的归类判断

在分析报告/可视化技能的三大流派中，`data-viz-gen` 属于典型的 **确定性脚本渲染流派（JSON Schema → Python 标准库拼装自包含 HTML/SVG）**：

1. **区别于“纯 Prompt / 自由代码生成流派”**：视觉规范、配色、图标路径和 SVG 坐标计算全部固化在 `build_infographic.py` 中，输出高度稳定、零运行时幻觉、100% 纯离线零外部依赖。
2. **区别于“前端图表库 / BI 工程框架流派”（如 ECharts / Chart.js / React）**：不引入任何 JS 图表引擎或构建链，渲染结果是极轻量级的静态内联 SVG；但代价是交互能力、图表种类和版式自由度均受脚本硬编码限制。
3. **定位判断**：本质是一个**高可靠、轻量级“信息图组件生成器”**，而非全功能 BI 看板或演示文稿引擎。

---

## 4. 四份产物真实调用 `build_infographic.py` 记录与原生能力边界

### 4.1 真实 CLI 调用清单（共 12 次，全部 `status: "success"`）

所有数据均由 Python 从 `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/data/sales-order-details.csv` 精确计算（总营收 **96,890.40 万元**、总毛利 **36,952.10 万元**、加权毛利率 **38.14%**、**1,500 笔**订单、**220 位**唯一客户），通过 `python3 package/scripts/build_infographic.py <config.json>` 生成原生 HTML/SVG 模块后组装：

| 模块名 | 归属产物 | 原生 `type` | 原生 `palette` | 原生输出体积 |
|---|---|---|---|---|
| `report_kpi` | `report.html` / `slides.html` | `stats` | `corporate` | 8,970 bytes |
| `quarter_comparison` | `report.html` / `slides.html` | `comparison` | `ocean` | 4,217 bytes |
| `sector_comparison` | `report.html` / `slides.html` | `comparison` | `corporate` | 4,971 bytes |
| `region_dashboard` | `report.html` / `slides.html` | `dashboard` | `forest` | 7,427 bytes |
| `action_flow` | `report.html` / `slides.html` | `flow` | `sunset` | 4,290 bytes |
| `dashboard_base` | `dashboard.html` | `dashboard` | `vibrant` | 18,416 bytes |
| `cockpit_kpi` | `cockpit.html` | `stats` | `ocean` | 6,320 bytes |
| `cockpit_month` | `cockpit.html` | `comparison` | `ocean` | 6,868 bytes |
| `cockpit_team` | `cockpit.html` | `comparison` | `vibrant` | 5,211 bytes |
| `cockpit_sector` | `cockpit.html` | `dashboard` | `berry` | 4,740 bytes |
| `slide_tier` | `slides.html` | `dashboard` | `earth` | 7,121 bytes |
| `slide_industry` | `slides.html` | `comparison` | `berry` | 5,254 bytes |

### 4.2 单独应对四类形态的真实能力边界

| 形态产物 | 与原生能力匹配度 | 原生覆盖部分 | 必须外层补足的边界 |
|---|---|---|---|
| `report.html`（图文报告） | **高** | 直接复用 `stats`、`comparison`、`dashboard`、`flow` 原生模块与 `corporate`/`ocean`/`forest`/`sunset` 配色 | 原生无长文段落、管理层结论 Callout 与结构化数据附表，需外层 HTML 文档编排 |
| `dashboard.html`（数据看板） | **中** | 复用 `dashboard` 布局规范、`vibrant` 配色、原生 `flow` 静态模块与同款 SVG 图标/图表风格 | `build_infographic.py` 输出为纯静态 HTML，**原生不支持多维筛选与动态重算**；需内嵌 1,500 笔订单数据并补足最小必要原生 JS 筛选与 SVG 重绘逻辑 |
| `cockpit.html`（数字大屏） | **中偏低** | 直接嵌入 `stats`、`comparison`（月度/团队）、`dashboard`（板块环形图）4 个原生模块 | **原生无暗色主题**（8 套配色全为浅底白卡），且原生为单列 `max-width:960px` 纵向流式布局；需外层深蓝驾驶舱网格容器与暗底文字/网格线 CSS 适配以实现 `1440×900` 一屏零溢出 |
| `slides.html`（幻灯片） | **中** | 原汁原味复用 7 组原生模块并充分展示 7 套原生浅色配色，每页聚焦一个核心发现 | **原生无多页翻页容器与键盘导航**，需外层 16:9 舞台壳与轻量级翻页脚本 |

**其他实测发现的代码级细节边界**：
- **数值格式化本地化限制**：`_format_number()` 对 `>= 1,000` 的浮点数默认输出英文 `K`/`M`（例如 `96,890.40` 万元在环形图中心会显示为 `96.9K` / `Total`），在中文“万元”语境下需额外副标题注释说明，否则易造成阅读歧义。
- **图表类型有限**：仅内置分组柱状图、环形图与横向步骤流程图，缺少折线图、堆叠柱图、散点图、地理地图等常见商业分析图表。
- **多流程 SVG Marker ID 冲突隐患**：`_svg_flow_diagram()` 固定写死 `<marker id="arrowhead">`，同一页面若并排嵌入两个以上不同配色的原生 `flow` 模块会发生箭头颜色串色。

---

## 5. 无头 Chrome 离线 QA 验收结果

验证环境：`/usr/local/bin/google-chrome --headless=new`，协议：`file://`，视口：`1440×900`（DPR=1）。

| 产物文件 | 文件大小 | Console Error | Page Error | 外部网络请求 | 视口尺寸 (`scrollW × scrollH`) | 横向溢出 | 可见 SVG 渲染 | 数据口径校验 | 专项实测 |
|---|---:|---:|---:|---:|---|---:|---:|---|---|
| `report.html` | 37,158 bytes | 0 | 0 | 0 | `1425 × 5298` | 否 | 17 / 17 正常 | 100% 一致 | 5 个原生模块 + 数据附表完整呈现 |
| `dashboard.html` | 225,574 bytes | 0 | 0 | 0 | `1425 × 1821` | 否 | 11 / 11 正常 | 100% 一致 | 选“华东”联动更新为 909 笔 / 59,972.40 万（61.9%），重置恢复 1,500 笔 / 100.0% |
| `cockpit.html` | 24,536 bytes | 0 | 0 | 0 | `1440 × 900` | 否（且无纵向溢出） | 11 / 11 正常 | 100% 一致 | 一屏严丝合缝，暗底 SVG 对比度清晰 |
| `slides.html` | 44,558 bytes | 0 | 0 | 0 | `1440 × 900` | 否（8/8 页均无溢出） | 25 / 25 正常（逐页激活验证） | 100% 一致 | 8 页翻页与目录圆点跳转正常 |
