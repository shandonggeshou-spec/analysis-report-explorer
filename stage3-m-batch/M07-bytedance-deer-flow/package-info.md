# M07 字节跳动 `bytedance/deer-flow` Skill 包核验与执行记录

## 1. 仓库核验信息

- **选用仓库**：`https://github.com/bytedance/deer-flow`
- **核验时间**：2026-11-25（UTC+8）
- **GitHub Star 数**：`85,792`
- **默认分支**：`main`
- **Commit SHA**：`5d2f9014c1218e918dbd42f6717950178b2ccdab`
- **选型核查结论**：经 GitHub API 检索 `org:bytedance` 下全部数据分析、可视化、报告、幻灯片与 Skill 相关仓库，`bytedance/deer-flow` 为字节跳动官方体量最大、更新最活跃且内置完整 `skills/public/` 技能体系的权威仓库（同组织其余匹配仓库仅 `emuMonitor` 16 stars、`lynx-miniapp-skills` 4 stars，与本任务无关）。

## 2. `package/` 目录安装清单

已从 `bytedance/deer-flow` 的 `skills/public/` 完整安装 7 个核心相关 Skill 及 `skills/AGENTS.md`（共 39 个文件，不含 `.git` 与 `node_modules`）：

- `package/AGENTS.md` — DeerFlow Skills 总纲与协作规范
- `package/data-analysis/` — DuckDB 分析型 SQL 引擎技能
  - `SKILL.md`、`AGENTS.md`、`scripts/analyze.py`
- `package/chart-visualization/` — AntV GPT-Vis 智能图表生成技能（26 种图表）
  - `SKILL.md`、`scripts/generate.js`、`references/generate_*.md`（26 份图表参数规范）
- `package/consulting-analysis/` — McKinsey/BCG 双阶段咨询研究报告技能
  - `SKILL.md`
- `package/ppt-generation/` — 演示幻灯片规划与视觉风格技能
  - `SKILL.md`、`scripts/generate.py`
- `package/frontend-design/` — 生产级前端界面美学与 DeerFlow 品牌签名规范
  - `SKILL.md`、`LICENSE.txt`
- `package/web-design-guidelines/` — Web 界面与可访问性审计规范
  - `SKILL.md`
- `package/deep-research/` — 深度研究工作流规范
  - `SKILL.md`

## 3. 四份 HTML 产物对包内能力的真实调用与边界记录

### 3.1 公共数据底座（真实调用 `data-analysis/scripts/analyze.py`）
- 安装 `duckdb`、`openpyxl` 后，真实执行 `package/data-analysis/scripts/analyze.py` 的 `--action inspect`、`--action summary`、`--action query --output-file *.json`，完成全量 1,500 笔订单（21 字段）的多维聚合核验与明细导出，所有 4 份 HTML 中的指标、榜单、占比均 100% 溯源于 DuckDB 输出，零人工估算或幻觉。

### 3.2 `report.html`（管理层年度经营复盘图文报告）
- **真实调用的包内能力**：
  - `data-analysis/scripts/analyze.py`：全量季度/月度/板块/区域/团队/行业/客户等级/折扣区间/付款方式 SQL 聚合。
  - `consulting-analysis/SKILL.md`：严格按 Phase 1（选用 BCG 盈利剪刀差 + 组织人效对标 + 客户分层与价格漏损三套框架）与 Phase 2 规范落地（`摘要 → 1. 引言 → 2–6. 正文 → 7. 结论（纯散文无项目符号）→ 8. GB/T 7714-2015 参考文献`；每节遵循“视觉锚点 → 数据对比表 → 综合分析 → 一句话核心洞察 Blockquote”；千分位英文逗号；无 `---` 分隔线）。
  - `chart-visualization/scripts/generate.js` + `references/generate_{dual_axes,bar,column,pie}_chart.md`：真实调用脚本生成 6 张高分辨率 AntV GPT-Vis 学术/杂志风 PNG 图表，下载并转码为 Base64 Data URI 离线内嵌。
  - `frontend-design/SKILL.md`：采用 Editorial 杂志风双栏目录排版，内嵌必选的 `Created By Deerflow`（`https://deerflow.tech`）署名徽章。
- **包能力边界**：`consulting-analysis` 原生输出为 Markdown 文件而非单文件 HTML；`chart-visualization/scripts/generate.js` 默认返回阿里云 CDN 图片 URL，为满足“外部浏览器双击离线打开”要求，已将生成的 PNG 离线 Base64 内嵌。

