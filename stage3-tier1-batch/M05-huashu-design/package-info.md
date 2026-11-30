---
cursor:
  subagentId: "bc-48e8bd69-1e04-5031-a86e-6aa3816ec909"
---

# M05 · alchaincyf/huashu-design 安装与基准产物记录

## 1. 技能库元信息

- **仓库地址**：`https://github.com/alchaincyf/huashu-design`
- **版本**：`v3.5.0`（`package.json`）
- **Commit SHA**：`59065698ad63f87ea1532c126c87f488d4f93fd6`
- **依赖安装**：在克隆目录执行 `npm install --no-audit --no-fund`，完整安装 `playwright`、`pdf-lib`、`pptxgenjs` 等 25 个包，并通过本机 `/usr/local/bin/google-chrome` 驱动 Playwright 完成全部 `file://` 无头浏览器验收与截图打磨。
- **开工脚本执行**：真实运行 `scripts/capabilities.py`、`scripts/design_lint.py ledger` 与 `scripts/learn.py` 完成环境与素材档位（T0，纯代码/内联矢量优先）检测。

## 2. 仓库核心结构概览

```text
huashu-design/
├── SKILL.md                          # 核心方法论：工作室角色、窄桥规范、模块路由、打磨环与收工检查
├── package.json                      # 依赖声明 (playwright, pdf-lib, pptxgenjs)
├── assets/
│   ├── deck_stage.js                 # 原生 1920×1080 幻灯片 <deck-stage> Web Component 外壳
│   ├── deck_index.html               # 多文件 deck 概览墙模板
│   ├── style-specimens/              # 92 种设计风格 HTML 源码与可视化样张 (web/ppt/info/app/east/xhs)
│   └── vendor/                       # 离线内联用 React/ReactDOM/Babel 本地库
├── references/
│   ├── design-styles.md              # 92 种风格库与 oklch 色彩推导协议（采样→收敛→论证）
│   ├── typography.md                 # 中西混排、font-synthesis: none、tabular-nums、直角引号规范
│   ├── content-guidelines.md         # 反 AI slop、可读性底线与模板装饰清理清单
│   ├── directions.md                 # 三方向探索与「借一层，不借一身」机制
│   ├── polish-loop.md                # 逐屏截图打磨环规范
│   └── modules/                      # 按媒介路由的专项手册 (infographic.md / web.md / deck.md 等)
└── scripts/                          # capabilities.py, design_lint.py, learn.py, polish.py, offline.py, verify.py 等
```

## 3. 四份产物实际调用的 `huashu-design` 模板、规范与文件大小

全部数据由 `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/data/sales-order-details.csv` 经 Python 脚本精确计算并内嵌（总营收 **96,890.40 万元**、总毛利 **36,952.10 万元**、加权毛利率 **38.14%**、**1,500 笔**订单、**220 位**唯一客户）。全部 4 份 HTML 均为**纯离线单文件**（零外部字体/CDN/脚本请求，兼容 `file://` 直接打开）。

