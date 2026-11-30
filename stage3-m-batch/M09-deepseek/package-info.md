# M09（DeepSeek）包核验与产物说明

## 1. 候选仓库对比与选型结论

围绕 DeepSeek / DeepSeek Harness (`dsh`) 生态，检索核实了官方组织 `deepseek-ai` 及社区数据分析/可视化插件仓库（核验时间：2026-11-25）：

| 仓库 | Stars | 最新 Commit SHA | 定位与评估结论 |
|---|---:|---|---|
| **`hherosoul/dsh-smart-charts`**（**最终选用**） | 21 | `0595787f346e53c81d617ce3f86888ebbd58b5d8` | DeepSeek Harness 的 Smart Charts Skill 插件（v8.4.0），直接面向本地 CSV/Excel/JSON 生成**完全离线交互式 ECharts HTML**；包含完整 `SKILL.md`、`REFERENCE.md`、Python CLI/沙箱引擎、32 类图表渲染器、3 套主题（`default`/`classic`/`dark`）及离线 ECharts/GeoJSON 资产，最适合本次离线 HTML 基准测试。 |
| `omdsh-dev/dsh-data-agent` | 227 | `6a649fe930aeab4247d3e8b936b6bf393aa71e8c` | 面向数据库直连（Text-to-SQL）的 DSH 插件，强依赖 DSH 宿主运行时与前端 React Workbench 组件，非面向本地 CSV 生成独立离线 HTML 的独立 Skill/CLI 包。 |
| `Leon-S-7211/insight-charts` | 4 | `7297e90226874935b670dce66fdc25d90d88d565` | 基于 matplotlib 输出静态 PNG 研报图的 Skill，不支持交互式 HTML 渲染。 |
| `deepseek-ai/*`（官方组织） | — | — | `deepseek-ai/deepseek-harness` 为框架本体，官方账号下暂无专门发布的数据分析与 HTML 可视化官方 Skill 仓库。 |

- **最终选用仓库 URL**：`https://github.com/hherosoul/dsh-smart-charts`
- **Star 数**：21
- **Commit SHA**：`0595787f346e53c81d617ce3f86888ebbd58b5d8`
- **Skill 版本**：`8.4.0`

---

## 2. `package/` 安装文件清单

完整保留了仓库源码、Skill 规范、Python CLI/渲染引擎及离线资产（已排除 `.git` 与 `node_modules`），共 36 个文件，核心目录结构如下：

- **Skill 与文档**：
  - `package/skills/smart-charts/SKILL.md`
  - `package/skills/smart-charts/references/REFERENCE.md`
  - `package/skills/smart-charts/requirements.txt`
  - `package/README.md`、`package/CHANGELOG.md`、`package/LICENSE`、`package/package.json`、`package/pnpm-lock.yaml`、`package/cordis.patch.yml`、`package/tsconfig.json`、`package/src/index.ts`、`package/screenshots.json`、`package/assets/charts.png`、`package/examples/README.md`、`package/examples/sales_data.csv`
- **Python CLI 与核心脚本**（`package/skills/smart-charts/scripts/`）：
  - `cli.py`、`data_parser.py`、`data_transformer.py`、`profile.py`、`chart_generator.py`、`renderers.py`、`template.py`、`themes.py`、`plot_stats.py`、`stats_kernels.py`、`texts.py`、`exceptions.py`、`regression_check.py`、`_bootstrap.py`、`__init__.py`
- **离线渲染资产**（`package/skills/smart-charts/assets/`）：
  - `echarts.min.js`（ECharts 5.4.4）
  - `echarts-liquidfill.min.js`
  - `echarts-wordcloud.min.js`
  - `china.json`（中国省级 GeoJSON）
  - `world.json`（世界国家级 GeoJSON）

---

## 3. 真实调用记录与 4 份 HTML 产物映射