### 3.3 `dashboard.html`（交互式业务数据看板）
- **真实调用的包内能力**：
  - `data-analysis/scripts/analyze.py`：导出全量 1,500 条精简订单 JSON 嵌入页面，实现按季度、月份、区域、业务板块、客户等级、新老客户多维筛选下的 100% 精确实时重算。
  - `chart-visualization/SKILL.md`：严格按其图表选型矩阵配置 4 组可视化（月度双轴图、板块横向对比图、团队/区域排行条形图、客户等级环图 + 行业分布条形图），并实现点击图表柱条联动筛选与悬停 Tooltip。
  - `frontend-design/SKILL.md`：采用 Minimal Swiss 精密金融终端浅色风格与 `Created By Deerflow` 署名链接。
- **包能力边界**：`deer-flow` 包内无原生交互式 BI 看板模板，`chart-visualization/scripts/generate.js` 仅生成静态图而非可筛选交互图表；因此基于 `chart-visualization` 选型规范与 `frontend-design` 美学规范，采用零外部依赖的原生 Canvas + Vanilla JS 实现离线可交互看板。

### 3.4 `cockpit.html`（一屏总览管理驾驶舱大屏）
- **真实调用的包内能力**：
  - `data-analysis/scripts/analyze.py`：输出全量 KPI、月度、季度、板块、大区、团队、行业、付款方式、Top 销售榜单 JSON。
  - `chart-visualization/SKILL.md`：应用双轴月度走势、横向排行条形图、剪刀差对比图等选型规范。
  - `frontend-design/SKILL.md`：采用 Dark Premium 工业指挥中心视觉体系（`#060A13` 深色底 + 青/翠/琥珀微光层次），实现桌面端 100vh 严格一屏无滚动三栏布局，并集成 `Created By Deerflow` 署名。
- **包能力边界**：包内无专用数字大屏/驾驶舱模板，按 `frontend-design` 与 `chart-visualization` 规范落地为一屏离线单文件 HTML。

### 3.5 `slides.html`（年度经营复盘 HTML 演示幻灯片）
- **真实调用的包内能力**：
  - `ppt-generation/SKILL.md`：严格执行 Step 2 规范编写 `presentation-plan.json`（采用 `dark-premium` 风格指南、`16:9` 画幅、10 页聚焦“每页一个核心发现”的结构与大字号对比层次）。
  - `chart-visualization/scripts/generate.js`：真实调用脚本生成 4 张暗色主题（`theme: "dark"`, `backgroundColor: "#111827"`）AntV GPT-Vis 图表 PNG 并 Base64 离线内嵌至第 3–6 页核心发现页。
  - `frontend-design/SKILL.md`：构建支持键盘 `←/→/Space/Home/End`、`G` 目录总览、`F` 全屏演示的 16:9 HTML 幻灯片容器，并内嵌 `Created By Deerflow` 署名。
- **包能力边界**：`ppt-generation/scripts/generate.py` 原生能力是将 `image-generation` 逐页生成的 JPG 图片打包为 `.pptx` 文件，并不原生输出可交互 HTML 幻灯片；本次按其 JSON 规划协议与 `dark-premium` 视觉规范，结合 `chart-visualization` 真实图表与 `frontend-design` 规范落地为单文件离线 `slides.html`。

## 4. 无头 Chrome (`file://`) QA 核验结果

使用 `/usr/local/bin/google-chrome --headless=new`（1440×900）逐一通过 `file://` 协议打开全部 4 个 HTML 文件，核验结果如下：

| 产物文件 | 控制台/异常报错 | 渲染文本量 | 图表/图片渲染状态 | 布局/交互校验 |
|---------|----------------|----------|-----------------|--------------|
| `report.html` | `0` | 9,642 字符 | 6/6 张 AntV PNG 完整加载 | 目录滚动高亮正常，无白屏 |
| `dashboard.html` | `0` | 2,158 字符 | 4/4 个 Canvas 完整绘制 | Q4 筛选校验 `30,337.1` 万，重置恢复 `96,890.4` 万 |
| `cockpit.html` | `0` | 1,274 字符 | 3/3 个 Canvas 完整绘制 | `scrollH = 900 / 900`，严格一屏无溢出 |
| `slides.html` | `0` | 4,064 字符 | 4/4 张暗色 AntV PNG 完整加载 | 16:9 居中适配，翻页 `01/10 → 03/10` 正常 |