| 产物 | 绝对路径 | 文件大小 | 实际调用的 `huashu-design` 模块 / 风格样张 / 脚本组件 | 核心视觉与交互特征 |
|---|---|---|---|---|
| **图文报告** | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage3-tier1-batch/M05-huashu-design/report.html` | **48,252 bytes** (47.1 KB) | `references/modules/infographic.md`、`references/design-styles.md` 信息图区 **#09 数据新闻图表规范（FT式）** × **#20 瑞士网格年报**（参照 `assets/style-specimens/info/09-newsroom-chart.html` 与 `01-personal-annual-report.html`）、`typography.md` | 报刊粉白纸底 `#F7F5F0` + 深钢蓝 `#1B568A` + 朱砂红 `#B83227` + 青黛绿 `#1F6E6C`（oklch 印刷低饱和推导）；结论式大标题 + 5 列非均等核心指标通栏 + 4 张线末直标内联 SVG 图表 + 四项 2026 管理改进抓手 |
| **数据看板** | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage3-tier1-batch/M05-huashu-design/dashboard.html` | **259,581 bytes** (253.5 KB) | `references/modules/web.md`、`references/design-styles.md` 网页区 **#19 Swiss 极致黑白** × **#17 功能主义网格**、`content-guidelines.md` | 浅冷灰工作台 `#F4F5F7` + 纯白发丝线面板 + 钴靛蓝/松石绿/砖红三语义色；内嵌全量 1,500 笔订单，支持季度/月份/区域/板块/客户等级/新老客六维联动筛选、图表点击下钻、按区域/团队/行业切榜及可搜索排序分页明细表 |
| **数字大屏 / 驾驶舱** | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage3-tier1-batch/M05-huashu-design/cockpit.html` | **251,440 bytes** (245.5 KB) | `references/modules/web.md`、`references/design-styles.md` 网页区 **#13 Linear 暗色发光 Bento** × **#16 终端核软未来**（参照 `assets/style-specimens/web/13-glassmorphism-bento.html`，严格避开 `#0D1117` 禁区） | 中性炭黑 `#0B0C0E` + 发丝 Bento 网格 + 冷青蓝 `#38B6FF` / 琥珀金 `#F0B429` 双语义强调；严格锁定 `1440×900` 一屏总览（零滚动），支持全年与 Q1–Q4 实时切换，集成 6 组矢量图表与悬停提示 |
| **幻灯片** | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage3-tier1-batch/M05-huashu-design/slides.html` | **59,906 bytes** (58.5 KB) | `references/modules/deck.md`、**原生内联 `assets/deck_stage.js`**（`<deck-stage width="1920" height="1080">`）、`references/design-styles.md` PPT 区 **#01 新瑞士大字报** × **#15 断言-证据**（参照 `assets/style-specimens/ppt/01-neo-swiss-billboard.html`） | 10 页年度复盘汇报，每页聚焦 1 个核心发现；单页不自带页码（由 `<deck-stage>` 外壳统一承载），1920×1080 自动缩放 letterbox，支持键盘 `←/→/Space/Home/End` 与左右点击翻页及 localStorage 页码记忆 |

## 4. 无头 Chrome (`file://`, `1440×900`) 实测 QA 结果

使用 Playwright 驱动 `/usr/local/bin/google-chrome` 通过 `file://` 协议逐一打开 4 份产物并完成首轮检测、视觉截图打磨（修复了 `deck_stage.js` 注释内 `</script>` 转义、`cockpit.html` 排行标签间距与 `slides.html`/`report.html` 7月谷底标注底衬）及终轮复测：

| 产物 | Console Error | Page Error | 外部网络请求 | 视口 / 实际尺寸 | 水平溢出 | SVG 图表渲染 | 专项功能实测 |
|---|---:|---:|---:|---|---|---|---|
| `report.html` | **0** | **0** | **0** | `1440×900` / `1440×3861` | 无 (`false`) | 4 / 4 完整渲染 | 全部指标与 4 组图表完整清晰，无裁切重叠 |
| `dashboard.html` | **0** | **0** | **0** | `1440×900` / `1440×1778` | 无 (`false`) | 4 / 4 完整渲染 | 点击 `Q4` 实时更新为 `30,337.10万`（命中 `433 / 1,500` 笔），点击重置恢复 `96,890.40万` |
| `cockpit.html` | **0** | **0** | **0** | `1440×900` / `1440×900` | 无 (`false`) | 6 / 6 完整渲染 | 一屏严丝合缝（`singleScreenFit: true`），切换 `Q4` 实时更新为 `30,337.10万元` |
| `slides.html` | **0** | **0** | **0** | `1440×900` / `1440×900` | 无 (`false`) | 7 / 7 完整渲染 | 键盘 `ArrowRight` 连续翻页 `1 / 10` → `10 / 10` 全部正常，逐页视觉核验无溢出 |
