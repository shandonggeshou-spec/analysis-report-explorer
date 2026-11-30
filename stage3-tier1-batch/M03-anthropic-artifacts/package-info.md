---
cursor:
  subagentId: "bc-03c27cd8-d565-54c4-af46-94bd3562475a"
---

# M03：Anthropic 官方 `web-artifacts-builder` + `frontend-design` 技能包与构建链路说明

> 记录时间：2026-11-25（UTC+8）

## 1. 官方仓库与版本信息

- **GitHub 仓库**：`https://github.com/anthropics/skills`
- **Commit SHA**：`e4bb5d960d87126ff3b3a8af1a104b7db67560ba`
- **拉取技能子目录**（已完整拷贝至本目录 `package/`，剔除 `.git` 与 `node_modules`）：
  - `package/web-artifacts-builder/`：`SKILL.md`、`LICENSE.txt`、`scripts/init-artifact.sh`、`scripts/bundle-artifact.sh`、`scripts/shadcn-components.tar.gz`（内置 43 个真实 shadcn/ui + Radix React 组件源码）
  - `package/frontend-design/`：`SKILL.md`、`LICENSE.txt`（视觉设计原则与反 AI 模板化审校规范）

## 2. 完整脚手架与已安装依赖

通过官方 `scripts/init-artifact.sh` 初始化 React + TypeScript + Vite + Tailwind CSS + shadcn/ui 工程，并按需增装图表与离线打包依赖：

| 类别 | 关键依赖与版本 |
|---|---|
| 核心运行时 | `react` 19.3.1、`react-dom` 19.3.1、`typescript` 7.0.2、`vite` 8.3.8 |
| 样式与主题 | `tailwindcss` 3.4.1、`tailwindcss-animate` 1.0.7、`class-variance-authority` 0.7.1、`clsx` 2.1.1、`tailwind-merge` 3.7.1、`lucide-react` 1.80.0 |
| shadcn/ui & Radix 原语 | 26 个 `@radix-ui/react-*` 原语包（dialog、select、tabs、popover、tooltip、toggle-group、switch、checkbox、progress、scroll-area、separator 等）+ `sonner`、`cmdk`、`vaul`、`date-fns`、`zod` 等 |
| 数据可视化图表 | `recharts` 3.11.1（React 原生组合图、柱状图、环形图、参考线与交互 Tooltip） |
| 单文件打包链 | `parcel` 2.16.4、`@parcel/config-default` 2.16.4、`parcel-resolver-tspaths` 0.0.9、`html-inline` 1.2.0 |
| 无头浏览器 QA | `playwright-core` + 本地 `/usr/local/bin/google-chrome`（`file://` 离线协议实测） |

## 3. 实际使用的真实 shadcn/ui 组件列表

从 `shadcn-components.tar.gz` 解压至 `src/components/ui/` 共 43 个组件，2 份产物实际调用如下：

- **`dashboard.html`（16 个组件）**：`Card`（Header/Title/Description/Content）、`Button`、`Badge`、`Input`、`Label`、`Switch`、`Separator`、`Progress`、`Tabs`（List/Trigger/Content）、`Select`（Trigger/Value/Content/Item）、`ToggleGroup`（Item）、`Popover`（Trigger/Content）、`Checkbox`、`Table`（Header/Body/Row/Head/Cell）、`Dialog`（Content/Header/Title/Description）、`ScrollArea`、`Tooltip`（Provider/Trigger/Content）。
- **`cockpit.html`（10 个组件）**：`Badge`、`Button`、`Progress`、`Separator`、`ToggleGroup`（Item）、`Select`（Trigger/Value/Content/Item）、`Dialog`（Trigger/Content/Header/Title/Description）、`Table`（Header/Body/Row/Head/Cell）、`ScrollArea`、`Tooltip`（Provider/Trigger/Content）。

## 4. 单文件离线打包链路与实操适配记录

两份产物均严格通过官方 `scripts/bundle-artifact.sh` 构建为完全自包含的单文件 HTML（零外部 CDN、零网络请求，`file://` 双击即开）：

```text
src/ (React + TS + shadcn/ui + 内联 1,500 条无损订单数据 src/data/orders.ts)
  → Parcel 2.16.4 (`parcel build index.html --dist-dir dist --no-source-maps`)
  → html-inline 1.2.0 (`html-inline dist/index.html > bundle.html`)
  → dashboard.html / cockpit.html
```

**实测发现的 2 处脚手架兼容性细节**（值得对照 M10 记录）：
1. `init-artifact.sh` 清理了 Vite 默认静态资源，但 `index.html` 仍保留 `<link rel="icon" href="/favicon.svg" />`，直接跑 Parcel 会报错缺失文件，移除该行即可。
2. 新版 `@radix-ui/primitive` 使用 `package.json` `exports` 子路径（`./is-development`），需在 `package.json` 中显式启用 `"@parcel/resolver-default": { "packageExports": true }`，随后官方 `bundle-artifact.sh` 即可在 ~3.2s 内一次编过。

## 5. 数据完整性与 `file://` 无头浏览器 QA 结论

- **原始数据**：`/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/data/sales-order-details.csv`（1,500 条订单明细无损内联，全年销售额 **96,890.4 万元 / 9.69 亿**、全年毛利 **36,952.1 万元 / 3.70 亿**、综合毛利率 **38.14%**、总销量 **4,723 台/套**）。
- **无头 Chrome `file://` QA 验证**：
  - `dashboard.html`：0 console error、0 uncaught exception、0 外部网络请求；横向零溢出；时间（季度/月份）、区域、业务板块多选、客户等级、仅新客户、关键词搜索、明细台账排序分页与订单档案 Dialog 全部联动准确（如筛选 Q4 → 433 笔 / 3.03 亿；叠加 A 级 → 86 笔 / 9,269.8 万；重置恢复 1,500 笔）。
  - `cockpit.html`：0 console error、0 uncaught exception、0 外部网络请求；在 `1440×900` 视口下实测 `scrollWidth=1440, scrollHeight=900`，实现严格一屏总览无溢出；季度切换、区域点击联动、营收/毛利环形切换及 Top 25 大单榜单 Dialog 均正常响应。
