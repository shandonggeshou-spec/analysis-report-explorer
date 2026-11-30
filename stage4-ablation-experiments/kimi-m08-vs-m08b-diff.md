---
cursor:
  subagentId: "bc-753ec418-c0d0-5c2c-af9f-3de186868be3"
---

# 同题控制变量对照分析：Kimi 社区镜像（M08，有模板/规范）vs Kimi 官方单包（M08b，仅单图脚本）

## 一、实验设计与核心结论

### 1. 控制变量设定
本对照实验严格锁定 **数据输入、Prompt 文本、底层可视化脚本** 三大变量，仅放开 **“是否具备上层模板、设计规范与校验脚本”** 这一单一变量：

- **同一份业务数据**：`sales-order-details.csv`（2025 全年 1,500 笔订单、220 家唯一客户、总营收 96,890.40 万元、总毛利 36,952.10 万元、综合毛利率 38.14%）。
- **同一套 4 条固定 Prompt**：分别生成图文报告、交互式数据看板、数字大屏驾驶舱、演示幻灯片。
- **底层画图引擎 0 字节差异**：经 `diff -u` 核验，`M08-kimi/package/skills/data-viz-gen/scripts/build_infographic.py` 与 `M08b-kimi-data-viz-renderer/package/scripts/build_infographic.py` 完全一致（0 字节差异）。
- **唯一实验变量**：
  - **A 组（`M08` / `O05`）**：Kimi 社区完整镜像，共 **13 个 Skill / 70 个文件**，在 `data-viz-gen` 之上叠加了咨询报告印刷与叙事契约（`market-insight-report`）、10 套主题配色规范（`theme-kit`）、UI 设计系统模板（`ui-blueprint`）以及瑞士风格 HTML 舞台母版与校验器（`guizang-ppt-skill`）。
  - **B 组（`M08b`）**：Kimi 官方单包 `data-viz-gen`，仅 **1 个 Skill / 3 个文件**（`SKILL.md`、`LICENSE`、`scripts/build_infographic.py`），无报告契约、无主题规范、无 PPT 舞台模板。

### 2. 给管理层的核心结论
> **底层画图脚本完全相同，但“有无规范与模板资产”决定了成片是“可直接上会/外发的专业交付物”，还是“通用卡片拼贴稿”。**

四类形态的拉开幅度由大到小依次为：
1. **幻灯片（代差级差距）**：有完整 HTML 舞台母版 + 自动化校验脚本时，产出接近设计工作室水准的瑞士网格演示稿；无模板时退化为圆角卡片盒 + 静态图表贴片。
2. **图文报告（出版物级 vs 网页博客级）**：有 Markdown 印刷与叙事契约时，产出具备封面/三层页眉/目录/红黑金字塔叙事/三线表的咨询公司白皮书；无契约时退化为蓝顶卡片流 + 分节结论块。
3. **数字大屏（统一指挥舱 vs 多色图表拼盘）**：有 `theme-kit` 主题规范时，全局色系、视觉密度与季度切换交互高度统一；无规范时直接拼入 `build_infographic.py` 多套默认色板（蓝青/紫粉/深紫混杂），且失去交互。
4. **数据看板（主题化联动分析 vs 通用模板筛选）**：两版都实现了基于全量 1,500 笔订单的实时筛选，但有主题/UI 规范的 A 组在色彩克制度、6 维粘性筛选栏、柱折双轴、点击图表反向联动筛选与明细排序上明显更成熟。

---

## 二、四形态总对照表