### 3.1 环境自检与数据画像（真实 CLI 运行）
1. **环境自检**：运行 `python3 package/skills/smart-charts/scripts/cli.py --doctor`，返回 `ok: true`（Python 3.12.3、pandas 3.1.1、numpy 2.5.5、openpyxl 3.1.5、xlrd 2.0.2，5 项离线资产全绿）。
2. **数据画像**：运行 `python3 package/skills/smart-charts/scripts/cli.py sales-order-details.csv --profile`，确认 1,500 行 × 21 列、唯一键 `订单编号`、`row_quality` 零异常行，并检出关键信号：`关联` 列缺失率 99.9%（1,499/1,500 缺失，单值 `E1042`）、`销售额_万元` 与 `毛利_万元` 强正相关（r=0.9709）、`Q4` 集中度突出等。
3. **批量原生出图**：运行 `cli.py --charts-file` + 沙箱 `--transform-code` + `--annotation`，分别以 `classic`、`dark`、`default` 三套原生主题批量生成 30 张单图 HTML（每套 10 张，覆盖 `combo`、`bar`、`stacked_bar`、`pie`、`gauge` 五类图型，成功率 30/30，`annotation_source: "user"`，零未聚合告警）。

### 3.2 4 份产物真实调用的包能力与边界说明

| 产物文件 | 对应形态 | 真实调用的包内能力 / 资产 / 主题 | 原生边界与落地方式 |
|---|---|---|---|
| `report.html` | 图文报告 | `cli.py --profile` + `cli.py --charts-file --theme classic` 生成的 7 张原生 ECharts `chartOption` 与 `--annotation` 事实解读、`themes.py` 的 `classic` 配色体系、离线 `echarts.min.js` | `dsh-smart-charts` 原生仅输出单图 HTML，`SKILL.md` 明确声明不产出多图叙事报告；本产物保留包内真实 CLI 生成的 7 张图表配置、解读卡片与 `classic` 视觉规范，外层编排为管理层年度经营复盘图文报告。 |
| `dashboard.html` | 数据看板 | `themes.py` 的 `default` 主题（Okabe-Ito 色觉安全色板）、`cli.py --theme default` 生成的基准 `combo`/`pie` 配置规范、离线 `echarts.min.js`、`template.py` 的 `spreadsheet` 表格样式规范 | `dsh-smart-charts` 原生仅支持静态单图输出，不支持多图跨维度联动筛选；本产物内嵌 1,500 笔完整订单数据，结合包内 `default` 主题与零基线规范实现季度/月份/区域/板块/客户等级/新老客 6 维实时联动筛选与分页明细表。 |
| `cockpit.html` | 数字大屏 / 驾驶舱 | `cli.py --charts-file --theme dark` 生成的 7 张原生深色图表配置（含 `combo`、`bar`、`gauge --target 100`）、`themes.py` 的 `dark` 深色令牌（`#16162a`/`#262640`/`#5B8FF9`/`#61DDAA`）、离线 `echarts.min.js` | `dsh-smart-charts` 无原生 16:9 多屏驾驶舱模板；本产物将包内 `dark` 主题 CLI 生成的 7 张图表装配至一屏无滚动溢出（1440×900 满屏自适应）的管理驾驶舱布局。 |
| `slides.html` | 幻灯片 | `cli.py --charts-file --theme classic` 生成的 7 张原生图表配置、`themes.py` 的 `classic` 配色体系、离线 `echarts.min.js` | `dsh-smart-charts` `SKILL.md` 明确不原生生成幻灯片；本产物按每页聚焦一个核心发现的原则，将 CLI 生成的 7 张图表嵌入 9 页 16:9 交互式 HTML 演示文稿（支持键盘方向键/空格翻页、圆点目录跳转与全屏演示）。 |

---

## 4. 无头 Chrome `file://` 离线 QA 验证结果

使用本机 `google-chrome --headless=new`（CDP 协议，1440×900 视口）通过 `file://` 离线加载全部 4 份 HTML：

| 文件名 | 文件大小 | 渲染 Canvas 数（非零尺寸） | 控制台报错 / JS 异常 | 交互与布局验证 |
|---|---:|---:|---:|---|
| `report.html` | 1.1 MB | 7 / 7 | 0 | 零白屏，7 张图表与事实解读完整渲染 |
| `dashboard.html` | 1.3 MB | 5 / 5 | 0 | 实测区域筛选 `全部(1,500笔) → 华东(909笔 / 59,972.4万)` 实时联动准确 |
| `cockpit.html` | 1.1 MB | 7 / 7 | 0 | `scrollHeight=900 == innerHeight=900`，一屏总览零溢出 |
| `slides.html` | 1.1 MB | 7 / 7 | 0 | 遍历全部 9 页，每页图表延迟初始化与切换渲染正常 |
