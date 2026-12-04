<h1 align="center">引导式阅读 · Guided Reading Companion</h1>

<p align="center"><strong>从自己的书籍出发，读出更深的理解。</strong></p>
<p align="center">原文优先 · 选择式引导 · 自主探索</p>

<p align="center">
  <img src="assets/hero-concept.svg" alt="引导式阅读产品主视觉" width="100%">
</p>

<p align="center">
  <a href="https://rizetngan.github.io/guided-reading-companion/"><strong>▶ 在线体验 · 中文 Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://rizetngan.github.io/guided-reading-companion/en.html"><strong>▶ Live Demo · English</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/PRODUCT-WALKTHROUGH.zh-CN.md">完整产品图文说明</a>
  &nbsp;·&nbsp;
  <a href="README.md">English README</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/体验方式-选择式引导阅读-965c43?style=flat-square" alt="选择式引导阅读">
  <img src="https://img.shields.io/badge/Demo-中英文双语-647467?style=flat-square" alt="中英文双语">
  <img src="https://img.shields.io/badge/部署-GitHub%20Pages-81766a?style=flat-square" alt="GitHub Pages">
</p>

---

## 产品定位

**引导式阅读是一款以用户自己的书籍为中心的交互式阅读工具。**

用户导入自己的书籍，围绕原文阅读。在关键段落，系统通过轻量选择题帮助用户理解观点、比较不同视角、联系具体情境，并决定接下来想探索什么。

产品的目标是帮助用户形成更深入的理解，而不是生成行动方案或任务清单。

## 一次完整阅读

![引导式阅读流程](assets/reading-journey-zh.svg)

| 环节 | 用户体验 |
|---|---|
| **01 · 我的书架** | 导入自己的 EPUB / 文本型 PDF，或继续上次阅读 |
| **02 · 选择方向** | 理解核心观点、深入概念或比较不同观点 |
| **03 · 阅读原文** | 阅读完整段落、章节上下文和重点内容 |
| **04 · 选择与探索** | 参与引导问题，获得解释并进入相关原文 |
| **05 · 阅读收获** | 回顾观点、摘录和阅读轨迹 |

## 阅读器体验

![选择式引导阅读界面](assets/concept-guided-reading-zh.svg)

**在线 Demo · 实际运行界面**

![桌面端真实阅读界面](assets/demo-reader-zh-folio.webp)

![移动端真实阅读界面](assets/demo-reader-mobile-zh-folio.webp)

- 书页固定不下滑，用底部按钮或键盘左右键翻页。
- 点原文旁的朱砂色加号打开导读，两轮选择、模拟推荐和结果在同一张暖纸弹窗内切换。
- 导读可收进手记，保留自然段位置；点手记里的出处即可回到原文。
- 段落探索、概念回声、章节思考、目录和阅读手记都在点击时打开。关闭或按 Esc 回到原来的书页。
- 每次只出现一个核心问题。
- 通过 2–4 个选项探索不同理解方向。
- 选择后提供与原文关联的解释和延伸阅读。
- 随时跳过、返回、修改选择或隐藏引导。

## 阅读收获

![阅读收获概念图](assets/concept-reading-insights.svg)

保存核心观点、探索过的视角、收藏的原文段落和本次阅读轨迹，并可导出 Markdown 阅读札记。

没有分数、排名、连续打卡、行动方案或生产力任务。

## 在线 Demo

当前 Demo 使用内置精选原创材料，包含：

- 1 本示例读物、3 个章节、9 个阅读片段。
- 3 种阅读方向。
- 4 类交互：理解选择、观点辨析、情境关联、延伸探索。
- 选项反馈和相关原文跳转。
- 章节导航、顺序阅读和自由阅读。
- 原文收藏、阅读轨迹和阅读收获。
- 中英文切换并保留当前阅读状态。
- Markdown 阅读札记导出。

Demo 不模拟书籍上传，不调用实时 AI，也不要求 API Key。

## 正式产品方向

正式产品以**用户自己的书籍**为主要内容来源：

- EPUB 导入与阅读。
- 文本型 PDF 导入与阅读。
- 个人书架和阅读位置记忆。
- 绑定原文位置的引导问题与相关段落。
- 用户自主控制的收藏、笔记、导出和删除。

扫描版 PDF/OCR、社交阅读、游戏化、跨书知识图谱和行动任务生成不属于首期 MVP。

## 本次更新：按需弹出的两轮导读

第一节的原文段落入口提供两轮探索。先选择阅读角度，再读对应导读和书中原文；读完再选下一条线索。AI 模拟推荐根据你的路线和阅读偏好调整建议，不调用在线服务，可以采纳或另选。支持改选、回到原文和续读，已经写下的手记和已完成路径独立保留。

## 本地运行

无需安装依赖或构建。克隆仓库后，用现代浏览器打开 `demo/index.html` 或 `demo/en.html`。本地调试建议通过任意静态文件服务器访问，以便共享 JS/CSS 资源正常加载。

## 项目文档

| 文档 | 内容 |
|---|---|
| [产品需求](docs/product-requirements.md) | 产品愿景、书籍输入、交互模型、范围和指标 |
| [用户流程](docs/user-flow.md) | 从个人书架到阅读收获的完整路径 |
| [设计原则](docs/design-principles.md) | 原文优先、选择式引导和用户掌控 |
| [中文产品图文说明](docs/PRODUCT-WALKTHROUGH.zh-CN.md) | 中文产品体验和交互拆解 |
| [英文产品图文说明](docs/PRODUCT-WALKTHROUGH.md) | English product walkthrough |
| [产品体验 V2 方案](docs/PRODUCT-EXPERIENCE-V2.md) | 正式产品和技术实现方向 |

## 当前状态

中英文 GitHub Pages Demo 已实现。EPUB/PDF 解析、持久化个人书架和实时 AI 引导仍属于正式产品后续开发，不代表当前 Demo 已具备这些能力。

## 内容与视觉授权

原创 README 和文档文字采用 [CC BY 4.0](CONTENT-LICENSE)。产品概念插画、UI 美术、标识、品牌元素及其他原创视觉资产不在该授权范围内，保留所有权利；详见 [ASSET-RIGHTS.md](ASSET-RIGHTS.md)。
