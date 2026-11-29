<h1 align="center">Guided Reading Companion · 引领式阅读</h1>

<p align="center"><strong>Read with purpose. Turn knowledge into action.</strong></p>

<p align="center">Start with a real-world problem. Read the passages that matter. Turn what you learn into a plan that is truly your own.</p>

<p align="center">
  <img src="assets/hero-concept.svg" alt="Guided Reading Companion — product concept hero" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Stage-Product%20Concept-a65a40?style=flat-square" alt="Product concept">
  <img src="https://img.shields.io/badge/Scope-MVP%20Design-5f7c83?style=flat-square" alt="MVP design">
  <img src="https://img.shields.io/badge/Language-English%20%7C%20简体中文-8b8173?style=flat-square" alt="English and Simplified Chinese">
  <img src="https://img.shields.io/badge/Content-CC%20BY%204.0-blue.svg" alt="CC BY 4.0 content license">
</p>

<p align="center">
  <a href="#english">English</a> · <a href="#简体中文">简体中文</a> · <a href="README.zh-CN.md">完整中文版 README</a> · <a href="docs/PRODUCT-WALKTHROUGH.md">Visual Product Walkthrough</a>
</p>

---


## Interactive demo

A standalone four-stage interactive prototype using original sample reading material; no live AI or file ingestion.

