# M04 · Cursor Native Canvas 产物包说明

本目录包含 **M04（Cursor Native Canvas）** 基于 `sales-order-details.csv`（2025年全年 1,500 笔订单、220 家客户、45 名销售）独立分析并制作的 4 个原生 Cursor Canvas 产物、通过 `WriteCanvas` 编译校验的 `.canvas.tsx` 源码，以及供本地 `file://` 同屏对比容器预览的 4 份离线自包含 HTML 镜像。

## 1. 原生 Cursor Canvas 真实链接（均已通过 `WriteCanvas` 实时编译校验）

| 产物类型 | 原生 Canvas 标题 | 原生打开链接 | 源码归档 | 本地离线对比镜像 |
| --- | --- | --- | --- | --- |
| 图文报告 | 2025年度销售经营复盘图文报告 | [打开原生 Canvas](https://cursor.com/canvas/store-7ad66dfc-2d39-448b-879b-7d827d7fd2a6/acdb3bc9-d28d-443c-91d2-0dc8e5abebf2) | `canvas-src/report.canvas.tsx` | `report.html` |
| 数据看板 | 2025销售业绩交互式数据看板 | [打开原生 Canvas](https://cursor.com/canvas/store-7ad66dfc-2d39-448b-879b-7d827d7fd2a6/e1cd1ba4-8ee2-4aa5-9cec-fe511fb99774) | `canvas-src/dashboard.canvas.tsx` | `dashboard.html` |
| 数字大屏/驾驶舱 | 2025销售业绩管理驾驶舱大屏 | [打开原生 Canvas](https://cursor.com/canvas/store-7ad66dfc-2d39-448b-879b-7d827d7fd2a6/9de39c35-1432-43de-a59d-f6c7b6ee01b3) | `canvas-src/cockpit.canvas.tsx` | `cockpit.html` |
| 演示幻灯片 | 2025年度经营复盘演示幻灯片 | [打开原生 Canvas](https://cursor.com/canvas/store-7ad66dfc-2d39-448b-879b-7d827d7fd2a6/a4a72f09-c611-422b-9b22-c0e1557f3e74) | `canvas-src/slides.canvas.tsx` | `slides.html` |

## 2. 使用的 `cursor/canvas` SDK 组件与 Hook 清单

- **布局与排版**：`Stack`、`Row`、`Grid`、`Divider`、`Spacer`、`H1`、`H2`、`H3`、`Text`
- **容器与折叠**：`Card`、`CardHeader`（纯文本标题 + `trailing` 元信息）、`CardBody`、`CollapsibleSection`
- **数据展示与反馈**：`Stat`、`Callout`、`Table`（支持 `striped`、`stickyHeader`、`rowTone`、`columnAlign`）、`UsageBar`、`Swatch`
- **原生图表原语**：`LineChart`（含 `fill` 与 `referenceLines` 均线参考）、`BarChart`（分组柱状图与 `horizontal` 排行条形图）、`PieChart`（`donut` 环形图）
- **交互控件与状态 Hook**：`Pill`、`Select`、`Button`、`Toggle`、`useHostTheme`、`useCanvasState`、`useMemo`

## 3. 设计规范与特征（严格遵循 Cursor Canvas `SKILL.md`）

1. **零硬编码色值与零 Slop**：全部颜色读取 `useHostTheme()` Token（`bg.editor/elevated`、`fill.quaternary`、`stroke.secondary/tertiary`、`text.primary/secondary/tertiary`、`category.*` 与语义 `tone`），无任何 `linear-gradient`、`radial-gradient`、`box-shadow` 或装饰性 emoji。
2. **克制的层级与非卡片墙**：正文与核心表格直接置于 `<H2>`/`<H3>` 下方的开放布局中，仅在图表、筛选器或命名指标单元使用 `<Card>`，并混合使用 `<Callout>`、`<UsageBar>`、`<CollapsibleSection>` 构建节奏变化。
3. **精确内联数据计算**：交互式数据看板内置 554 条 4 维精确聚合数据立方（`月份 × 区域 × 板块 × 客户等级`），实现全量 1,500 笔订单零误差实时联动计算。

## 4. 本地 HTML 镜像说明

`report.html`、`dashboard.html`、`cockpit.html`、`slides.html` 为纯静态、零外部依赖（无 CDN）的离线单文件 HTML 镜像，严格还原上述 4 个 Cursor Native Canvas 的深色/浅色 Cursor Token 极简平铺风格、SVG 图表几何样式、布局层级与全部交互功能（含看板 4 维实时联动、驾驶舱营收/毛利视角切换、幻灯片 8 页翻页与键盘导航、报告折叠建议区），并在页面顶部附带原生 Cursor Canvas 打开链接提示，支持直接 `file://` 双击打开或嵌入同屏对比容器。
