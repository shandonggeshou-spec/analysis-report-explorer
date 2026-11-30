# Power BI 商业/销售经营看板标杆截图包

本目录收录 **3 张真实、高清、无商业水印的 Power BI 商业/销售经营看板截图**，覆盖 **IBCS 高密度高管快报、Microsoft 官方原生企业级看板、现代 SaaS 极简风 Power BI 模板** 三类代表性设计范式，并封装为纯离线单页展示页 `dashboard.html`（0 外部网络请求，兼容 `file://` 直接打开与 `1080×675` 橱窗 iframe 嵌入）。

---

## 精选截图清单

### 1. `pbi-01.png`（默认主展示）— Daily Sales Flash（IBCS 高管销售快报）
- **作者 / 出处**：Zebra BI（原作者标注：W.L. Gore & Associates），收录于 Zebra BI 官方 Power BI 销售看板精选集
- **原始图片 URL**：`https://zebrabi.com/wp-content/uploads/2022/10/Daily-Sales-Flash-1-Overview.png`
- **来源展示页**：`https://zebrabi.com/power-bi-sales-dashboards/` / `https://zebrabi.com/power-bi-dashboard-examples/`
- **分辨率与格式**：`1920 × 1080` PNG（16:9 全高清）
- **文件大小**：`133,358 bytes`（约 130 KB）
- **入选理由**：
  - 国际商业沟通标准（IBCS）在 Power BI 中的标杆级实现：极致克制的黑白灰主色 + 语义化红绿偏差条，信息密度极高却一眼可读。
  - 顶部配备清爽的日期下拉切片器（`2022 / Oct / Today`），左侧为带环比偏差（`ΔPW`）的 KPI 摘要卡片，主区域同屏整合 **Daily / Weekly / Monthly（MTD、EOM Trend、PL、ΔEOM Trend - PL）** 多时间粒度偏差矩阵，左下为 4 渠道小倍数面积偏差图（Online / Partners / Retail / B2B），右下为州别销售与退货原因排行偏差表。
  - 无任何商业水印或多余装饰，在 `1080×675` 对比橱窗中能够直观展现「专业打磨 BI 组件」与「模型裸写页面」的显著质感差距。

---

### 2. `pbi-02.png` — Contoso Regional Sales Overview（Microsoft Learn 官方示例）
- **作者 / 出处**：Microsoft Learn 官方 Power BI 示例文档（`Regional Sales sample for Power BI`）
- **原始图片 URL**：`https://learn.microsoft.com/en-us/power-bi/create-reports/media/sample-regional-sales/power-bi-regional-sales-report.png`
- **来源文档页**：`https://learn.microsoft.com/en-us/power-bi/create-reports/sample-regional-sales`
- **分辨率与格式**：`1267 × 701` PNG
- **文件大小**：`157,879 bytes`（约 154 KB）
- **入选理由**：
  - 100% 官方原生 Power BI 企业级报表范本，完整呈现 Power BI 原生交互组件生态：深蓝顶部一级/二级导航页签（`Overview | Trends | Insights`、`Overview | Win/Loss Overview | Industries Overview`）、4 枚顶栏 KPI 卡（`Revenue won`、`Qualified Pipeline`、`Revenue goal`、`Forecast`）、销售阶段漏斗图、按产品线堆叠条形图、交互式 **What-If 预测调整滑块**、维度切换按钮（`By Team + User` / `By Product`）、带数据条与状态灯的条件格式矩阵表以及美国区域热力地图。
  - 与 `pbi-01.png` 的 IBCS 财务经营风格形成互补，代表最典型的 Microsoft 官方企业级销售管理看板视觉体系。

---

### 3. `pbi-03.png` — Sales Dashboard（Numerro 现代极简风 Power BI 模板）
- **作者 / 出处**：Numerro（知名 Power BI UI/UX 设计模板团队）
- **原始图片 URL**：`https://cdn.prod.website-files.com/5efb0b7876bc600b6471974e/624327ed467a4d492e97f857_power-bi-sales-dashboard-example.png`
- **来源展示页**：`https://www.numerro.io/use-cases/sales-template`
- **分辨率与格式**：`1200 × 770` PNG
- **文件大小**：`40,573 bytes`（约 40 KB）
- **入选理由**：
  - 代表近年来最受现代产品/业务团队青睐的「SaaS 级极简浅色 Power BI」审美：顶部右侧为清爽的销售阶段胶囊切片器（`Loss / Lead / Qualify / Solution / Proposal / Finalize / Won`），4 张带轻量色块图标的 KPI 卡片、留白克制的卡片网格、居中计数环形图、分组水平条形图与双指标月度面积趋势图。
  - 与前两张共同构成「高密度 IBCS 经营分析 / 微软原生企业级组件 / 现代 SaaS 极简视觉」的完整 Power BI 标杆参照谱系。

---

## 离线包装说明 (`dashboard.html`)

- **零外部依赖**：不加载任何外链字体、CSS、JS 或图片，仅引用同目录下的 `./pbi-01.png`、`./pbi-02.png`、`./pbi-03.png`。
- **视口适配**：采用全屏 Flex 布局与 `object-fit: contain`，在 `1080×675`（16:10 橱窗 iframe）与 `1440×900` 下均完整呈现看板主体，零裁切。
- **交互能力**：底部极简切换栏支持一键切换 3 张标杆截图（同时支持键盘 `1/2/3` 与 `←/→`），右下角动态标注当前截图的真实出处与原始分辨率；点击大图或「放大细节」按钮可进入全屏灯箱并切换 `1:1 原始像素` 审视细节。
