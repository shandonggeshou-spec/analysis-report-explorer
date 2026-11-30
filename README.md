# 分析报告效果探索｜四类产物对比分析

这是一个用于**对比分析图文报告、数据看板、幻灯片、数字大屏四类产物**的 HTML 工作台。项目搜集市面上主流 AI 产品、厂商插件、社区技能与商业 BI 的代表性能力和产物，将分散的案例放到同一个界面中，便于直接浏览、并排比较和归纳结论。

研究重点是：不同工具在四种形态下分别能做出什么效果，哪些设计和交互适合实际业务，以及模板、组件库、图表引擎和设计规范如何影响成品质量。通过这些对比，为分析报告产品的能力规划、模板建设与交付标准提供参考。

## 最终版在线网址

### [打开四类产物对比工作台 →](https://shandonggeshou-spec.github.io/analysis-report-explorer/)

**https://shandonggeshou-spec.github.io/analysis-report-explorer/**

直接打开即可查看完整工作台，无需下载仓库。

## 对比的四种产物形态

四种形态面向不同的使用场景，因此分别建立评价标准，关注各自应该解决的问题。

| 形态 | 使用场景与定位 | 重点观察 | 已收录产物 |
| --- | --- | --- | ---: |
| **图文报告** | 年度复盘、专项分析、书面汇报；用文字和图表讲清结论与依据 | 结论是否先行、叙事是否连贯、图表是否支撑论点、阅读与打印体验 | 14 份 |
| **数据看板** | 日常经营监控、自助看数、异常排查；支持多维探索 | 筛选与图表联动、下钻与明细、指标口径、信息密度及组件质感 | 15 份 |
| **幻灯片** | 管理层汇报、提案与演示；逐页传递核心发现 | 一页一论点、舞台比例、版式节奏、翻页交互与内容溢出 | 13 份 |
| **数字大屏** | 管理驾驶舱与现场监控；一屏呈现关键态势 | 一屏总览、指标层级、趋势与排行、配色一致性及不同屏幕下的布局 | 13 份 |

## 搜集的产品与能力范围

当前工作台包含 **18 组样本、55 份产物**。样本覆盖产品内置能力、厂商插件与开源技能、社区模板与专用引擎，以及商业 BI 参考案例。

| 样本来源 | 代表性产品或工具 | 在项目中的作用 |
| --- | --- | --- |
| **产品内置能力与产品直出** | Cursor Native Canvas、Anthropic ClaudeData、WorkBuddy 的 UI 设计师 / 数据分析专家 / PPT 专家 | 观察产品直接生成的效果，以及同一产品不同角色的表现差异 |
| **厂商插件与开源技能** | OpenAI data-analytics、Anthropic 前端构建与设计技能、ByteDance DeerFlow、Kimi data-viz-gen、Google data-agent-kit | 对比厂商提供的组件、运行时、生成脚本和规范对产物的影响 |
| **社区技能、模板与专用引擎** | 花叔 huashu-design、open-design、visual-explainer、frontend-slides、归藏 guizang-ppt-skill、Kimi 社区镜像、DeepSeek 生态 dsh-smart-charts | 观察设计样张、整页模板、图解编译器和专用幻灯片引擎的效果 |
| **成熟商业 BI 参考** | Power BI 看板案例，包含 Zebra BI、Microsoft Learn Contoso、Numerro 的截图 | 对照成熟看板的布局、图表表达与组件质感 |

“18 组”按工作台中的样本分组统计，包含同一产品的不同角色或能力组合。55 份产物中既有生成页面，也有截图展示类参考；部分样本只覆盖其适用的形态。每组样本的来源、版本、覆盖范围和实现说明可在工作台中查看。

## 对比分析的方法

1. **围绕共同的业务问题组织样本。** 生成任务以 2025 年销售订单和年度经营复盘为背景，分别提出图文报告、交互看板、汇报幻灯片和管理驾驶舱的任务要求。商业 BI 截图用于视觉参照。
2. **从成品效果检查实际能力。** 结合页面预览与技术档案，观察信息结构、视觉表达、图表质量、交互完整性、布局适配和可运行性，并记录评级、维度标签与备注。
3. **结合实现方式解释差异。** 将开放技能与工具按“组件与运行时底座”“模板样张与专用引擎”“纯规则与知识库”三个方向归纳，再通过模板及设计规范的消融实验，观察关键资产对成品的影响。

工作台的“总结”页将这些观察汇总为四类形态的好坏标准、代表性效果示例和产品建设建议；“详情档案”提供来源、模板、主题、脚本、图表引擎、交互与校验记录，帮助理解效果背后的原因。

工作台预置了 **31 份产物的评级**，其余样本可继续补充评价。结论对应已收集的具体版本与样本；截图参考用于评价视觉表现，交互能力需以可运行页面为依据。

## 如何使用工作台

建议先看“总结”了解对比标准，再到“产物总览”浏览样本，最后用“单页精览”或“双栏同屏对比”查看细节。

| 入口 | 用法 |
| --- | --- |
| [总结](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=conclusions) | 查看四类形态的评价标准、效果示例、消融实验与建设建议 |
| [产物总览](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=gallery) | 按工具和形态浏览样本，筛选评级、添加标签与备注 |
| [单页精览](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=single&pkg=M01&type=report) | 查看单个产物的完整页面，切换工具与形态，展开详情档案 |
| [双栏同屏对比](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=compare) | 并排比较不同工具的同类产物，或同一工具的不同形态 |
| [三大流派全景](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=panorama) | 查看开放技能与工具的能力组成、实现方式与适用范围 |

## 仓库文件与补充资料

| 位置 | 内容 |
| --- | --- |
| [`site/`](site/) | 网站首页 `index.html`、各工具产物、参考案例、实验页面与图片资源 |
| [`docs/`](docs/) | 调研说明与资料索引 |
| [`.github/workflows/`](.github/workflows/) | GitHub Pages 自动发布配置 |
| `README.md` | 项目目的、对比范围、分析方法与访问入口 |

补充阅读：[工具包、能力资产与模板目录说明](docs/packages-directory-overview.md) · [数字大屏的国内需求与案例依据](docs/cockpit-domestic-demand-evidence.md)。

网站从 `site/` 发布，更新 `main` 分支后自动部署。需要本地预览时，在仓库目录运行 `python3 -m http.server 8000 --directory site`，然后访问 `http://localhost:8000/`。
