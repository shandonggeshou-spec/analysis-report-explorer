# 分析报告效果探索

对比不同工具生成的图文报告、数据看板、幻灯片和数字大屏，包含 18 组工具与参考案例、55 份离线产物。

## 最终版在线网址

### [点击打开完整工作台 →](https://shandonggeshou-spec.github.io/analysis-report-explorer/)

**https://shandonggeshou-spec.github.io/analysis-report-explorer/**

当前上线的是已恢复的原版页面。直接打开上面的网址即可浏览，无需下载仓库。

## 快速导航

| 入口 | 内容 |
| --- | --- |
| [总结](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=conclusions) | 各类产物的对比结论、效果示例与模板实验 |
| [产物总览](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=gallery) | 浏览全部报告、看板、幻灯片与数字大屏 |
| [单页精览](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=single&pkg=M01&type=report) | 查看单个产物，切换工具和展示形态 |
| [双栏同屏对比](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=compare) | 并排比较两个产物 |
| [三大流派全景](https://shandonggeshou-spec.github.io/analysis-report-explorer/#mode=panorama) | 了解不同工具的实现方式与特点 |

## 仓库目录

| 目录 | 用途 |
| --- | --- |
| [`site/`](site/) | 完整网站文件，首页为 `site/index.html` |
| [`docs/`](docs/) | 调研说明与资料目录 |
| [`.github/workflows/`](.github/workflows/) | GitHub Pages 自动发布配置 |

`site/` 内保留原有相对路径，包含首页、工具产物、参考案例、实验页面和图片资源。

## 补充资料

- [工具包与产物目录说明](docs/packages-directory-overview.md)
- [数字大屏国内需求与案例依据](docs/cockpit-domestic-demand-evidence.md)

## 更新与本地预览

网站从 `site/` 目录发布到 GitHub Pages；更新 `main` 分支后自动部署，在线网址保持不变。

本地预览时，在仓库目录运行 `python3 -m http.server 8000 --directory site`，然后访问 `http://localhost:8000/`。