| 交付形态 | A 组（M08 / O05）多出的核心文件 | 模板/规范对生成过程的影响机制 | 肉眼效果与体验核心对比（A 组 vs B 组） | 首屏对照截图 |
| :--- | :--- | :--- | :--- | :--- |
| **图文报告** | `market-insight-report/references/style_contract.md`（194 行）<br>`structure_contract.md`（225 行）<br>`chart_creation_guide.md`<br>`analysis_framework.md` | 用**印刷排版契约**锁定白底+深红 `#CC0000`+三层页眉+红黑“图 X”标题+无竖线三线表；用**叙事契约**强制连续散文（论断→证据→解读→启示），禁用标签式脚手架 | **A 组**：A4 纸张居中排版、深色视觉封面+白底红字标题+三层页眉+圆点目录+连续咨询散文+定制双轴/剪刀差图。<br>**B 组**：蓝渐变圆角 Banner + 6 张 KPI 卡片 + 分节白底卡片流 + 左侧彩条 Callout 框，无封面/目录/页眉 | [A 组](screenshots/kimi-diff/m08-report.png) vs [B 组](screenshots/kimi-diff/m08b-report.png) |
| **数据看板** | `theme-kit/themes/ocean-depths.md`<br>`ui-blueprint/assets/design-system.md`<br>`ui-blueprint/assets/vibe-design-template.md` | 用**主题色板**统一深海藏蓝 `#1a2332` + 青碧 `#2d8b8b` + 浅海沫绿 `#a8dadc`；用**组件与交互蓝图**驱动粘性筛选栏、KPI 顶部色条、图内点击联动与悬浮 Tooltip | **A 组**：深海蓝顶栏、6 维粘性筛选、6 张 KPI 卡、月度营收柱+毛利率折线双轴、支持点击柱/环/图例反向联动筛选与表格排序。<br>**B 组**：浅灰白底+高饱和紫粉 `vibrant` 配色、5 维筛选、4 张 KPI 卡、仅下拉筛选+Tab 切换，下方硬贴静态 `build_infographic.py` 流程图 | [A 组](screenshots/kimi-diff/m08-dashboard.png) vs [B 组](screenshots/kimi-diff/m08b-dashboard.png) |
| **数字大屏** | `theme-kit/themes/tech-innovation.md`<br>`ui-blueprint/assets/design-system.md` | 用**科技前沿主题**锁定电光蓝 `#0066ff` + 霓虹青 `#00ffff` 暗色对比体系，约束整屏单色系发光层级与 100vh 指挥舱网格 | **A 组**：全屏 100vw×100vh 指挥舱、顶部呼吸灯+全年/Q1–Q4 实时切换按钮、6 张 KPI、左中右三栏高密度均衡、全屏统一电光蓝/青色系。<br>**B 组**：纯静态无交互、4 张 KPI、直接嵌入多套 `build_infographic.py` 原生子图导致蓝青/紫粉/深紫三套色板撞色 | [A 组](screenshots/kimi-diff/m08-cockpit.png) vs [B 组](screenshots/kimi-diff/m08b-cockpit.png) |
| **幻灯片** | `guizang-ppt-skill/assets/template-swiss.html`（2,419 行）<br>`scripts/validate-swiss-deck.mjs`（110 行）<br>`references/layouts-swiss.md`、`themes-swiss.md`、`swiss-layout-lock.md` | 用 **HTML/CSS/JS 舞台母版**直接提供 100vw×100vh 横向 Deck、Carbon 8px 网格、克莱因蓝 IKB 主题、ASCII/WebGL 呼吸场、Motion One 动效与 `ESC` 缩略图索引；用**校验脚本**硬门禁拦截版式违规 | **A 组（O05）**：10 页全屏瑞士国际主义风格、满屏克莱因蓝+动态 ASCII 点阵封面、`S01–S22` 差异化版式、平滑横移+滚轮/触摸/`ESC` 4 列缩略图索引/`B` 静默模式。<br>**B 组**：8 页居中圆角卡片盒、深蓝渐变封面+4 个半透明指标框、`display:none` 瞬间切页、内页直接塞入静态 SVG 信息图 | [A 组](screenshots/kimi-diff/o05-slides.png) vs [B 组](screenshots/kimi-diff/m08b-slides.png) |

---

## 三、分形态深度拆解与模板原文举证

### 3.1 图文报告：`M08/report.html` vs `M08b/report.html`

#### 1. 到底多出了什么关键文件？
`M08` 相比 `M08b` 多出了完整的 `market-insight-report` Skill，核心是两份将“麦肯锡/贝恩式咨询白皮书”拆解为可执行条款的 **Markdown 印刷与叙事模板契约**：
- `skills/market-insight-report/references/style_contract.md`（194 行）：规定字体层级、深红/黑/白三色规范、封面上下 60%/40% 分区、三层页眉、目录圆点引导符、图表红黑编号及无竖线表格。
- `skills/market-insight-report/references/structure_contract.md`（225 行）：规定文档章节架构、摘要纯文字规则、以及**连续咨询散文写作契约**。

