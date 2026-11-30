# O04 · `zarazhangrui/frontend-slides` 实测包信息与验收记录

## 1. 仓库来源与版本

- **GitHub 仓库**：`https://github.com/zarazhangrui/frontend-slides`
- **克隆 Commit SHA**：`9906a34d640d2111f724544cbc50f7f130569ae1`
- **依赖情况**：零构建依赖（单文件纯原生 HTML/CSS/JS；可选脚本 `scripts/extract-pptx.py` 与 `scripts/export-pdf.sh` 仅在 PPTX 转换或 PDF 导出时使用，本次未触发）

## 2. 技能包完整目录结构

```text
frontend-slides/
├── SKILL.md                          # 核心工作流（Phase 0–6、Fixed 16:9 Stage 铁律、密度与视觉规范）
├── STYLE_PRESETS.md                  # 12 套精选内置视觉预设（Dark / Light / Specialty）
├── viewport-base.css                 # 强制完整内联的 1920×1080 固定舞台 CSS 底座与打印分页规则
├── html-template.md                  # SlidePresentation 控制器架构与 JS 延时悬停内联编辑规范
├── animation-patterns.md             # 动效情绪对照表与 stagger reveal CSS/JS 模式
├── bold-template-pack/
│   ├── README.md                     # Bold 模板包按需渐进加载契约
│   ├── selection-index.json          # 34 套高端模板元数据索引（mood/tone/formality/density/scheme）
│   ├── deck-stage.js                 # 可复用 <deck-stage> Web Component 舞台引擎参考
│   └── templates/<slug>/             # 34 个风格子目录（各含 preview.md + design.md）
│       └── signal/                   # 本次命中：高正式度管理层汇报风格 Signal
├── scripts/
│   ├── deploy.sh                     # Vercel 一键部署脚本
│   ├── export-pdf.sh                 # Playwright 无头截图合成 PDF 脚本
│   └── extract-pptx.py               # python-pptx 解析脚本
└── plugins/frontend-slides/          # Claude Code 插件清单
```

## 3. 本次实际调用的预设风格、模板与规范

- **选用模板**：`bold-template-pack/templates/signal/`（**Signal** — Literary Editorial / Executive Briefing）
  - **命中依据**：在 `selection-index.json` 中 `formality: high`、`density: high`、`scheme: mixed`，官方定位为 *investor decks, board presentations, consulting deliverables*，且 `design.md` 内置完整中文 CJK 排版适配指南（`CJK & International Content`）。
  - **视觉体系**：深海军蓝（`#1C2644` + 80px 3% 白色隐形网格指纹 `::before`）与暖米白纸面（`#F0ECE3`）交替切换；唯一强调色为古董金（`#C8A870`），严格限定于 36px 装饰短线、标题金色 `<em>` 强调（中文不强行斜体）、衬线大数字、单宽 Kicker 与金色破折号（`—`）列表标记；全篇 Flat + 1px Hairline（`#2E3D5C` / `#CAC4B4`），零阴影、零圆角卡片。
- **架构底座**：
  - 完整内联 `viewport-base.css` 全部规则，锁定 `1920×1080` 固定 16:9 舞台并通过 `SlidePresentation.setupStageScale()` 整体等比缩放（`translate + scale`），在任意分辨率下不重排内容。
  - 严格遵循 `html-template.md` 规范：`.slide.active/.visible` 显隐切换、`prefers-reduced-motion` 支持、底部舞台外导航栏（进度条 + 页码 + 按钮）、以及 JS 400ms 宽限期悬停触发的在线文本编辑模式（`E` 键或左上角热区触发，`localStorage` 自动保存）。
  - 遵循本次横向评测纯离线要求：移除外部 Google Fonts / CDN 链接，采用本地高质量衬线/无衬线/等宽中英混排字体栈，所有 7 幅经营数据图表均以原生内联 SVG 精确绘制（`0` 外部网络请求）。
- **数据源与计算校验**：基于 `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/data/sales-order-details.csv`（1,500 笔订单）使用 Python 精确聚合全部营收、毛利、加权毛利率、月/季趋势、6 板块、5 区域、7 团队、45 销售、7 行业、A/B/C 分级、新老客、折扣档位与付款方式指标。

## 4. 产物核心指标

| 指标 | 数值 / 说明 |
| --- | --- |
| 产物路径 | `/cursor/stores/bc-fe6649e2-4d78-4709-9cd5-f987582a2390/docs/stage3-tier1-batch/O04-frontend-slides/slides.html` |
| 文件大小 | `131,902` 字节（约 `128.8 KB`，2,602 行，纯单文件零外链） |
| 幻灯片页数 | **12 页**（1 封面 + 10 核心发现页 + 1 结语页，每页聚焦单一核心发现） |
| 内联数据图表 | 7 幅原生 SVG 图表（月度营收+毛利率双轴复合图、6 板块营收/毛利双条对比图、5 区域环形图、7 团队人效横向条形图、Top 8 销售排行图、7 行业营收+单均/毛利图、折扣区间营收 vs 单均额分组柱图）+ Signal 金字塔分层带 + 4 柱行动路线图 |
| 交互特性 | 键盘翻页（`←`/`→`/`Space`/`PgUp`/`PgDn`/`Home`/`End`/`R`/`1–9`）、鼠标滚轮防抖翻页、触摸滑动、底部按钮与进度条、URL Hash 同步、在线文本编辑模式（`E` 键 / 左上角热区 + `localStorage` 持久化）、`@media print` 一页一帧打印 |

## 5. 无头 Chrome (`file://`) QA 实测结果

测试方式：通过 `/usr/local/bin/google-chrome --headless=new` + Chrome DevTools Protocol (CDP) 直接加载 `file:///.../slides.html`，逐页模拟键盘 `ArrowRight` 翻页、点击 `#btnPrev` 与按 `R` 返回首页，校验控制台/异常/网络请求、容器溢出、元素越界裁切及面板重叠，并对全部 12 页截图目视复核。

| 视口分辨率 | 舞台缩放尺寸 | 通过页数 | Console Error | Page Error | 外部请求数 | 溢出 / 裁切 / 重叠 | 交互与进度指示 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `1440 × 900` | `1440 × 810` (16:9) | **12 / 12 PASS** | `0` | `0` | `0` | `0 / 0 / 0` | 键盘/按钮/进度条/Reset 全部正常 |
| `1280 × 720` | `1280 × 720` (16:9) | **12 / 12 PASS** | `0` | `0` | `0` | `0 / 0 / 0` | 键盘/按钮/进度条/Reset 全部正常 |

**目视复核与迭代**：首轮截图检查发现第 3 页月度复合图 `6月` 柱顶标签与毛利率折线略有贴近、第 11 页 4 栏卡片垂直留白偏散，随即优化为柱内顶部高对比数值标签并微调折线纵轴区间与第 11 页卡片对齐高度，二轮回归在双分辨率下全部 `12/12 PASS`。
