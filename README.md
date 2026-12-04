<h1 align="center">Guided Reading Companion · 引导式阅读</h1>

<p align="center"><strong>Read your own books. Discover more within.</strong></p>
<p align="center">Original text first · Contextual choices · A deeper understanding</p>

<p align="center">
  <img src="assets/hero-concept.svg" alt="Guided Reading Companion — book-first reading experience" width="100%">
</p>

<p align="center">
  <a href="https://rizetngan.github.io/guided-reading-companion/en.html"><strong>▶ Live Demo · English</strong></a>
  &nbsp;·&nbsp;
  <a href="https://rizetngan.github.io/guided-reading-companion/"><strong>▶ 在线体验 · 中文</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/PRODUCT-WALKTHROUGH.md">Product walkthrough</a>
  &nbsp;·&nbsp;
  <a href="README.zh-CN.md">中文版 README</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Experience-Choice--led%20reading-965c43?style=flat-square" alt="Choice-led reading">
  <img src="https://img.shields.io/badge/Demo-Bilingual-647467?style=flat-square" alt="Bilingual demo">
  <img src="https://img.shields.io/badge/Platform-GitHub%20Pages-81766a?style=flat-square" alt="GitHub Pages">
</p>

---

## What it is

Guided Reading Companion is a **book-first, choice-led reading experience**. Readers bring their own books. The original text stays at the center; contextual prompts invite readers to explore an idea, compare perspectives, connect a concept to a situation, or follow a related passage.

The goal is deeper understanding — **not a generated action plan or task list**.

## Explore the experience

![Five moments in the guided reading journey](assets/reading-journey.svg)

| Moment | What happens |
|---|---|
| **01 · My library** | Bring your own EPUB or text-based PDF and resume where you left off. |
| **02 · Choose a direction** | Explore key ideas, go deeper into a concept, or compare perspectives. |
| **03 · Read the original text** | Keep the author's words and chapter context in view. |
| **04 · Choose & explore** | Respond to contextual prompts and follow related passages. |
| **05 · Reading insights** | Keep key ideas, selected perspectives, highlights, and your reading trail. |

## The reader

![Choice-led original-text reader](assets/concept-guided-reading.svg)

**Live demo · Desktop reader**

![Actual bilingual demo reader](assets/demo-reader-en-folio.webp)

The screenshot shows the first choice in the running desktop demo. The book stays on a single page on desktop and mobile; turn pages with the buttons or arrow keys.

- Use the vermilion plus beside the original paragraph to open the guide. Both rounds, the simulated recommendation, and the result share one paper dialog.
- Paragraph exploration, concept echoes, reflection prompts, Contents, and Journal open only on request.
- Save a guide to the Journal, then return to its original paragraph from the saved entry.
- One contextual question appears at a meaningful point.
- Two to four choices open different ways to understand the idea.
- Feedback is grounded in the passage and suggests related reading.
- Skip, revisit, change a choice, or hide the guide at any time.

## Reading insights

![Reading insights concept](assets/concept-reading-insights.svg)

The session closes with key ideas, perspectives explored, saved passages, and a reading trail. Readers can export a Markdown reading note.

![Reading insights from the running demo](assets/demo-insights-zh.png)

There are no scores, rankings, streaks, action plans, or productivity tasks.

## Try the demo

The public demo includes one original sample book, three chapters, nine reading passages, and pre-authored guided prompts. It supports:

- Three reading directions.
- Four interaction types: understanding, perspective comparison, situation connection, and further exploration.
- Choice feedback and related-passage branches.
- Chapter navigation, linear reading, and locally saved reading position.
- Bookmarks, reading trail, and reading insights.
- Bilingual switching with session state preserved.
- Markdown reading-note export.

The demo uses built-in sample material. It does not simulate book upload, call a live AI service, or require an API key.

## Product direction

The full product is centered on **the reader's own books**:

- EPUB import and reading.
- Text-based PDF import and reading.
- Personal library and reading-position persistence.
- Source-linked contextual prompts and related passages.
- Reader-controlled bookmarks, notes, export, and deletion.

Scanned PDF/OCR, social reading, gamification, cross-book synthesis, and task generation are outside the first MVP.

## What changed: on-demand guidance

In the first sample passage, choose a reading angle for the original text, read the resulting guidance and quoted source, then make a second choice. The offline simulated guidance recommends a direction based on your first choice and what you want to read next. You can follow or override it, change either choice, and resume after folding back to the book. The journal saves anchored notes and completed paths; everything runs locally without an AI service.

## Run locally

No build step or package installation is required. Clone the repository and open `demo/index.html` or `demo/en.html` in a modern browser. For local testing, serve the repository with any static file server so the shared JavaScript assets load consistently.

## Project documentation

| Document | Description |
|---|---|
| [Product requirements](docs/product-requirements.md) | Vision, book input, interaction model, scope, and success measures |
| [User flow](docs/user-flow.md) | Library-to-reading-insights journey and interaction states |
| [Design principles](docs/design-principles.md) | Original-text-first, choice-led, reader-controlled design |
| [Product walkthrough](docs/PRODUCT-WALKTHROUGH.md) | Illustrated experience overview |
| [中文产品图文说明](docs/PRODUCT-WALKTHROUGH.zh-CN.md) | 中文体验说明 |
| [中文产品需求与设计方向](docs/PRODUCT-EXPERIENCE-V2.md) | Detailed Chinese product and implementation direction |

## Current status

The bilingual GitHub Pages demo is functional. EPUB/PDF ingestion, a persistent personal library, and live AI guidance remain planned product work and are not represented as implemented features.

## License

Original documentation text is licensed under [CC BY 4.0](CONTENT-LICENSE). Product concept illustrations, UI artwork, logos, brand identifiers, and other original visual assets are excluded and reserved; see [ASSET-RIGHTS.md](ASSET-RIGHTS.md).