#### 2. 真实模板原文摘录（什么叫「Markdown 印刷与叙事模板契约」）

**摘录一（印刷视觉契约，来自 `market-insight-report/references/style_contract.md` 第 40–68 行 & 第 119–123 行）：**
> ```markdown
> ### 主色调
> - **深红色**（强调色）：`#CC0000` -- 章节标题、图表强调色、页眉文字、图表标签、表格高亮单元格
> - **黑色**（主要文字）：`#333333`
> - **白色**（背景）：`#FFFFFF`
>
> ### 页眉（所有内容页均有，封面、作者页和封底除外）
> 参考文件在目录页起的每个内容页上使用**三层页眉系统**：
> 1. **顶行**："[研究合作方] | [咨询公司]"（合作方名称）居中，**深红色**
> 2. 红色文字下方的**水平分割线**（细线，跨越页面大部分宽度）
> 3. **分割线下方**：报告副标题（如"[报告标题]"）居中，**黑色**
>
> ### 图表编号
> - 格式："图 X："——"图 X"部分使用**深红色**，描述使用**黑色**
> - 全文连续编号：图1、图2、图3...
> ```

**摘录二（咨询叙事契约，来自 `market-insight-report/references/structure_contract.md` 第 57–88 行）：**
> ```markdown
> **关键要求：报告正文必须以流畅的散文叙事形式呈现，不得使用项目符号列表、数据表格或带标签的板块（洞察/驱动因素/建议）。结构化分析框架指导思考过程，但在最终输出中必须不可见——读者看到的是精炼的咨询叙事，而非分析脚手架。**
>
> 每个分析段落遵循**"论断 → 证据 → 解读 → 启示"**的流程，以连续散文形式撰写：
> - **切勿孤立罗列数据**——每个数字都必须嵌入一个解释其意义的句子中
> - **行文中加粗关键数据**，**图表引用自然融入行文**（见图X）
> ```

#### 3. 对应到成片的肉眼与源码差异

| 维度 | A 组：`M08-kimi/report.html` | B 组：`M08b-kimi-data-viz-renderer/report.html` |
| :--- | :--- | :--- |
| **版面结构** | 960px 纸张阴影容器（`.page-sheet`），完整呈现 **深色主视觉封面 → 白底红字主标题 → 三层页眉 → 红色圆点目录 → 管理层摘要 → 4 大连续叙事章节 → 2026 路线图**。 | 1040px 浅灰底容器，顶部一个蓝色圆角渐变 Banner（`.report-hero`），下方直接平铺 6 张 KPI 卡片 + 分节白底圆角卡片，**无封面页、无目录、无三层页眉**。 |
| **配色体系** | 严格执行 `--red: #CC0000` + `--ink: #333333` + `--bg: #FFFFFF` 的咨询报告三色体系，克制且具权威感。 | 按模块轮换 `data-viz-gen` 内置色板（`corporate` 蓝、`ocean` 天蓝、`forest` 森林绿、`sunset` 橙红），整份报告出现 4 套色系，缺乏出版物统一感。 |
| **图表标题与来源** | 全部采用**结论先行式红黑编号标题**，如 `<span class="figure-num">图2：</span>Q4营收较Q1增长75.8%，下半年贡献全年56.15%业绩`，每张图底部统一标注 `资料来源：...`。 | 仅在章节右侧标技术标签（`原生模块：comparison · ocean 配色`），图表内部使用中性描述标题（如 `2025年各季度营收与毛利走势（单位：万元）`），无连续“图 X”编号体系。 |
| **表格样式** | 遵循 `style_contract.md`：红色 2px 顶线 + 浅灰水平线、无竖线、无斑马纹、高毛利单元格用红色粗体（`.highlight`）精准高亮。 | 通用网页圆角表格卡片，毛利率用青/蓝/红三色胶囊标签（`.badge hi/mid/lo`）装饰，偏向后台管理系统风格。 |
| **正文叙事** | 严格落实连续咨询散文（`.narrative`），加粗关键数字并自然嵌入“（见图2、图3）”交叉引用，段间有“进一步下钻”“与之形成鲜明对照的是”过渡句。 | 以 `.prose-card` 和带左彩条的 `.callout` 框（“增长亮点”“波动风险”）切碎呈现，信息可读但偏“模块说明文字”，缺少长篇报告的阅读流畅度。 |