[**Live Demo**](https://rizetngan.github.io/guided-reading-companion/) · [Demo source](demo/index.html) · [Pages deployment status](https://github.com/rizetngan/guided-reading-companion/actions/workflows/demo-pages.yml)

To try locally, download the repository and open `demo/index.html` in a modern browser. The demo is published through GitHub Pages using GitHub Actions.


## English

### A different way to read

Most reading tools help people consume more content. Most AI assistants give people answers directly.

**Guided Reading Companion starts somewhere else: with a problem the reader is actually trying to solve.**

It helps readers find relevant passages in books they already have, engage with the original text, think through their own response, and shape what they learn into a practical action plan.

It is not another generic book summary. The reader's context, judgment, and decisions stay at the center.

### The experience, in four stages

![Four-stage journey: Problem, Reading, Thinking, Action](assets/reading-journey.svg)

| Stage | Experience |
|---|---|
| **01 · Problem** | Start with a real situation, not an undefined reading goal. |
| **02 · Reading** | Find and read the original passages that matter. |
| **03 · Thinking** | Form an initial view, reflect, and adapt the book's method to the situation. |
| **04 · Action** | Leave with a personalized plan grounded in the reader's own thinking and source passages. |

### Explore the concept UI

The following visuals are **concept illustrations** of the intended experience. They are not screenshots of a functioning product.

#### 01 — Start with the situation

Describe what is happening, choose a relevant scenario, and set the time available for reading.

![Problem entry concept UI](assets/concept-problem-entry.svg)

#### 02 — Read the original text with guidance

Keep the book at the center. Contextual prompts and source notes support the reader without taking over the reading experience.

![Guided reading concept UI](assets/concept-guided-reading.svg)

#### 03 — Think before you act

Invite the reader to express an initial approach, consider a focused question, and revise their thinking with help from the source method. This is reflection, not a quiz.

![Reflection concept UI](assets/concept-reflection.svg)

#### 04 — Turn insight into an action plan

Bring the reader's decisions together with conversation goals, useful language, possible responses, supporting passages, and a reusable method.

![Action plan concept UI](assets/concept-action-plan.svg)

### Product principles

- **Original text first** — the book remains the primary source.
- **Problem before content** — the reading route starts from the reader's situation.
- **Guidance, not interruption** — AI support is contextual and available by choice.
- **Thinking before answering** — the reader's own judgment is part of the process.
- **Knowledge into action** — the outcome is a next step the reader can use.
- **Reader control** — prompts can be skipped; the reader can move at their own pace.

### Initial MVP direction

| Area | Direction |
|---|---|
| Initial audience | People navigating workplace and management challenges |
| First use case | Preparing for a difficult workplace conversation |
| Book input | Reader-provided EPUB and text-based PDF |
| Platform direction | Web / PWA |
| Intended outcome | A personalized action plan connected to the original passages |

These are product directions for the planned MVP, not claims about currently implemented software.

### Explore the project

| Document | Description |
|---|---|
| [Product walkthrough](docs/PRODUCT-WALKTHROUGH.md) | Illustrated, four-stage explanation of the intended experience |
| [Product overview](docs/product-requirements.md) | Public product vision, audience, scope, and MVP boundaries |
| [User flow](docs/user-flow.md) | End-to-end journey and key interaction states |
| [Design principles](docs/design-principles.md) | The relationship between the reader, source text, and AI guidance |

### Installation and usage

**There is no application to install or launch in this repository yet.**

This is a public product-design project containing documentation and concept illustrations. It does not currently include an executable application, package, hosted demo, or production API.

To explore the project:

1. Start with the four-stage overview above.
2. Open the [visual product walkthrough](docs/PRODUCT-WALKTHROUGH.md) to inspect each concept screen.
3. Read the product overview, user flow, and design principles for the intended MVP behavior.

### Project status

| Included | Not included |
|---|---|
| Product positioning and MVP direction | Production application code |
| Public product and interaction documentation | Installable build or hosted service |
| Four concept UI illustrations and a journey diagram | Real product screenshots or hands-on software acceptance |
| Intended user flow and design principles | Production authentication, payment, or AI service |

### Privacy direction

The product direction prioritizes reader-controlled book input, minimal retention, purpose-limited processing, and user control over personal material. These are design principles for future implementation, not claims that a production privacy system is already in place.

### Repository scope

This repository is a **public product-design showcase**, not an open-source software release. It shares the product vision, intended experience, and MVP direction.

---

## 简体中文

### 重新理解阅读：从问题出发，让知识真正产生行动

大多数阅读工具帮助用户消费更多内容，大多数 AI 助手则直接给出答案。

**引领式阅读从用户正在面对的真实问题出发。**

它帮助用户从自己已有的书籍中找到相关原文，围绕原文进行阅读与思考，再把书中的方法结合个人处境，整理成真正可执行的行动方案。

它不是又一个泛泛的全书摘要工具。用户自己的情境、判断和选择始终是整个过程的中心。

### 四个阶段，完成一次有目的的阅读

![引领式阅读四阶段中文产品流程](assets/reading-journey-zh.svg)

| 阶段 | 体验 |
|---|---|
| **01 · 问题** | 从正在发生的真实情境开始，而不是先设定一个模糊的阅读目标。 |
| **02 · 阅读** | 找到与当前问题真正相关的原文，并回到书籍本身。 |
| **03 · 思考** | 先形成自己的初步判断，再借助书中的方法反思和调整。 |
| **04 · 行动** | 将个人思考与原文依据整合为一份可执行的行动方案。 |

### 产品界面概念图

以下均为**产品概念界面图**，用于表达预期交互与信息结构，不是真实软件截图，也不代表相关功能已经实现。

#### 01 — 从真实问题开始

描述正在发生的事情，选择相关场景，并确定可用于阅读的时间。

![问题输入概念界面](assets/concept-problem-entry.svg)

#### 02 — 围绕原文展开引导式阅读

让书籍原文始终处于核心位置。情境提示和来源注释只在需要时提供帮助，不接管阅读过程。

![引领式阅读中文阅读界面概念图](assets/concept-guided-reading-zh.svg)

#### 03 — 先思考，再行动

先表达自己的初步想法，再通过聚焦问题和书中的方法调整判断。这是思考过程，不是知识测验。

![独立思考概念界面](assets/concept-reflection.svg)

#### 04 — 把理解转化为行动方案

将用户自己的判断整理为沟通目标、表达方式、可能回应、原文依据和可复用的方法卡。

![行动方案概念界面](assets/concept-action-plan.svg)

### 产品设计原则

- **原文优先：** 书籍是核心依据，摘要和 AI 解释不能替代原文。
- **问题先于内容：** 从用户的实际处境决定阅读起点。
- **引导而非打断：** AI 提示轻量、贴合上下文，并由用户主动选择。
- **先思考再回答：** 用户自己的判断也是阅读成果的一部分。
- **让知识产生行动：** 最终交付应当是适合当前处境的下一步。
- **由用户掌控节奏：** 提示可以跳过，阅读不应变成强制闯关。

### 首期 MVP 方向

| 维度 | 规划方向 |
|---|---|
| 初始用户 | 面临职场沟通与管理问题的人群 |
| 首个场景 | 准备一次有难度的职场沟通 |
| 书籍输入 | 用户提供的 EPUB、文本型 PDF |
| 平台方向 | Web / PWA |
| 预期结果 | 一份与原文依据关联的个性化行动方案 |

以上属于规划中的产品方向，不代表当前已有可运行的软件实现。

### 项目文档

| 文档 | 内容 |
|---|---|
| [中文 README](README.zh-CN.md) | 独立的中文项目首页与产品介绍 |
| [中文产品图文说明](docs/PRODUCT-WALKTHROUGH.zh-CN.md) | 中文阅读界面与四阶段体验拆解 |
| [双语产品图文说明](docs/PRODUCT-WALKTHROUGH.md) | 按四个阶段展示完整产品体验 |
| [产品概览](docs/product-requirements.md) | 产品愿景、目标用户、范围与 MVP 边界 |
| [用户流程](docs/user-flow.md) | 从问题输入到行动方案的完整流程 |
| [设计原则](docs/design-principles.md) | 用户、原文与 AI 引导之间的关系 |

### 安装与使用

**当前仓库尚未包含可安装或启动的应用程序。**

这是一个公开的产品设计项目，目前提供产品文档和界面概念图，不包含可执行应用、安装包、在线演示服务或生产 API。

建议按以下顺序了解项目：

1. 先看上方四阶段产品流程。
2. 阅读[产品图文说明](docs/PRODUCT-WALKTHROUGH.md)，逐一了解四个界面。
3. 再阅读产品概览、用户流程与设计原则，理解完整 MVP 方向。

### 当前项目状态

| 已包含 | 尚未包含 |
|---|---|
| 产品定位与 MVP 方向 | 正式软件应用代码 |
| 公开产品与交互文档 | 可安装版本或线上服务 |
| 中英文界面概念图与双语流程图 | 真实软件截图或实机软件验收 |
| 预期用户流程与设计原则 | 正式用户认证、支付或 AI 服务 |

### 隐私设计方向

产品规划优先考虑由用户控制书籍输入、尽量减少内容留存、限制数据处理用途，并让用户掌控个人资料。这些是未来实现时应遵循的设计原则，并非当前已经部署的生产级隐私系统。

### 仓库定位

本仓库是一个**公开的产品设计展示项目**，不是开源软件发行版。它展示产品愿景、预期体验与 MVP 方向。

---

<p align="center"><strong>Guided Reading Companion · 引领式阅读</strong></p>
<p align="center"><em>Read with purpose. Turn knowledge into action.</em></p>


## Content license

Original README and documentation text are licensed under [CC BY 4.0](CONTENT-LICENSE). Product concept illustrations, UI artwork, logos, brand identifiers and other original visual assets are excluded and reserved; see [ASSET-RIGHTS.md](ASSET-RIGHTS.md).

The CC BY 4.0 grant applies from this revision forward; earlier tags or archived copies are not retroactively relicensed.
