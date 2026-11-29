# 引领式阅读 · Guided Reading Companion

**Read with purpose. Turn knowledge into action.**

An AI-guided reading companion that helps people bring a real-world problem, read the most relevant parts of their own books, and turn what they learn into a personalized action plan.

> **Project stage:** Product concept / MVP design. This repository presents the product direction and intended experience; it is not a production-ready application.

![Guided Reading Companion — product concept](assets/hero-concept.svg)

<p align="center">
  <strong>Problem-Driven Reading</strong> · <strong>AI Guidance</strong> · <strong>Knowledge to Action</strong>
</p>

## What is Guided Reading Companion?

Most reading tools help people consume more content. Most AI assistants provide answers directly. **Guided Reading Companion takes a different approach:** it starts with a real problem and helps the reader work through the most relevant original passages in a book.

The reader brings the context and their own first attempt. The AI helps identify useful passages, asks focused questions beside the text, and supports the reader in adapting the book's methods to their situation.

The outcome is not another generic summary. It is a practical plan shaped by the reader's own circumstances and thinking.

## Why it matters

| The challenge | The experience we want to create |
|---|---|
| A book may be useful, but it is difficult to know where to start. | Start with the problem; find the passages that matter. |
| Direct AI answers can be broad and detached from the reader's context. | Keep the reader's situation and original source text at the center. |
| Insight does not automatically become action. | Turn reflection into a personalized, reusable action plan. |

## How it works

```mermaid
flowchart LR
    A[Bring a real problem] --> B[Upload your book]
    B --> C[Find relevant passages]
    C --> D[Read with contextual guidance]
    D --> E[Reflect and adapt]
    E --> F[Build a personalized action plan]
```

## Core experience

The following interface visuals are **concept mockups** created to communicate the intended product experience. They are not screenshots of a functioning application.

### 1. Start with the situation

Describe the challenge, choose a suggested scenario, and set the amount of time available for reading.

![Problem entry concept interface](assets/concept-problem-entry.svg)

### 2. Read the original text with guidance

The book remains the center of the experience. Contextual prompts sit alongside the passage and expand only when the reader chooses to open them.

![Guided reading concept interface](assets/concept-guided-reading.svg)

### 3. Leave with a plan you can use

The final plan brings together the conversation goal, the other person's perspective, opening language, possible responses, supporting passages, and a reusable method card.

![Personalized action plan concept interface](assets/concept-action-plan.svg)

## Core capabilities

| Capability | Intended experience |
|---|---|
| Problem-driven entry | Begin with a real situation rather than an undefined reading goal. |
| Smart passage selection | Identify relevant passages from the reader's uploaded book. |
| Guided reading nodes | Offer optional prompts and explanations beside the original text. |
| Reader-first reflection | Invite the reader to state an initial approach before seeing the relevant method. |
| Source-linked evidence | Connect plan recommendations back to the original passage. |
| Action-plan synthesis | Turn the reader's revised thinking into a personalized action plan. |
| Method card | Extract a reusable sequence of steps for future situations. |
| Whole-book reading route | Allow the reader to continue exploring the book after the immediate problem is addressed. |

## MVP focus

- **Audience:** people navigating workplace and management challenges.
- **First scenario:** preparing for a difficult conversation — for example, raising a concern with a manager, giving constructive feedback, or resolving a disagreement with a colleague.
- **Book input:** reader-provided EPUB and text-based PDF files.
- **Platform direction:** Web / PWA first.
- **Core outcome:** a personalized, actionable plan grounded in passages the reader has actually engaged with.

## Project status

| Area | Status |
|---|---|
| Product positioning and MVP definition | Documented |
| Core user journey | Documented |
| Interaction principles | Documented |
| Concept interface visuals | Included — illustrative only |
| Production application | Not included in this repository yet |
| Real product screenshots and hands-on acceptance | Not performed in this release-preparation stage |

## Documentation

- [Product requirements](docs/product-requirements.md)
- [User flow](docs/user-flow.md)
- [Design principles](docs/design-principles.md)

## Privacy direction

The product is intended for personal books supplied by the reader. The product direction prioritizes local-first handling of original book content, purpose-limited processing, isolation of derived personal data, and user-controlled deletion. The detailed implementation and security model remain to be designed and validated before a production release.

## Repository scope

This is a **public product-design repository**, not an open-source software release. It shares the product concept, intended user experience, and MVP direction. It does not currently provide an installable application, a hosted service, or a production API.

---

**Guided Reading Companion** — Read with purpose. Turn knowledge into action.