**首屏实拍对比（1440×900）：**

| A 组（M08：咨询白皮书封面 + 三层页眉 + 圆点目录） | B 组（M08b：蓝顶 Banner + 原生 KPI 卡片流） |
| :---: | :---: |
| ![M08 图文报告首屏](screenshots/kimi-diff/m08-report.png) | ![M08b 图文报告首屏](screenshots/kimi-diff/m08b-report.png) |

---

### 3.2 数据看板：`M08/dashboard.html` vs `M08b/dashboard.html`

#### 1. 到底多出了什么关键文件？
`M08` 多出了 `theme-kit`（10 套预设主题规格文件）与 `ui-blueprint`（设计系统与组件规范提取模板）。在生成数据看板时，A 组显式加载了 `theme-kit/themes/ocean-depths.md`：

**真实主题规范摘录（`theme-kit/themes/ocean-depths.md` 第 5–11 行）：**
> ```markdown
> ## 配色方案
> - **深海藏蓝**: `#1a2332` — 主背景色
> - **青碧**: `#2d8b8b` — 强调色，用于高亮和重点标注
> - **浅海沫绿**: `#a8dadc` — 辅助强调色，用于浅色元素
> - **米白**: `#f1faee` — 文字与浅色背景
> ```

#### 2. 视觉、布局与交互差异对比
- **视觉与顶栏层次**：A 组将 `#1a2332` 深海藏蓝用于全宽沉稳顶栏 + `#2d8b8b` 青碧底边，KPI 卡片采用顶部 3px 细色条 + 极浅冰蓝背景 `#eef4fb`，整体呈现企业 BI 专业感；B 组无主题规范约束，采用默认浅灰底 `#f5f6fa` + `data-viz-gen` 高饱和紫粉 `vibrant` 配色（`#4361ee` 蓝 + `#f72585` 玫红），视觉偏消费级/演示级。
- **筛选器与 KPI 密度**：A 组提供 **6 维粘性筛选栏**（季度 / 月份 / 区域 / 板块 / 客户等级 / 客户属性，`position: sticky` 吸顶）与 **6 张 KPI 卡**（含平均客单价、平均折扣率及“较全司均值 pp 差值”）；B 组为 **5 维筛选**（缺月份筛选，非吸顶）+ **4 张 KPI 卡**。
- **图表深度与联动交互**：
  - A 组月度图升级为 **营收柱状 + 毛利率折线双轴图**，且实现了 **全图点击联动筛选**（点击月份柱、客户等级环/图例、业务板块条、区域条均可直接触发 `toggleFilter()` 交叉筛选），配合自定义悬浮 `#tooltip` 和明细表列头点击排序。
  - B 组月度图为分组双柱（营收+毛利），支持“按月份/按区域/按团队”3 个 Tab 切换，但**无图内点击联动筛选**；且页面下半部硬贴了一段由 `build_infographic.py` 生成的静态业务流转图（截图中可见“以下业务流转模块由 build_infographic.py 原生静态输出”），与上方交互区割裂。

**首屏实拍对比（1440×900）：**

| A 组（M08：Ocean Depths 深蓝顶栏 + 6 KPI + 双轴与联动） | B 组（M08b：浅灰底 + Vibrant 紫粉 + 4 KPI） |
| :---: | :---: |
| ![M08 数据看板首屏](screenshots/kimi-diff/m08-dashboard.png) | ![M08b 数据看板首屏](screenshots/kimi-diff/m08b-dashboard.png) |

---

### 3.3 数字大屏：`M08/cockpit.html` vs `M08b/cockpit.html`

#### 1. 到底多出了什么关键文件？
A 组在数字大屏场景调用了 `theme-kit/themes/tech-innovation.md` 与 `ui-blueprint` 的深色模式规范：

**真实主题规范摘录（`theme-kit/themes/tech-innovation.md` 第 5–11 行）：**
> ```markdown
> ## 配色方案
> - **电光蓝**: `#0066ff` — 鲜明的主强调色
> - **霓虹青**: `#00ffff` — 明亮的高亮色
> - **深灰**: `#1e1e1e` — 深色背景
> - **纯白**: `#ffffff` — 纯净的文字与对比色
> ```

#### 2. 视觉、布局与交互差异对比
- **全局色彩一致性（最直观差距）**：
  - A 组整屏严格锁定在 **电光蓝 `#0066ff` + 霓虹青 `#00ffff` + 深蓝黑径向渐变底** 体系内，卡片顶部配有青色装饰亮条（`.card::before`）与呼吸状态灯（`.pulse-dot`），所有 6 个图表模块视觉浑然一体。
  - B 组虽然外框手写了深蓝底 `#0a1426`，但内部模块直接嵌套了 `build_infographic.py` 不同调色板的原生输出——中左月度图用 **蓝青色**（`ocean`）、左下团队图用 **蓝紫+玫红**（`vibrant`）、中下板块环图用 **纯紫系**（`berry`），导致同一块大屏出现三套互不协调的配色，且环图中心数字被脚本 `_format_number` 强行缩写成 `96.9K Total`（需额外在标题括号里加注 `中心值 96.9K = 96,890.4万` 补救）。
- **空间网格与大屏交互**：
  - A 组采用经典大屏 **“顶栏 + 6 KPI 条 + 左中右三栏（1.05fr : 1.55fr : 1.1fr）+ 底栏”** 满屏布局，右上角提供 **全年总览 / Q1 / Q2 / Q3 / Q4 实时切换 Tab**，中间主图同样是营收柱+毛利率折线双轴，底部配有季度进度高亮卡。
  - B 组采用“4 KPI + 上二下三”两行拼贴布局，**无任何交互控件**，且 4 张 KPI 卡底部趋势文字偏小、左下团队分组柱图的 X 轴标签在 1440×900 视口下显得局促。

**首屏实拍对比（1440×900）：**

| A 组（M08：Tech Innovation 统一蓝青指挥舱 + 季度切换） | B 组（M08b：多套原生色板混杂 + 纯静态拼盘） |
| :---: | :---: |
| ![M08 数字大屏首屏](screenshots/kimi-diff/m08-cockpit.png) | ![M08b 数字大屏首屏](screenshots/kimi-diff/m08b-cockpit.png) |

---

### 3.4 幻灯片：`O05/slides.html`（原 `M08/slides.html`）vs `M08b/slides.html`

#### 1. 到底多出了什么关键文件？
幻灯片是 A/B 两组**代差最大**的形态。A 组拥有 `guizang-ppt-skill` 整套工程级资产：
- `assets/template-swiss.html`（**2,419 行**完整离线 HTML/CSS/JS 舞台母版，内置 Carbon 2x Grid 间距系统、IKB 克莱因蓝主题 Token、WebGL/ASCII 动态网格背景、Motion One 动效引擎与 `ESC` 缩略图总览视图）。
- `scripts/validate-swiss-deck.mjs`（**110 行**自动化质量门禁脚本，发版前自动拦截版式越界）。
- `references/layouts-swiss.md`、`themes-swiss.md`、`swiss-layout-lock.md`（锁定 `S01–S22` 22 套标准瑞士网格页面骨架）。

#### 2. 真实 HTML 舞台模板与自动化校验代码摘录

**摘录一（HTML 舞台、Carbon 网格 Token 与封面骨架，来自 `guizang-ppt-skill/assets/template-swiss.html` 第 15–55 行 & 第 1245–1266 行）：**
```html
<!-- CSS Design Tokens + 横向视口舞台 -->
<style>
  :root{
    --paper:#fafaf8;          /* 主底色: 高级灰白 */
    --ink:#0a0a0a;            /* 文字主色: 近黑 */
    --accent:#002FA7;         /* 高亮色: 克莱因蓝 IKB */
    --sp-3:8px; --sp-5:16px; --sp-6:24px; --sp-7:32px; --sp-10:64px; /* Carbon 2x Grid */
    --nav-safe-bottom:8vh;    /* 底部分页安全区 */
  }
  #deck{position:fixed;inset:0;width:10000vw;height:100vh;display:flex;flex-wrap:nowrap;
        transition:transform .9s cubic-bezier(.77,0,.175,1);z-index:10;will-change:transform}
  .slide{width:100vw;height:100vh;flex:0 0 100vw;padding:5.5vh 5vw 7vh 5vw;overflow:hidden}
</style>

<!-- 封面母版：满屏 IKB 克莱因蓝 + ASCII 动态呼吸场 + 双约束大标题 -->
<section class="slide accent" data-animate="hero">
  <div class="canvas-card">
    <canvas class="ascii-bg" aria-hidden="true"></canvas>
    <div class="chrome-min">
      <div class="l">[必填] Deck 标题 · Issue/Field Note 编号</div>
      <div class="r">SS · 25.05.10 · 01 / NN</div>
    </div>
    <div style="flex:1;padding:0;display:grid;grid-template-rows:auto 1fr auto;gap:2.6vh">
      <div data-anim="kicker" class="t-meta">[必填] 章节英文 / Section En</div>
      <h1 data-anim="title" style="font-weight:200;font-size:min(11.6vw,19vh);color:#fff">
        [必填] 中文主标题
      </h1>
      ...
    </div>
  </div>
</section>
```

**摘录二（自动化版式门禁校验脚本，来自 `guizang-ppt-skill/scripts/validate-swiss-deck.mjs` 第 30–61 行）：**
```javascript
slides.forEach((slide) => {
  const layout = slide.tag.match(/\bdata-layout="([^"]+)"/)?.[1];
  if (!layout || !allowedLayouts.has(layout)) {
    errors.push(`Slide ${slide.idx}: data-layout="${layout}" is not registered in swiss-layout-lock.md.`);
  }
  const isStatement = layout === 'S03' || layout === 'S09' || layout === 'S10'
    || layout === 'SWISS-COVER-ASCII' || layout === 'SWISS-CLOSING-ASCII';
  const topChunk = slide.html.slice(0, 1800);
  if (!isStatement && /text-align\s*:\s*center/i.test(topChunk)) {
    errors.push(`Slide ${slide.idx}: top title area contains text-align:center. Swiss body titles should stay left aligned.`);
  }
  if (/<svg\b[\s\S]*?<text\b/i.test(slide.html)) {
    errors.push(`Slide ${slide.idx}: SVG contains visible <text>. Put labels in HTML grid/captions, keep SVG for geometry only.`);
  }
});
```

#### 3. 对应到成片的视觉与翻页体验差距

| 对比维度 | A 组：`O05-guizang-ppt-skill/slides.html`（即原 `M08/slides.html`） | B 组：`M08b-kimi-data-viz-renderer/slides.html` |
| :--- | :--- | :--- |
| **视觉美学与舞台感** | 全屏 100vw×100vh 无边框出血舞台；封面采用满屏 **克莱因蓝 `#002FA7` + 动态 ASCII 点阵呼吸场 + 极细字重超大标题（斜体强调“9.69亿”）**；10 页在 `accent / light / dark / grey` 间严格按节奏交替，调用 `SWISS-COVER-ASCII / S06 / S03 / S07 / S08 / S20 / S04 / S18 / S11 / SWISS-CLOSING-ASCII` 10 种无重复版式。 | 深灰背景 `#111827` 中央放一个 `max-width: 1280px` 圆角白/蓝卡片盒；封面为常规蓝渐变 + 4 个半透明圆角框；8 页结构高度雷同（顶部标签 + 标题 + 左蓝条 Takeaway + 中间塞一张 `build_infographic.py` 信息图），像“分页版网页报告”。 |
| **文字与图表协同** | 受 `validate-swiss-deck.mjs` 约束，SVG 仅负责几何图形，数据标签全部由 HTML 网格承载，字号清晰锐利，绝不因缩放发糊或重叠。 | 直接内联 `build_infographic.py` 生成的固定 viewBox SVG（内含小号 `<text>`），缩放后字体比例与正文脱节。 |
| **翻页与演讲交互** | 支持 **平滑横向滑动转场**（`cubic-bezier(.77,0,.175,1)`）、键盘方向键/空格/Home/End、**鼠标滚轮累加翻页**、**移动端触摸左右滑动**、**`ESC` 四列缩略图全局索引视图**、**`B` 键低功耗静默模式**、URL 参数 `?slide=N` 直达及 Motion One 逐元素入场动效。 | 仅支持 `display:none / flex` 瞬间切换（无过渡动画），交互限于底部“上一页/下一页/圆点”按钮和基础方向键，**无滚轮翻页、无缩略图总览、无入场动效**。 |

**首屏实拍对比（1440×900）：**

| A 组（O05：满屏克莱因蓝 + ASCII 动态点阵 + 瑞士极简排版） | B 组（M08b：圆角渐变卡片盒 + 4 格指标 + 底部翻页条） |
| :---: | :---: |
| ![O05 幻灯片首屏](screenshots/kimi-diff/o05-slides.png) | ![M08b 幻灯片首屏](screenshots/kimi-diff/m08b-slides.png) |

---

## 四、对产品化落地的管理层建议

1. **“单图工具脚本”只解决数据画对，不解决交付级质感**：`M08` 与 `M08b` 共用完全相同的 `build_infographic.py`，证明高水准分析交付物的瓶颈不在图表绘制算法，而在**版面母版、视觉色板、叙事契约与质量门禁**。
2. **三类模板资产的投入产出比（ROI）清晰分层**：
   - **代码级舞台母版 + Lint 校验脚本**（如 `template-swiss.html` + `validate-swiss-deck.mjs`）：确定性最高，能将幻灯片直接拉升至出版/路演级，最值得优先沉淀。
   - **Markdown 印刷与叙事契约**（如 `style_contract.md` + `structure_contract.md`）：零代码成本即可把“网页卡片拼贴”升级为“麦肯锡式咨询报告”。
   - **轻量主题色板规范**（如 `theme-kit/*.md`）：仅 20 行规格就能彻底消除看板和大屏中的多图撞色问题，性价比极高。
3. **建议的官方架构方向**：底层保留统一、离线、确定性的可视化渲染内核，上层按“图文报告 / 数据看板 / 数字大屏 / 幻灯片”四形态分别挂载**官方母版 + 主题 Token + 自动化验收脚本**，实现“数据零幻觉”与“视觉高下限”的双重保障。

---

## 五、附录：8 张首屏高清截图清单（1440×900）

所有截图均由无头 Chrome（`1440×900`，隐藏滚动条，离线直接渲染 `file://`）采集并逐一肉眼核验：

| 形态 | 组别 | 相对路径（相对于本报告） | 绝对路径 |
| :--- | :--- | :--- | :--- |
| 图文报告 | A 组（M08） | `screenshots/kimi-diff/m08-report.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/m08-report.png` |
| 图文报告 | B 组（M08b） | `screenshots/kimi-diff/m08b-report.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/m08b-report.png` |
| 数据看板 | A 组（M08） | `screenshots/kimi-diff/m08-dashboard.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/m08-dashboard.png` |
| 数据看板 | B 组（M08b） | `screenshots/kimi-diff/m08b-dashboard.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/m08b-dashboard.png` |
| 数字大屏 | A 组（M08） | `screenshots/kimi-diff/m08-cockpit.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/m08-cockpit.png` |
| 数字大屏 | B 组（M08b） | `screenshots/kimi-diff/m08b-cockpit.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/m08b-cockpit.png` |
| 幻灯片 | A 组（O05） | `screenshots/kimi-diff/o05-slides.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/o05-slides.png` |
| 幻灯片 | B 组（M08b） | `screenshots/kimi-diff/m08b-slides.png` | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage4-ablation-experiments/screenshots/kimi-diff/m08b-slides.png` |
